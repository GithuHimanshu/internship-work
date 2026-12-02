"""FastAPI application entry point."""

from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.api.auth import router as auth_router
from app.api.members import router as members_router
from app.api.trainers import router as trainers_router
from app.api.users import router as users_router
from app.core.config import settings
from app.core.exceptions import AppException
from app.database import Base, engine
from app.models import Member, MemberTrainerAssignment, Trainer, User  # noqa: F401


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Creates tables during development. Use Alembic migrations in production."""

    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="FitTrack Pro API",
    description="Member and trainer management system with scalable REST APIs.",
    version="1.0.0",
    lifespan=lifespan,
)


@app.exception_handler(AppException)
async def app_exception_handler(request: Request, exc: AppException):
    """Converts application exceptions into a consistent error response."""

    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": exc.message,
            "data": None,
            "errors": [
                error if isinstance(error, dict) else error.model_dump()
                for error in exc.errors
            ],
        },
    )


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Converts validation errors into a frontend-friendly response."""

    errors = []

    for error in exc.errors():
        field = ".".join(str(item) for item in error.get("loc", []))
        errors.append({
            "field": field,
            "code": str(error.get("type", "VALIDATION_FAILED")).upper(),
            "message": error.get("msg", "Invalid input."),
        })

    return JSONResponse(
        status_code=422,
        content={
            "success": False,
            "message": "Validation failed",
            "data": None,
            "errors": errors,
        },
    )


@app.exception_handler(Exception)
async def unexpected_exception_handler(request: Request, exc: Exception):
    """Prevents internal errors from leaking to clients."""

    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "message": "Something went wrong. Please try again later.",
            "data": None,
            "errors": [],
        },
    )


app.include_router(auth_router)
app.include_router(users_router)
app.include_router(trainers_router)
app.include_router(members_router)


@app.get("/health", tags=["Health"])
def health_check():
    """Health check endpoint."""

    return {
        "success": True,
        "message": "FitTrack Pro API is running",
        "data": {"environment": settings.ENVIRONMENT},
        "errors": [],
    }
