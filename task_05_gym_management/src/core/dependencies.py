import uuid
from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from core.security import CREDENTIALS_ERROR, decode_token
from database.database import get_db
from models.user_model import User

from core.config import settings


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

ACCESS_TOKEN_SECRET = settings.ACCESS_TOKEN_SECRET

bearer_scheme = HTTPBearer(auto_error=False)   # replaces OAuth2PasswordBearer


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    db: Annotated[Session, Depends(get_db)],
) -> User:
    if credentials is None:
        raise CREDENTIALS_ERROR

    user_id = decode_token(credentials.credentials,
                           ACCESS_TOKEN_SECRET, "access")

    try:
        user = db.get(User, uuid.UUID(user_id))
    except ValueError:
        raise CREDENTIALS_ERROR

    if not user or not user.is_active:
        raise CREDENTIALS_ERROR

    return user

# def get_current_user(
#     token: Annotated[str, Depends(oauth2_scheme)],
#     db: Annotated[Session, Depends(get_db)],
# ) -> User:
#     user_id = decode_token(token, ACCESS_TOKEN_SECRET, "access")

#     try:
#         user = db.get(User, uuid.UUID(user_id))
#     except ValueError:
#         raise CREDENTIALS_ERROR

#     if not user or not user.is_active:
#         raise CREDENTIALS_ERROR

#     return user


def require_roles(*roles: str):

    def checker(user: Annotated[User, Depends(get_current_user)]) -> User:
        if user.role not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have permission to do this.",
            )
        return user

    return checker
