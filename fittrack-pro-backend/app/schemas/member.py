"""Member management schemas."""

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


class TrainerSummary(CamelModel):
    """Lightweight trainer details included in member responses."""

    id: UUID
    full_name: str
    specialization: str | None = None


class MemberCreateRequest(BaseModel):
    """Member creation request. Trainer assignment is optional."""

    full_name: str = Field(min_length=2, max_length=150)
    email: EmailStr
    phone: str = Field(min_length=10, max_length=20)
    password: str = Field(min_length=8, max_length=128)
    gender: str | None = Field(default=None, max_length=20)
    date_of_birth: date | None = None
    address: str | None = Field(default=None, max_length=1000)
    emergency_contact: str | None = Field(default=None, max_length=20)
    trainer_id: UUID | None = None

    @field_validator("phone", "emergency_contact")
    @classmethod
    def validate_phone_numbers(cls, value: str | None) -> str | None:
        if value is None:
            return value
        value = value.strip()
        if value and not value.replace("+", "").isdigit():
            raise ValueError("Phone number must contain digits only.")
        return value


class MemberUpdateRequest(BaseModel):
    """Member profile update request."""

    full_name: str | None = Field(default=None, min_length=2, max_length=150)
    email: EmailStr | None = None
    phone: str | None = Field(default=None, min_length=10, max_length=20)
    gender: str | None = Field(default=None, max_length=20)
    date_of_birth: date | None = None
    address: str | None = Field(default=None, max_length=1000)
    emergency_contact: str | None = Field(default=None, max_length=20)


class AssignTrainerRequest(BaseModel):
    """Admin request to assign a trainer."""

    trainer_id: UUID


class MemberResponse(CamelModel):
    """Member response with nested trainer details for frontend use."""

    id: UUID
    full_name: str
    email: str | None
    phone: str | None
    gender: str | None
    date_of_birth: date | None
    address: str | None
    emergency_contact: str | None
    trainer_id: UUID | None
    status: str
    assigned_at: datetime | None
    created_at: datetime
    trainer: TrainerSummary | None = None
