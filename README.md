# Studio Sandbox

Flutter Web studio UI and Dart Frog API for multi-tenant business website setup.

## Start PostgreSQL

The compose file mounts migrations into PostgreSQL's initialization directory. On first startup it creates the schema and sandbox seed:

```sh
docker compose up -d postgres
```

If this database volume already existed before adding migrations, apply `database/migrations/001_initial_schema.sql` and `database/migrations/002_backend_core.sql` with your migration runner or recreate the local volume with `docker compose down -v`.

## Start the API

```sh
cd server
cp .env.example .env
# Set JWT_SECRET to a random value with at least 32 characters.
set -a
source .env
set +a
dart pub get
dart pub global activate dart_frog_cli
dart_frog dev --port 8080
```

Configure `GOOGLE_MAPS_API_KEY` to enable the Google Maps import tab. Media files persist under `MEDIA_STORAGE_DIR`.

## Start the Flutter Web app

From the project root:

```sh
flutter pub get
flutter run -d chrome --dart-define=API_BASE_URL=http://localhost:8080/api/v1
```

For a production deployment, set `API_BASE_URL` to the HTTPS API origin/path. Configure `CORS_ALLOWED_ORIGINS` in the API to the exact public Studio origins.

## Available screens

- Register or sign in against the API.
- Switch among the signed-in user's tenant workspaces.
- Edit the five business profile tabs and import place details from Google Maps.
- Change industry and save; the sidebar solution label updates from the API-backed profile state.
- Create media folders, upload images/videos with progress, search/filter, preview and delete.

The seeded sandbox administrator remains invited without a password by design. Create a normal account to use the registration flow; workspace switching only shows tenants where that account has an active membership.
