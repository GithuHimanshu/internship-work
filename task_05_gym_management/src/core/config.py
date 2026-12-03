from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    ACCESS_TOKEN_SECRET: str
    ACCESS_TOKEN_EXPIRY: int = 30      # minutes
    REFRESH_TOKEN_SECRET: str
    REFRESH_TOKEN_EXPIRY: int = 1      # days
    ALGORITHM: str = "HS256"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
