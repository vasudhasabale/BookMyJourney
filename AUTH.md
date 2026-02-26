# Auth (Sign up / Sign in)

## What’s in place

- **Sign up** – Name, email, password. Data is stored in the database (SQLite `prisma/dev.db`). After signup, the user is logged in (cookie set).
- **Sign in** – Email + password. On success, a JWT is stored in an httpOnly cookie.
- **Sign out** – Clears the auth cookie.
- **Session** – `GET /api/auth/me` reads the cookie and returns the current user (or `null`). Used by the Navbar and any component that needs auth state.

## REST API (for coordination between components)

| Method | Route | Body | Response |
|--------|--------|------|----------|
| POST | `/api/auth/signup` | `{ email, password, name? }` | `{ user }` + Set-Cookie |
| POST | `/api/auth/signin` | `{ email, password }` | `{ user }` + Set-Cookie |
| POST | `/api/auth/signout` | – | `{ ok: true }` + clear cookie |
| GET | `/api/auth/me` | – | `{ user \| null }` |

All requests that set or use the session use `credentials: "include"` so the cookie is sent.

## Database

- **Prisma** + **SQLite** (dev). Schema: `prisma/schema.prisma` (model `User`: id, email, passwordHash, name, createdAt).
- Create/update DB: `npx prisma db push`
- For production you can switch the datasource to PostgreSQL and set `DATABASE_URL` in the environment.

## Environment

- `.env` (see `.env.example`):
  - `DATABASE_URL` – e.g. `file:./dev.db` for SQLite.
  - `JWT_SECRET` – Used to sign JWTs. **Use a long random value in production.**

## Components and pages

- **Context:** `AuthProvider` in `components/Providers.tsx`; `useAuth()` in `contexts/AuthContext.tsx` (user, loading, signOut, refreshUser).
- **Forms:** `components/auth/SignUpForm.tsx`, `components/auth/SignInForm.tsx` (call the API, then refresh user and redirect).
- **Pages:** `/signup`, `/signin`.
- **Navbar:** Shows “Sign in” / “Sign up” when logged out; shows user name and “Sign out” when logged in.

## Security notes

- Passwords are hashed with **bcrypt** before storing.
- JWT is in an **httpOnly** cookie (not readable by JS).
- In production, set a strong `JWT_SECRET` and use HTTPS.
