"""Custom application exceptions."""

from app.schemas.common import ValidationErrorDetail


class AppException(Exception):
    """Base application exception."""

    def __init__(
        self,
        message: str,
        status_code: int = 400,
        errors: list[ValidationErrorDetail | dict] | None = None,
    ):
        self.message = message
        self.status_code = status_code
        self.errors = errors or []
        super().__init__(self.message)


class BadRequestError(AppException):
    def __init__(self, message="Invalid request", errors=None):
        super().__init__(message, 400, errors)


class NotFoundError(AppException):
    def __init__(self, message="Resource not found", errors=None):
        super().__init__(message, 404, errors)


class ConflictError(AppException):
    def __init__(self, message="Conflict occurred", errors=None):
        super().__init__(message, 409, errors)


class UnauthorizedError(AppException):
    def __init__(self, message="Authentication required", errors=None):
        super().__init__(message, 401, errors)


class ForbiddenError(AppException):
    def __init__(self, message="Permission denied", errors=None):
        super().__init__(message, 403, errors)
