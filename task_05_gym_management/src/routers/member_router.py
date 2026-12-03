import uuid

from fastapi import APIRouter, Depends, HTTPException, Query, status
from schemas.member_schema import (
    MemberCreate,
    MemberUpdate,
    MemberResponse,
    MemberListResponse
)
from models.member_model import Member
from sqlalchemy import select
from sqlalchemy.orm import Session
from database.database import get_db

from typing import Annotated

from models.trainer_model import Trainer
router = APIRouter(prefix="/api/v1/members", tags=["Members"])


@router.get(
    "/",
    response_model=list[MemberResponse],
    summary="Get all members",
)
def get_members(
    db: Annotated[Session, Depends(get_db)],



):
    query = select(Member)

    query = query.order_by(Member.id.desc())

    members = db.scalars(query
                         ).all()

    return members


@router.get(
    "/{member_id}",
    response_model=MemberResponse,
    summary="Get a member by ID",
)
def get_member(
    member_id: uuid.UUID,
    db: Annotated[Session, Depends(get_db)],
):
    member = db.get(Member, member_id)

    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Member not found.",
        )

    return member


# @router.get("/membership-types")
# def get_membership_types():
#     return {
#         "membership_types": [
#             {"type": "Basic", "price": 20},
#             {"type": "Standard", "price": 35},
#             {"type": "Premium", "price": 50}
#         ]
#     }


@router.post(
    "/",
    response_model=MemberResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new member",
)
def create_member(
    member_data: MemberCreate,
    db: Annotated[Session, Depends(get_db)],
):
    # Duplicate phone check
    existing_phone = db.scalar(
        select(Member).where(Member.phone == member_data.phone)
    )

    if existing_phone:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A member with this phone number already exists.",
        )

    # Duplicate email check, only if email is provided
    if member_data.email:
        existing_email = db.scalar(
            select(Member).where(Member.email == member_data.email)
        )

        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="A member with this email already exists.",
            )

    # Trainer exists check
    if member_data.trainer_id:
        trainer = db.get(Trainer, member_data.trainer_id)

        if not trainer:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Trainer not found.",
            )

    member = Member(
        full_name=member_data.full_name,
        phone=member_data.phone,
        email=member_data.email,
        gender=member_data.gender,
        date_of_birth=member_data.date_of_birth,
        address=member_data.address,
        emergency_contact=member_data.emergency_contact,
        trainer_id=member_data.trainer_id,
        is_active=True,
    )

    db.add(member)
    db.commit()
    db.refresh(member)

    return member


@router.patch(
    "/{member_id}",
    response_model=MemberResponse,
    summary="Partially update a member",
)
def update_member(
    member_id: uuid.UUID,
    member_data: MemberUpdate,
    db: Annotated[Session, Depends(get_db)]
):
    member = db.get(Member, member_id)

    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Member not found.",
        )

    update_data = member_data.model_dump(exclude_unset=True)

    # Phone duplicate check
    if "phone" in update_data and update_data["phone"] != member.phone:
        existing_phone = db.scalar(
            select(Member).where(
                Member.phone == update_data["phone"],
                Member.id != member_id,
            )
        )

        if existing_phone:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="A member with this phone number already exists.",
            )

    # Email duplicate check
    if "email" in update_data and update_data["email"] != member.email:
        existing_email = db.scalar(
            select(Member).where(
                Member.email == update_data["email"],
                Member.id != member_id,
            )
        )

        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="A member with this email already exists.",
            )

    # Trainer exists check
    if "trainer_id" in update_data and update_data["trainer_id"] is not None:
        trainer = db.get(Trainer, update_data["trainer_id"])

        if not trainer:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Trainer not found.",
            )

    for field, value in update_data.items():
        setattr(member, field, value)

    db.commit()
    db.refresh(member)

    return member


@router.delete(
    "/{member_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a member",
)
def delete_member(
    member_id: uuid.UUID,
    db: Annotated[Session, Depends(get_db)]
):
    member = db.get(Member, member_id)

    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Member not found.",
        )

    db.delete(member)
    db.commit()

    return None
