# Gym Management Project: Frontend and Backend Flow

This guide describes how the current code in `task_05_gym_management` works. It
covers the browser app, API, authentication, database, role-specific screens,
and the features that are not connected yet.

## 1. Big picture

The application has two separate processes:

```text
Browser
  -> Next.js frontend (frontend/)
  -> Axios API client (frontend/lib/gym-api.ts)
  -> FastAPI backend (backend/src/)
  -> SQLAlchemy session and PostgreSQL
```

The frontend is responsible for pages, form validation, and displaying results.
The backend validates requests again, checks identity and permissions, performs
database operations, and returns JSON. The backend is the source of truth for
authorization; hiding a page in the frontend does not grant or deny API access.

## 2. Important folders and files

| Location | Responsibility |
| --- | --- |
| `frontend/app/` | Next.js routes and shared root layout/styles. |
| `frontend/components/auth/` | Login, signup, and the password-reset placeholder. |
| `frontend/components/dashboard/` | Admin, trainer, and member dashboard screens. |
| `frontend/lib/gym-api.ts` | Shared Axios client, access-token header, and token refresh. |
| `frontend/lib/*-api.ts` | Typed request helpers and Joi validation for API data. |
| `backend/src/main.py` | Creates the FastAPI app, configures CORS, and registers routers. |
| `backend/src/routers/` | HTTP endpoints for authentication, members, trainers, and search. |
| `backend/src/core/` | Environment settings, password/JWT helpers, and authorization dependencies. |
| `backend/src/models/` | SQLAlchemy database models. |
| `backend/src/schemas/` | Pydantic request and response validation. |
| `backend/src/database/` | Database URL, SQLAlchemy engine, and request-scoped sessions. |
| `backend/src/alembic/` | Versioned database schema migrations. |
| `backend/src/create_admin.py` | Interactive utility for creating the first admin login. |
| `backend/tests/` | Backend tests; they use an in-memory SQLite database. |

## 3. Start the project locally

The backend needs a configured PostgreSQL database. The frontend and backend
run in separate terminals.

### Backend

From the `task_05_gym_management` directory in PowerShell:

```powershell
if (-not (Test-Path backend\.venv)) { py -m venv backend\.venv }
.\backend\.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
Set-Location backend\src
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set the database connection values in `.env`, along with separate random
secrets for `ACCESS_TOKEN_SECRET` and `REFRESH_TOKEN_SECRET` (each at least 32
characters). Apply the database migrations:

```powershell
alembic upgrade head
```

Create an admin account the first time only:

```powershell
python create_admin.py
```

Run the API:

```powershell
uvicorn main:app --reload
```

The API is available at `http://127.0.0.1:8000`; its interactive endpoint
documentation is at `http://127.0.0.1:8000/docs`.

### Frontend

Open another terminal from the repository root:

```powershell
Set-Location task_05_gym_management\frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. The API client defaults to
`http://127.0.0.1:8000`. To use another API address, set
`NEXT_PUBLIC_API_URL` in `frontend/.env.local`. The backend's `CORS_ORIGINS`
setting must include the frontend origin; its default includes localhost on
port 3000.

## 4. What happens when an API request is made

1. A page or component calls a helper such as `getMyMemberProfile()` in
   `frontend/lib/members-api.ts`.
2. The helper validates form input with Joi when applicable, sends the request
   through `gymApi`, and validates the returned JSON before the UI uses it.
3. `gymApi` sets the API base URL, includes browser cookies, and adds the
   `Authorization: Bearer <access-token>` header from browser local storage.
4. FastAPI matches the URL to a router in `backend/src/routers/`.
5. Dependencies in `backend/src/core/dependencies.py` authenticate the user
   and enforce role or permission requirements. Request database sessions are
   supplied by `backend/src/database/database.py`.
6. The router validates input using a Pydantic schema, reads or updates SQL
   models, and commits changes. Integrity conflicts are returned as HTTP 409.
7. Pydantic response models shape the JSON response. The frontend helper
   validates that response and the component displays success, loading, or
   error feedback.

## 5. Signup, login, and session flow

### Signup

1. The visitor opens `/signup` and enters a name, phone, email, and password.
2. `AuthForm` submits the values through `submitSignup()` in
   `frontend/lib/auth-api.ts`. Joi validates the form first.
3. `POST /api/v1/auth/register` validates it again on the backend, checks for
   duplicate account/profile email and phone values, and hashes the password.
4. The backend creates a `User` with the `member` role and a linked `Member`
   profile in the same database transaction.
5. The frontend shows a success message and asks the user to sign in. Signup
   does **not** automatically log the user in.

### Login

1. The user submits an email and password on `/login`.
2. `POST /api/v1/auth/login` looks up the user, verifies the password hash, and
   rejects invalid or inactive accounts.
3. On success, the backend returns a short-lived access JWT in the JSON body
   and sets a refresh JWT in an HttpOnly cookie.
4. The frontend saves the access token in local storage and calls
   `GET /api/v1/auth/me` to confirm the account and read its role.
5. The browser navigates to `/admin`, `/trainer`, or `/member` according to
   that role.

