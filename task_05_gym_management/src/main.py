from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from database.database import Base, engine
from database.database import get_db
from routers.member_router import router as member_router
from routers.trainer_router import router as trainer_router
from typing import Annotated
from fastapi.middleware.cors import CORSMiddleware
from core.dependencies import get_current_user
from routers import auth_router, member_router, trainer_router
app = FastAPI(
    title="Gym Management System",
    description="A simple Gym Management System API built with FastAPI",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)
app.include_router(auth_router.router)
app.include_router(member_router.router)
app.include_router(trainer_router.router)
app.add_middleware(
    CORSMiddleware,
    # allow_origins=[
    #     "http://localhost:3000",
    #     "http://127.0.0.1:8000",
    #     "https://gym-management-system-design-01694b62bc39dd43.v0.build/",
    # ],
    allow_origins=[
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to IRONHUB",
        "application": "Gym Management System",
        "status": "Running"
    }
# how to connect superbase with fast api


@app.get("/api/v1/db-test")
def db_test(db: Annotated[Session, Depends(get_db)]):
    result = db.execute(
        text("select current_database() as database_name, current_user;")
    ).first()

    return {
        "database": result.database_name,
        "user": result.current_user,
    }
