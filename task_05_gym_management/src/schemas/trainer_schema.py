from datetime import date
from typing import Optional
import uuid

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr
)
from database.database import Base

from models.member_model import Member


class TrainerCreate(BaseModel):

    full_name: str
    phone: str
    email: EmailStr

    specialization: Optional[str] = None

    experience_years: int = 0


class TrainerUpdate(BaseModel):

    full_name: Optional[str] = None

    phone: Optional[str] = None

    email: Optional[EmailStr] = None

    specialization: Optional[str] = None

    experience_years: Optional[int] = None

    is_active: Optional[bool] = None


class TrainerResponse(BaseModel):

    id: uuid.UUID

    full_name: str

    phone: str

    email: EmailStr

    specialization: Optional[str]

    experience_years: int

    joining_date: date

    is_active: bool

    model_config = ConfigDict(
        from_attributes=True
    )


class TrainerListResponse(BaseModel):
    message: str
    data: list[TrainerResponse]
