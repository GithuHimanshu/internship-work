"""Member management and trainer assignment business logic."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.exceptions import ConflictError, NotFoundError
from app.core.security import hash_password
from app.models import (
    Member, MemberStatus, MemberTrainerAssignment, Trainer, User, UserRole,
)
from app.schemas.member import AssignTrainerRequest, MemberCreateRequest, MemberUpdateRequest


def create_member(db: Session, request: MemberCreateRequest) -> Member:
    """Creates a member. Trainer assignment is optional."""

    if db.scalar(select(User).where(User.email == request.email)):
        raise ConflictError(
            "Email is already registered.",
            [{"field": "email", "code": "EMAIL_ALREADY_EXISTS", "message": "This email is already registered."}],
        )

    if db.scalar(select(User).where(User.phone == request.phone)):
        raise ConflictError(
            "Phone number is already registered.",
            [{"field": "phone", "code": "PHONE_ALREADY_EXISTS", "message": "This phone number is already registered."}],
        )

    trainer = None

    if request.trainer_id:
        trainer = db.scalar(
            select(Trainer).where(
                Trainer.id == request.trainer_id,
                Trainer.deleted_at.is_(None),
                Trainer.is_active.is_(True),
            )
        )

        if not trainer:
            raise NotFoundError(
                "Trainer not found or inactive.",
                [{
                    "field": "trainerId",
                    "code": "TRAINER_NOT_FOUND_OR_INACTIVE",
                    "message": "The selected trainer does not exist or is inactive.",
                }],
            )

    try:
        user = User(
            full_name=request.full_name.strip(),
            email=request.email,
            phone=request.phone,
            password_hash=hash_password(request.password),
            role=UserRole.MEMBER,
            is_active=True,
        )
        db.add(user)
        db.flush()

        now = datetime.now(timezone.utc)

        member = Member(
            user_id=user.id,
            gender=request.gender,
            date_of_birth=request.date_of_birth,
            address=request.address,
            emergency_contact=request.emergency_contact,
            trainer_id=trainer.id if trainer else None,
            assigned_at=now if trainer else None,
            status=MemberStatus.ASSIGNED if trainer else MemberStatus.UNASSIGNED,
        )
        db.add(member)
        db.flush()

        if trainer:
            db.add(
                MemberTrainerAssignment(
                    member_id=member.id,
                    trainer_id=trainer.id,
                    assigned_at=now,
                    is_current=True,
                )
            )

        db.commit()
        db.refresh(member)
        return member
    except IntegrityError:
        db.rollback()
        raise ConflictError("Member already exists with the provided details.")


def get_members(db: Session) -> list[Member]:
    """Returns all non-deleted members."""

    return list(
        db.scalars(
            select(Member)
            .join(User, Member.user_id == User.id)
            .where(Member.deleted_at.is_(None), User.deleted_at.is_(None))
            .order_by(Member.created_at.desc())
        )
    )


def get_member_by_id(db: Session, member_id: uuid.UUID) -> Member:
    """Returns one member or raises NotFoundError."""

    member = db.scalar(
        select(Member)
        .join(User, Member.user_id == User.id)
        .where(
            Member.id == member_id,
            Member.deleted_at.is_(None),
            User.deleted_at.is_(None),
        )
    )

    if not member:
        raise NotFoundError(
            "Member not found.",
            [{"field": "memberId", "code": "MEMBER_NOT_FOUND", "message": "The requested member does not exist."}],
        )

    return member


def update_member(db: Session, member_id: uuid.UUID, request: MemberUpdateRequest) -> Member:
    """Updates member profile details."""

    member = get_member_by_id(db, member_id)
    user = member.user

    if request.full_name is not None:
        user.full_name = request.full_name.strip()
    if request.email is not None:
        user.email = request.email
    if request.phone is not None:
        user.phone = request.phone
    if request.gender is not None:
        member.gender = request.gender
    if request.date_of_birth is not None:
        member.date_of_birth = request.date_of_birth
    if request.address is not None:
        member.address = request.address
    if request.emergency_contact is not None:
        member.emergency_contact = request.emergency_contact

    try:
        db.commit()
        db.refresh(member)
        return member
    except IntegrityError:
        db.rollback()
        raise ConflictError("Email or phone number is already in use.")


def assign_trainer(
    db: Session,
    member_id: uuid.UUID,
    request: AssignTrainerRequest,
    admin_user_id: uuid.UUID | None,
) -> Member:
    """Assigns an active trainer to a member and records assignment history."""

    member = get_member_by_id(db, member_id)

    trainer = db.scalar(
        select(Trainer).where(
            Trainer.id == request.trainer_id,
            Trainer.deleted_at.is_(None),
            Trainer.is_active.is_(True),
        )
    )

    if not trainer:
        raise NotFoundError(
            "Trainer not found or inactive.",
            [{
                "field": "trainerId",
                "code": "TRAINER_NOT_FOUND_OR_INACTIVE",
                "message": "The selected trainer does not exist or is inactive.",
            }],
        )

    if member.trainer_id == trainer.id:
        raise ConflictError(
            "Member is already assigned to this trainer.",
            [{
                "field": "trainerId",
                "code": "TRAINER_ALREADY_ASSIGNED",
                "message": "This trainer is already assigned to the member.",
            }],
        )

    now = datetime.now(timezone.utc)

    previous = db.scalar(
        select(MemberTrainerAssignment).where(
            MemberTrainerAssignment.member_id == member.id,
            MemberTrainerAssignment.is_current.is_(True),
        )
    )

    if previous:
        previous.is_current = False
        previous.unassigned_at = now

    member.trainer_id = trainer.id
    member.assigned_at = now
    member.status = MemberStatus.ASSIGNED

    db.add(
        MemberTrainerAssignment(
            member_id=member.id,
            trainer_id=trainer.id,
            assigned_by=admin_user_id,
            assigned_at=now,
            is_current=True,
        )
    )

    try:
        db.commit()
        db.refresh(member)
        return member
    except IntegrityError:
        db.rollback()
        raise ConflictError("Unable to assign trainer.")


def unassign_trainer(db: Session, member_id: uuid.UUID, admin_user_id: uuid.UUID | None) -> Member:
    """Removes current trainer assignment while preserving history."""

    member = get_member_by_id(db, member_id)

    if not member.trainer_id:
        raise ConflictError(
            "Member is already unassigned.",
            [{
                "field": "memberId",
                "code": "MEMBER_ALREADY_UNASSIGNED",
                "message": "This member does not have an assigned trainer.",
            }],
        )

    now = datetime.now(timezone.utc)

    current = db.scalar(
        select(MemberTrainerAssignment).where(
            MemberTrainerAssignment.member_id == member.id,
            MemberTrainerAssignment.is_current.is_(True),
        )
    )

    if current:
        current.is_current = False
        current.unassigned_at = now

    member.trainer_id = None
    member.assigned_at = None
    member.status = MemberStatus.UNASSIGNED

    try:
        db.commit()
        db.refresh(member)
        return member
    except IntegrityError:
        db.rollback()
        raise ConflictError("Unable to unassign trainer.")
