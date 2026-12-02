"""Trainer management APIs. Admin-only operations."""

import uuid

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_admin_user
from app.core.responses import success_response
from app.database import get_db
from app.models import User
from app.schemas.trainer import TrainerCreateRequest, TrainerResponse, TrainerUpdateRequest
from app.services.trainer_service import (
    create_trainer, deactivate_trainer, get_trainer_by_id, get_trainers, update_trainer,
)

router = APIRouter(prefix="/api/v1/trainers", tags=["Trainers"])


@router.post("", status_code=status.HTTP_201_CREATED)
def create_trainer_api(
    request: TrainerCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Creates a trainer. Admin only."""

    trainer = create_trainer(db, request, current_user.id)

    return success_response(
        message="Trainer created successfully",
        data=TrainerResponse.model_validate(trainer).model_dump(by_alias=True, mode="json"),
        status_code=status.HTTP_201_CREATED,
    )


@router.get("")
def get_trainers_api(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Returns all trainers. Admin only."""

    trainers = get_trainers(db)

    return success_response(
        message="Trainers retrieved successfully",
        data={
            "items": [
                TrainerResponse.model_validate(t).model_dump(by_alias=True, mode="json")
                for t in trainers
            ],
            "pagination": {
                "page": 1,
                "limit": len(trainers) or 10,
                "total": len(trainers),
                "totalPages": 1,
                "hasNextPage": False,
                "hasPreviousPage": False,
            },
        },
    )


@router.get("/{trainer_id}")
def get_trainer_api(
    trainer_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Returns one trainer by ID. Admin only."""

    trainer = get_trainer_by_id(db, trainer_id)

    return success_response(
        message="Trainer retrieved successfully",
        data=TrainerResponse.model_validate(trainer).model_dump(by_alias=True, mode="json"),
    )


@router.patch("/{trainer_id}")
def update_trainer_api(
    trainer_id: uuid.UUID,
    request: TrainerUpdateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Updates trainer details. Admin only."""

    trainer = update_trainer(db, trainer_id, request)

    return success_response(
        message="Trainer updated successfully",
        data=TrainerResponse.model_validate(trainer).model_dump(by_alias=True, mode="json"),
    )


@router.patch("/{trainer_id}/deactivate")
def deactivate_trainer_api(
    trainer_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Deactivates a trainer. Admin only."""

    trainer = deactivate_trainer(db, trainer_id)

    return success_response(
        message="Trainer deactivated successfully",
        data=TrainerResponse.model_validate(trainer).model_dump(by_alias=True, mode="json"),
    )
