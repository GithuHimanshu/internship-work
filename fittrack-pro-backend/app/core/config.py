"""Application configuration using environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Loads settings from .env or environment variables."""

    DATABASE_URL: str = "postgresql+psycopg://postgres:password@localhost:5432/fittrack_pro"
    SECRET_KEY: str = "change-this-in-production"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    ENVIRONMENT: str = "development"

    class Config:
        env_file = ".env"


settings = Settings()
