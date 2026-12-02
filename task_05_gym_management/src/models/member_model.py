
from __future__ import annotations
import uuid
from datetime import date

from sqlalchemy import ForeignKey, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.database import Base
# from trainer_model import Trainer
from typing import Optional


class Member(Base):
    __tablename__ = "members"

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid,
        primary_key=True,
        default=uuid.uuid4,
    )
    full_name: Mapped[str] = mapped_column(String(100))
    phone: Mapped[str] = mapped_column(String(15), unique=True)
    email: Mapped[Optional[str]] = mapped_column(String(255), unique=True)
    gender: Mapped[Optional[str]] = mapped_column(String(10))
    date_of_birth: Mapped[Optional[date]]
    address: Mapped[Optional[str]]
    emergency_contact: Mapped[Optional[str]] = mapped_column(String(15))
    trainer_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        Uuid,
        ForeignKey(
            "trainers.id",
            ondelete="SET NULL",


        ),
        nullable=True
    )
    is_active: Mapped[bool] = mapped_column(default=True)
    joined_at: Mapped[date] = mapped_column(default=date.today)

    trainer = relationship("Trainer", back_populates="members")
