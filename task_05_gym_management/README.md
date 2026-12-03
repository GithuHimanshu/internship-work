# Gym Management

The project is organized into separate backend and frontend applications:

- [Backend](./backend/README.md): FastAPI API and database migrations.
- [Frontend](./frontend/README.md): Next.js gym management application.

Start the backend first, then run the frontend in a separate terminal. The
frontend uses `http://127.0.0.1:8000` as its default API URL; set
`NEXT_PUBLIC_API_URL` in `frontend/.env.local` to override it.

See [PROJECT_FLOW.md](./PROJECT_FLOW.md) for a step-by-step explanation of the
frontend, backend, authentication, and database flows.
