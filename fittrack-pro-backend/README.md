# FitTrack Pro Backend

FastAPI + SQLAlchemy 2.0 + PostgreSQL backend for member and trainer management.

## Features
- Member registration and management
- Trainer creation and management (admin only)
- Trainer assignment and unassignment
- Assignment history
- Consistent API responses
- Pydantic validation
- Centralized error handling
- Future-ready authentication fields

## Setup

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Swagger: http://localhost:8000/docs

## Important
- Use Alembic migrations for production.
- Authentication is placeholder-ready; add JWT later.
- Public registration creates members only.
- Trainer creation is admin-only.
