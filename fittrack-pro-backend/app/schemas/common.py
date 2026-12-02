"""Common API response schemas."""

from typing import Any

from pydantic import BaseModel


class ValidationErrorDetail(BaseModel):
    """A single field-level validation or business error."""

    field: str | None = None
    code: str
    message: str


class APIResponse(BaseModel):
    """Standard successful response envelope."""

    success: bool = True
    message: str
    data: Any | None = None
    errors: list[ValidationErrorDetail] | None = None


class APIErrorResponse(BaseModel):
    """Standard error response envelope."""

    success: bool = False
    message: str
    data: Any | None = None
    errors: list[ValidationErrorDetail] | None = None
