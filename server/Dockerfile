# syntax=docker/dockerfile:1
FROM dart:stable AS build

WORKDIR /app

# Activate Dart Frog CLI for production bundle generation
RUN dart pub global activate dart_frog_cli

COPY pubspec.* ./
RUN dart pub get

COPY . .
RUN /root/.pub-cache/bin/dart_frog build && mkdir -p /app/build/public

WORKDIR /app/build
RUN dart pub get --offline || dart pub get
RUN dart compile exe bin/server.dart -o bin/server

# Runtime stage
FROM debian:trixie-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=build /app/build/bin/server /app/bin/server
COPY --from=build /app/build/public /app/public

RUN mkdir -p /app/var/media

ENV PORT=8080
ENV MEDIA_STORAGE_DIR=/app/var/media

EXPOSE 8080

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
  CMD curl -fsS http://127.0.0.1:8080/api/v1/health || exit 1

CMD ["/app/bin/server"]
