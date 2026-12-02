"""Authentication and member registration business logic."""

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.exceptions import ConflictError
from app.core.security import hash_password
from app.models import Member, MemberStatus, User, UserRole
from app.schemas.user import UserRegisterRequest


def register_member(db: Session, request: UserRegisterRequest) -> User:
    """Registers a member and creates an unassigned member profile."""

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
            password_hash=hash_password(request.password),
            role=UserRole.MEMBER,
            is_active=True,
        )
        db.add(user)
        db.flush()

        member = Member(user_id=user.id, status=MemberStatus.UNASSIGNED)
        db.add(member)
        db.commit()
        db.refresh(user)
        return user
    except IntegrityError:
        db.rollback()
        raise ConflictError("User already exists with the provided details.")
