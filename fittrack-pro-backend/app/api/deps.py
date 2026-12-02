"""Shared dependencies and role-based access placeholders."""

from fastapi import Depends
from sqlalchemy.orm import Session

from app.core.exceptions import ForbiddenError, UnauthorizedError
from app.database import get_db
from app.models import User, UserRole


def get_current_user_placeholder(db: Session = Depends(get_db)) -> User:
    """Placeholder authentication dependency; replace with JWT validation later."""

    raise UnauthorizedError("Authentication is not implemented yet.")


def get_current_admin_user(current_user: User = Depends(get_current_user_placeholder)) -> User:
    """Allows only admin users."""

    if current_user.role != UserRole.ADMIN:
        raise ForbiddenError("Only administrators can perform this action.")
    return current_user


def get_current_trainer_or_admin_user(
    current_user: User = Depends(get_current_user_placeholder),
) -> User:
    """Allows admin or trainer users."""

    if current_user.role not in [UserRole.ADMIN, UserRole.TRAINER]:
        raise ForbiddenError("Access is restricted to admins and trainers.")
    return current_user
