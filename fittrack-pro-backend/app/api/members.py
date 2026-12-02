"""Member management APIs and trainer assignment endpoints."""

import uuid

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_admin_user, get_current_trainer_or_admin_user
from app.core.responses import success_response
from app.database import get_db
from app.models import User
from app.schemas.member import (
    AssignTrainerRequest, MemberCreateRequest, MemberResponse, MemberUpdateRequest,
)
from app.services.member_service import (
    assign_trainer, create_member, get_member_by_id, get_members, unassign_trainer, update_member,
)

router = APIRouter(prefix="/api/v1/members", tags=["Members"])


@router.post("", status_code=status.HTTP_201_CREATED)
def create_member_api(request: MemberCreateRequest, db: Session = Depends(get_db)):
    """Creates a member. Trainer ID is optional; otherwise member remains unassigned."""

    member = create_member(db, request)

    return success_response(
        message="Member created successfully",
        data=MemberResponse.model_validate(member).model_dump(by_alias=True, mode="json"),
        status_code=status.HTTP_201_CREATED,
    )


@router.get("")
def get_members_api(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    search: str | None = None,
    status_filter: str | None = Query(None, alias="status"),
    trainer_id: uuid.UUID | None = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_trainer_or_admin_user),
):
    """Returns paginated members for admin/trainer dashboard tables."""

    members = get_members(db)

    if search:
        needle = search.lower()
        members = [
            m for m in members
            if needle in (m.user.full_name or "").lower()
            or needle in (m.user.email or "").lower()
            or needle in (m.user.phone or "").lower()
        ]

    if status_filter:
        members = [m for m in members if m.status == status_filter]

    if trainer_id:
        members = [m for m in members if m.trainer_id == trainer_id]

    total = len(members)
    start = (page - 1) * limit
    page_items = members[start:start + limit]
    total_pages = (total + limit - 1) // limit if total else 0

    return success_response(
        message="Members retrieved successfully",
        data={
            "items": [
                MemberResponse.model_validate(m).model_dump(by_alias=True, mode="json")
                for m in page_items
            ],
            "pagination": {
                "page": page,
                "limit": limit,
                "total": total,
                "totalPages": total_pages,
                "hasNextPage": page < total_pages,
                "hasPreviousPage": page > 1,
            },
        },
    )


@router.get("/{member_id}")
def get_member_api(
    member_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_trainer_or_admin_user),
):
    """Returns one member by ID. Admin or trainer access."""

    member = get_member_by_id(db, member_id)

    return success_response(
        message="Member retrieved successfully",
        data=MemberResponse.model_validate(member).model_dump(by_alias=True, mode="json"),
    )


@router.patch("/{member_id}")
def update_member_api(
    member_id: uuid.UUID,
    request: MemberUpdateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Updates member profile. Admin only."""

    member = update_member(db, member_id, request)

    return success_response(
        message="Member updated successfully",
        data=MemberResponse.model_validate(member).model_dump(by_alias=True, mode="json"),
    )


@router.patch("/{member_id}/assign-trainer")
def assign_trainer_api(
    member_id: uuid.UUID,
    request: AssignTrainerRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Assigns an active trainer to a member. Admin only."""

    member = assign_trainer(db, member_id, request, current_user.id)

    return success_response(
        message="Trainer assigned successfully",
        data=MemberResponse.model_validate(member).model_dump(by_alias=True, mode="json"),
    )


@router.patch("/{member_id}/unassign-trainer")
def unassign_trainer_api(
    member_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Removes current trainer assignment. Admin only."""

    member = unassign_trainer(db, member_id, current_user.id)

    return success_response(
        message="Trainer unassigned successfully",
        data=MemberResponse.model_validate(member).model_dump(by_alias=True, mode="json"),
    )
