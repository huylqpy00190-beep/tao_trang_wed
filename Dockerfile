# syntax=docker/dockerfile:1
# Production Nginx runtime stage using Flutter Web release bundle in build/web.
# Rebuild web bundle on host before rebuilding image when Dart UI changes:
#   flutter build web --release --no-wasm-dry-run \
#     --dart-define=API_BASE_URL=/api/v1 \
#     --dart-define=STUDIO_ADMIN_HOST=studio.studiosandbox.site
FROM nginx:1.27-alpine

ARG API_BASE_URL=/api/v1
ARG STUDIO_ADMIN_HOST=studio.studiosandbox.site

RUN apk add --no-cache curl

COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY build/web /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=5 \
  CMD curl -fsS http://127.0.0.1/nginx-health || exit 1

CMD ["nginx", "-g", "daemon off;"]
