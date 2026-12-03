import uuid
from datetime import date
from sqlalchemy import String, Uuid
from sqlalchemy.orm import Mapped, mapped_column
from database.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid, primary_key=True, default=uuid.uuid4)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(
        String(20), default="member")  # admin | trainer | member
    is_active: Mapped[bool] = mapped_column(default=True)
    created_at: Mapped[date] = mapped_column(default=date.today)
