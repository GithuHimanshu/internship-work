from datetime import datetime, timedelta, timezone

import jwt
from fastapi import HTTPException, status
from jwt import InvalidTokenError
from pwdlib import PasswordHash

from core.config import settings

password_hasher = PasswordHash.recommended()

CREDENTIALS_ERROR = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Invalid or expired token",
    headers={"WWW-Authenticate": "Bearer"},
)


def hash_password(password: str) -> str:
    return password_hasher.hash(password)


def verify_password(password: str, hashed: str) -> bool:
    return password_hasher.verify(password, hashed)


def _create_token(user_id: str, token_type: str, secret: str, expires: timedelta) -> str:
    now = datetime.now(timezone.utc)
    payload = {"sub": user_id, "type": token_type,
               "iat": now, "exp": now + expires}
    return jwt.encode(payload, secret, algorithm=settings.ALGORITHM)


def create_access_token(user_id: str) -> str:
    return _create_token(
        user_id, "access", settings.ACCESS_TOKEN_SECRET,
        timedelta(minutes=settings.ACCESS_TOKEN_EXPIRY),
    )


def create_refresh_token(user_id: str) -> str:
    return _create_token(
        user_id, "refresh", settings.REFRESH_TOKEN_SECRET,
        timedelta(days=settings.REFRESH_TOKEN_EXPIRY),
    )


def decode_token(token: str, secret: str, expected_type: str) -> str:
    """Returns the user id (sub) if the token is valid, else raises 401."""
    try:
        payload = jwt.decode(token, secret, algorithms=[settings.ALGORITHM])
    except InvalidTokenError:
        raise CREDENTIALS_ERROR

    # Stops someone using a refresh token as an access token (and vice versa)
    if payload.get("type") != expected_type or not payload.get("sub"):
        raise CREDENTIALS_ERROR

    return payload["sub"]
