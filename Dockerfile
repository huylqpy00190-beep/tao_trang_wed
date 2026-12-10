# syntax=docker/dockerfile:1
FROM ghcr.io/cirruslabs/flutter:3.32.0 AS flutter-build

WORKDIR /workspace

COPY pubspec.yaml pubspec.lock* l10n.yaml* ./
RUN flutter pub get

COPY . .

ARG API_BASE_URL=/api/v1
ARG STUDIO_ADMIN_HOST=studio.studiosandbox.site

RUN flutter build web --release --no-wasm-dry-run \
    --dart-define=API_BASE_URL=${API_BASE_URL} \
    --dart-define=STUDIO_ADMIN_HOST=${STUDIO_ADMIN_HOST}

# Production Nginx runtime stage
FROM nginx:1.27-alpine

RUN apk add --no-cache curl

COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=flutter-build /workspace/build/web /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=5 \
  CMD curl -fsS http://127.0.0.1/nginx-health || exit 1

CMD ["nginx", "-g", "daemon off;"]
