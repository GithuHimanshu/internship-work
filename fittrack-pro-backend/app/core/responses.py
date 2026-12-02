"""Helpers for consistent API responses."""

from typing import Any

from fastapi import status
from fastapi.responses import JSONResponse

from app.schemas.common import ValidationErrorDetail


def success_response(
    message: str,
    data: Any | None = None,
    status_code: int = status.HTTP_200_OK,
) -> JSONResponse:
    """Returns a standardized success response."""

    return JSONResponse(
        status_code=status_code,
        content={
            "success": True,
            "message": message,
            "data": data,
            "errors": [],
        },
    )


def error_response(
    message: str,
    status_code: int,
    errors: list[ValidationErrorDetail] | None = None,
) -> JSONResponse:
    """Returns a standardized error response."""

    return JSONResponse(
        status_code=status_code,
        content={
            "success": False,
            "message": message,
            "data": None,
            "errors": [error.model_dump() for error in errors] if errors else [],
        },
    )
