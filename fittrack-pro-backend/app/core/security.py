"""Password hashing utilities. JWT can be added later."""

from passlib.context import CryptContext

password_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    """Hashes a plain password securely."""

    return password_context.hash(password)


def verify_password(plain_password: str, password_hash: str) -> bool:
    """Verifies a plain password against its stored hash."""

    return password_context.verify(plain_password, password_hash)
