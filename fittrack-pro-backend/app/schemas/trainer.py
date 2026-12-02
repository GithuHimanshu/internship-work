"""Trainer management schemas."""

from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )


class TrainerCreateRequest(BaseModel):
    """Admin request to create a trainer."""

    full_name: str = Field(min_length=2, max_length=150)
    email: EmailStr
    phone: str = Field(min_length=10, max_length=20)
    specialization: str = Field(min_length=2, max_length=150)
    experience_years: int = Field(default=0, ge=0, le=60)
    joining_date: date
    is_active: bool = True

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        value = value.strip()
        if not value.replace("+", "").isdigit():
            raise ValueError("Phone number must contain digits only.")
        return value


class TrainerUpdateRequest(BaseModel):
    """Admin request to update trainer details."""

    full_name: str | None = Field(default=None, min_length=2, max_length=150)
    email: EmailStr | None = None
    phone: str | None = Field(default=None, min_length=10, max_length=20)
    specialization: str | None = Field(default=None, min_length=2, max_length=150)
    experience_years: int | None = Field(default=None, ge=0, le=60)
    joining_date: date | None = None
    is_active: bool | None = None


class TrainerResponse(CamelModel):
    """Trainer response."""

    id: UUID
    full_name: str
    email: str | None
    phone: str | None
    specialization: str | None
    experience_years: int
    joining_date: date
    is_active: bool
    created_at: datetime
