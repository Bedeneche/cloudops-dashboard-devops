# Vercel CloudOps migration

This branch introduces the Vercel-focused application backend while preserving the existing AWS implementation on the original branch.

## Current API design

- `POST /api/integrations/vercel/connect`: validate and securely store a Vercel personal access token.
- `GET /api/integrations/vercel/status`: check the connected Vercel account.
- `DELETE /api/integrations/vercel/disconnect`: remove the stored connection.
- `GET /api/vercel/projects`: list projects from the connected Vercel account.
- `GET /api/vercel/deployments`: list deployments, optionally filtered by projectId and state.
- `GET /api/workspaces` and `POST /api/workspaces`: list and create user workspaces.

All integration routes require the CloudOps JWT.

## Database migration

Run `backend/migrations/001_vercel_platform.sql` against the managed PostgreSQL database after the original users/projects schema has been created.

## Required Vercel environment variables

- `DATABASE_URL`: managed PostgreSQL connection string.
- `JWT_SECRET`: long random secret used by the existing authentication routes.
- `TOKEN_ENCRYPTION_KEY`: exactly 64 hexadecimal characters (32 bytes) for AES-256-GCM encryption of connected access tokens.
- `FRONTEND_URL`: deployed frontend origin, or comma-separated allowed origins.

Generate an encryption key with:

```bash
openssl rand -hex 32
```

Never commit real credentials or tokens. Users should create a scoped Vercel access token and submit it over HTTPS. The backend validates it with Vercel before storing an encrypted copy.

## Vercel deployment

The repository uses a Vercel catch-all function at `api/[...path].js`. The Express app is exported as a handler; it must not call `app.listen()` in the serverless runtime.

## Remaining implementation work

The dashboard UI still needs to be switched from AWS-specific screens to workspace, connected-account, Vercel-project and deployment views. GitHub/GitLab OAuth, deployment detail views, webhook-driven refresh, automated tests and production hardening are subsequent milestones.
