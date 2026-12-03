# create_admin.py
import getpass

from sqlalchemy import select

from database.database import SessionLocal
from core.security import hash_password
from models.user_model import User


def main():
    email = input("Admin email: ").strip().lower()
    password = getpass.getpass("Admin password (min 8 chars): ")

    if len(password) < 8:
        print("Password too short.")
        return

    with SessionLocal() as db:
        if db.scalar(select(User).where(User.email == email)):
            print("A user with this email already exists.")
            return

        db.add(User(email=email, hashed_password=hash_password(password), role="admin"))
        db.commit()
        print(f"Admin created: {email}")


if __name__ == "__main__":
    main()
