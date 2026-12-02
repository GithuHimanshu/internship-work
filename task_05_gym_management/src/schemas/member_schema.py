import re
from datetime import date
from typing import Optional
import uuid

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class MemberCreate(BaseModel):

    full_name: str

    phone: str

    email: Optional[EmailStr] = None

    gender: Optional[str] = None

    date_of_birth: Optional[date] = None

    address: Optional[str] = None

    emergency_contact: Optional[str] = None

    trainer_id: Optional[uuid.UUID] | None = None


class MemberUpdate(BaseModel):

    full_name: Optional[str] = None

    phone: Optional[str] = None

    email: Optional[EmailStr] = None

    gender: Optional[str] = None

    date_of_birth: Optional[date] = None

    address: Optional[str] = None

    emergency_contact: Optional[str] = None

    trainer_id: Optional[uuid.UUID] | None = None

    is_active: Optional[bool] = None


class TrainerSimple(BaseModel):

    id: uuid.UUID

    full_name: str

    model_config = ConfigDict(
        from_attributes=True
    )


class MemberResponse(BaseModel):

    id: uuid.UUID

    full_name: str

    phone: str

    email: Optional[EmailStr]

    gender: Optional[str]

    date_of_birth: Optional[date]

    address: Optional[str]

    emergency_contact: Optional[str]

    joined_at: date

    is_active: bool

    trainer_id: Optional[uuid.UUID]

    trainer: Optional[TrainerSimple]

    model_config = ConfigDict(
        from_attributes=True
    )


class MemberListResponse(BaseModel):
    message: str
    data: list[MemberResponse]
