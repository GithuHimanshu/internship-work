
from __future__ import annotations
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship
)

from decimal import Decimal
from typing import Optional
from datetime import date
from sqlalchemy import (
    String,
    ForeignKey,
    Numeric,
    Integer,
    CheckConstraint,
    Uuid
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
import uuid
from database.database import Base

from .member_model import Member


class Trainer(Base):
    __tablename__ = "trainers"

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

    emergency_contact: Mapped[Optional[str]] = mapped_column(String(15))

    specialization: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    experience_years: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False,
    )
    is_active: Mapped[bool] = mapped_column(
        default=True
    )
    joining_date: Mapped[date] = mapped_column(
        default=date.today
    )

    members: Mapped[list["Member"]] = relationship(
        "Member",
        back_populates="trainer"
    )
