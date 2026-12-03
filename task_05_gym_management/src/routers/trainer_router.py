import uuid

from fastapi import APIRouter, HTTPException, Request, status, Depends
from psycopg2 import IntegrityError
from sqlalchemy import select
from sqlalchemy.orm import Session
from database.database import get_db
from schemas.trainer_schema import (
    TrainerCreate,
    TrainerUpdate,
    TrainerResponse,
    TrainerListResponse

)
from typing import Annotated
from models.trainer_model import Trainer
router = APIRouter(prefix="/api/v1/trainers", tags=["Trainers"])

# GET / trainers	Return all trainers message with Exception and Error Handling
# POST / trainers	Return trainer created message
# GET / trainers/{trainer_id}	Return trainer ID
# PATCH / trainers/{trainer_id}	Return trainer updated message
# DELETE / trainers/{trainer_id}	Return trainer deleted message


@router.get("/", response_model=TrainerListResponse)
def get_trainers(
    db: Annotated[Session, Depends(get_db)],
):
    result = db.execute(select(Trainer))
    trainers = result.scalars().all()

    return {
        "message": "Trainers retrieved successfully",
        "data": trainers,
    }


@router.post(
    "/",
    response_model=TrainerResponse,
    status_code=201,
)
def create_trainer(
    request: TrainerCreate,
    db: Annotated[Session, Depends(get_db)],
):
    existing_email = db.execute(
        select(Trainer).where(Trainer.email == request.email)
    ).scalars().first()

    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Trainer with this email already exists",
        )

    existing_phone = db.execute(
        select(Trainer).where(Trainer.phone == request.phone)
    ).scalars().first()

    if existing_phone:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Trainer with this phone already exists",
        )

    trainer = Trainer(
        full_name=request.full_name,
        phone=request.phone,
        email=request.email,
        specialization=request.specialization,
        experience_years=request.experience_years,
    )

    db.add(trainer)
    db.commit()
    db.refresh(trainer)

    return trainer


@router.get("/{trainer_id}", response_model=TrainerResponse)
def get_trainer_by_id(
    trainer_id: uuid.UUID,
    db: Annotated[Session, Depends(get_db)],
):
    trainer = db.get(Trainer, trainer_id)

    if not trainer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trainer not found",
        )

    return trainer


@router.patch("/{trainer_id}", response_model=TrainerResponse)
def update_trainer(
    trainer_id: uuid.UUID,
    request: TrainerUpdate,
    db: Annotated[Session, Depends(get_db)],
):
    trainer = db.get(Trainer, trainer_id)

    if trainer is None:
        raise HTTPException(
            status_code=404,
            detail="Trainer not found",
        )

    update_data = request.model_dump(exclude_unset=True)

    # These fields cannot be NULL in your Trainer database model.
    non_nullable_fields = {
        "full_name",
        "phone",
        "specialization",
        "experience_years",
        "is_active",
    }

    for field, value in update_data.items():
        if field in non_nullable_fields and value is None:
            raise HTTPException(
                status_code=422,
                detail=f"{field} cannot be null",
            )

    if "email" in update_data and update_data["email"] is None:
        raise HTTPException(
            status_code=422,
            detail="email cannot be null with the current response schema",
        )

    for field, value in update_data.items():
        setattr(trainer, field, value)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail=(
                "Update conflicts with a database constraint. "
                "Email or phone may already be in use."
            ),
        )

    db.refresh(trainer)
    return trainer


@router.delete("/{trainer_id}")
def delete_trainer(
    trainer_id: uuid.UUID,
    db: Annotated[Session, Depends(get_db)],
):
    trainer = db.get(Trainer, trainer_id)

    if trainer is None:
        raise HTTPException(
            status_code=404,
            detail="Trainer not found",
        )

    try:
        db.delete(trainer)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail=(
                "Trainer could not be deleted because of a database "
                "constraint. Check members linked to this trainer."
            ),
        )

    return {
        "message": f"Trainer with ID {trainer_id} has been deleted."
    }