### Authenticated requests and expired tokens

1. The Axios request interceptor reads the access token from local storage and
   adds it to protected API requests.
2. The backend decodes the token and checks its type, signature, expiry,
   subject, token version, active-account status, role, and role permissions
   against the current database user.
3. If an ordinary protected request returns HTTP 401, the Axios response
   interceptor calls `POST /api/v1/auth/refresh`. The refresh cookie is sent
   automatically; the new access token is stored and the original request is
   retried once.
4. If refresh fails, the frontend clears the access token and broadcasts an
   auth-expired event. The dashboard redirects the browser to `/login`.

### Logout

1. The dashboard calls `POST /api/v1/auth/logout`.
2. The backend increments the user's `token_version` and deletes the refresh
   cookie. Previously issued access and refresh tokens with the old version
   then fail validation.
3. The frontend clears local storage and returns to `/login`, even if the
   server could not confirm logout.

## 6. Roles and access checks

| Role | Current API access |
| --- | --- |
| Admin | Manage members and trainers, manage their linked accounts, assign trainers to members, search people, and use the database diagnostic endpoint. |
| Trainer | Read their own trainer profile and members assigned to them. |
| Member | Read and update their own member profile. |

The access token contains a role and permission list, but the backend does not
trust those claims alone: it loads the user and compares the token version,
active state, role, and expected permissions to current database values.
Profile-specific dependencies also verify the linked profile and its active
state. The backend returns 401 for invalid credentials and 403 when an
authenticated user lacks access.

## 7. Main screens and the data they use

| Frontend route | What it does |
| --- | --- |
| `/` | Public landing page. |
| `/login` | Authenticates an existing user and routes by role. |
| `/signup` | Registers a member account and profile. |
| `/forgot-password` | Displays a message that password reset is not available yet. |
| `/admin` | Loads member and trainer records for overview metrics. |
| `/admin/members` | Loads member and trainer lists; lets an admin assign a trainer to a member. |
| `/admin/trainers` | Lists trainers and searches by name, phone, or email. |
| `/admin/trainers/new` | Creates a trainer profile and login with an initial password. |
| `/trainer` | Shows the signed-in trainer's assigned-member count. |
| `/trainer/members` | Lists only members assigned to the signed-in trainer. |
| `/trainer/classes` | Placeholder; class scheduling is not connected to the API. |
| `/member` | Shows the signed-in member's profile status. |
| `/member/profile` | Reads and updates the member's own personal/contact details. |
| `/member/classes` | Placeholder; class scheduling is not connected to the API. |
| `/member/membership` | Placeholder; membership data is not connected to the API. |

Dashboard data is fetched through SWR-backed components and API helpers in
`frontend/lib/`. For example, the admin member screen uses
`GET /api/v1/members/` and `GET /api/v1/trainers/`; assigning a trainer sends
`PATCH /api/v1/trainers/members/{member_id}/assign-trainer`.

## 8. Backend data and routes

The main tables are:

- `users`: login email, password hash, role, active state, and token version.
- `members`: member contact/profile fields, optional linked user, and optional
  assigned trainer.
- `trainers`: trainer profile fields, optional linked user, and their member
  relationship.

Alembic migrations in `backend/src/alembic/versions/` create and evolve the
schema. Starting the API does not automatically alter the database; run
`alembic upgrade head` explicitly after configuring PostgreSQL.

Common API route groups:

| Prefix | Examples |
| --- | --- |
| `/api/v1/auth` | `POST /register`, `POST /login`, `POST /refresh`, `POST /logout`, `GET /me` |
| `/api/v1/members` | List/create members (admin), `GET /me`, `PATCH /me`, profile management and account linking (admin) |
| `/api/v1/trainers` | List/create/update trainers (admin), `GET /me`, assigned members, trainer assignment and account linking (admin) |
| `/api/v1/search` | Admin search over member and trainer name, phone, or email |

Member and trainer profiles are separate from login users. A member can sign up
and receive a linked profile; an admin-created trainer receives both a login
and a profile. The API also has admin endpoints to link an existing unlinked
profile to a matching account. It does not automatically link an old profile
to an account based only on email.

## 9. Current limitations and checks

- Password reset is a UI message only; there is no reset API flow.
- Class schedules, class bookings, and membership/payment data are not
  implemented in the current API. Their dashboard pages are placeholders and
  do not show fabricated records.
- Backend tests use an in-memory SQLite database, so they do not require the
  configured PostgreSQL server. The running application itself uses the
  database configured in `.env`.
- Run backend tests from `backend/src` with
  `python -m unittest discover -s ..\tests -v`.
- Run a frontend production build from `frontend` with `pnpm build`.

## 10. Useful source entry points

- [Frontend route files](./frontend/app/)
- [Frontend API helpers](./frontend/lib/)
- [Backend app and router registration](./backend/src/main.py)
- [Authentication endpoints](./backend/src/routers/auth_router.py)
- [Authorization dependencies](./backend/src/core/dependencies.py)
- [Database setup](./backend/src/database/database.py)
- [Backend API setup and endpoint details](./backend/README.md)
