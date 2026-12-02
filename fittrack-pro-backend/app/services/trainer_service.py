"""Trainer management business logic."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.exceptions import ConflictError, NotFoundError
from app.core.security import hash_password
from app.models import Trainer, User, UserRole
from app.schemas.trainer import TrainerCreateRequest, TrainerUpdateRequest


def create_trainer(db: Session, request: TrainerCreateRequest, admin_user_id: uuid.UUID | None) -> Trainer:
    """Creates a trainer account and trainer profile."""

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

    try:
        user = User(
            full_name=request.full_name.strip(),
            email=request.email,
            phone=request.phone,
            password_hash=hash_password("TemporaryPassword@123"),
            role=UserRole.TRAINER,
            is_active=True,
        )
        db.add(user)
        db.flush()

        trainer = Trainer(
            user_id=user.id,
            specialization=request.specialization.strip(),
            experience_years=request.experience_years,
            joining_date=request.joining_date,
            is_active=request.is_active,
            created_by=admin_user_id,
        )
        db.add(trainer)
        db.commit()
        db.refresh(trainer)
        return trainer
    except IntegrityError:
        db.rollback()
        raise ConflictError("Trainer already exists with the provided details.")


def get_trainers(db: Session) -> list[Trainer]:
    """Returns all active, non-deleted trainers."""

    return list(
        db.scalars(
            select(Trainer)
            .join(User, Trainer.user_id == User.id)
            .where(Trainer.deleted_at.is_(None), User.deleted_at.is_(None))
            .order_by(Trainer.created_at.desc())
        )
    )


def get_trainer_by_id(db: Session, trainer_id: uuid.UUID) -> Trainer:
    """Returns one trainer or raises NotFoundError."""

    trainer = db.scalar(
        select(Trainer)
        .join(User, Trainer.user_id == User.id)
        .where(
            Trainer.id == trainer_id,
            Trainer.deleted_at.is_(None),
            User.deleted_at.is_(None),
        )
    )

    if not trainer:
        raise NotFoundError(
            "Trainer not found.",
            [{"field": "trainerId", "code": "TRAINER_NOT_FOUND", "message": "The requested trainer does not exist."}],
        )

    return trainer


def update_trainer(db: Session, trainer_id: uuid.UUID, request: TrainerUpdateRequest) -> Trainer:
    """Updates trainer profile fields."""

    trainer = get_trainer_by_id(db, trainer_id)
    user = trainer.user

    if request.full_name is not None:
        user.full_name = request.full_name.strip()
    if request.email is not None:
        user.email = request.email
    if request.phone is not None:
        user.phone = request.phone
    if request.specialization is not None:
        trainer.specialization = request.specialization.strip()
    if request.experience_years is not None:
        trainer.experience_years = request.experience_years
    if request.joining_date is not None:
        trainer.joining_date = request.joining_date
    if request.is_active is not None:
        trainer.is_active = request.is_active

    try:
        db.commit()
        db.refresh(trainer)
        return trainer
    except IntegrityError:
        db.rollback()
        raise ConflictError("Email or phone number is already in use.")


def deactivate_trainer(db: Session, trainer_id: uuid.UUID) -> Trainer:
    """Deactivates a trainer without deleting assignment history."""

    trainer = get_trainer_by_id(db, trainer_id)
    trainer.is_active = False
    trainer.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(trainer)
    return trainer
