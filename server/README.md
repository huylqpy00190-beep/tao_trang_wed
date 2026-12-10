# Studio Sandbox API

## Local setup

1. Start PostgreSQL and apply both migrations on a fresh volume:

   `docker compose up -d postgres`

2. Copy `.env.example` to `.env` and set a random `JWT_SECRET` with at least 32 characters. Configure `GOOGLE_MAPS_API_KEY` for Maps import.

3. Install Dart Frog CLI once:

   `dart pub global activate dart_frog_cli`

4. Start the API from this directory with the environment variables in `.env` exported:

   `dart_frog dev --port 8080`

The local database URL is `postgresql://postgres:postgres@localhost:5432/studio_sandbox`. For a clean database, remove the local volume with `docker compose down -v` and start it again.

## Routes

- `POST /api/v1/auth/register`, `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`, `POST /api/v1/auth/logout`
- `POST /api/v1/tenants/switch`, `POST /api/v1/tenants/sandbox/reset`
- `GET /api/v1/business-profile`, `PUT /api/v1/business-profile`
- `POST /api/v1/business-profile/google-maps`
- `GET /api/v1/media?q=logo&folderId=...`, `POST /api/v1/media` (multipart file field: `file`)
- `GET|POST /api/v1/media/folders`
- `GET /api/v1/media/{id}/file`, `DELETE /api/v1/media/{id}`

Protected routes use `Authorization: Bearer <accessToken>`. Media bytes are stored under `MEDIA_STORAGE_DIR`; in production, mount persistent storage and serve only through the authenticated media route or move the storage adapter to private object storage.

## Smoke checks

Register a workspace, then use the returned access token for protected routes:

```sh
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H 'content-type: application/json' \
  -d '{"email":"owner@example.test","password":"a-long-password-123","name":"Owner","businessName":"Demo Shop"}'
```

Use the session access token to GET/PUT the business profile, create a media folder, upload an image/video with multipart form data, list and download that asset, then delete it. Test tenant isolation by creating a second account and attempting to fetch the first account's media ID; it must return 404. The seeded sandbox admin is invited and intentionally has no password hash.
