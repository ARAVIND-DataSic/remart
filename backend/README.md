# ReMart Backend

Java 21 / Spring Boot 3 REST API. The database schema is owned by the database member; Hibernate is configured with `ddl-auto=validate`.

## Environment variables

| Variable | Required | Default / example |
|---|---:|---|
| `DB_URL` | Yes | `jdbc:postgresql://localhost:5432/remart` |
| `DB_USERNAME` | Yes | `remart` |
| `DB_PASSWORD` | Yes | secret |
| `JWT_SECRET` | Yes | at least 32 bytes |
| `JWT_EXPIRATION_MS` | No | `86400000` |
| `UPLOAD_DIR` | No | `/app/uploads` locally; `/app/uploads` in Docker |
| `CORS_ALLOWED_ORIGINS` | No | `http://localhost:5173` |

## Local run

```powershell
cd backend
$env:DB_URL="jdbc:postgresql://localhost:5432/remart"
$env:DB_USERNAME="remart"
$env:DB_PASSWORD="change-me"
$env:JWT_SECRET="replace-with-a-random-secret-of-at-least-32-bytes"
$env:JWT_EXPIRATION_MS="86400000"
$env:UPLOAD_DIR="./uploads"
$env:CORS_ALLOWED_ORIGINS="http://localhost:5173"
mvn spring-boot:run
```

## Test

```powershell
cd backend
mvn test
```

Swagger UI: `http://localhost:8080/swagger-ui.html`  
OpenAPI: `http://localhost:8080/api-docs`  
Health: `http://localhost:8080/actuator/health`

## Docker

```powershell
cd backend
docker build -t remart-backend .
docker run --rm -p 8080:8080 `
  -e DB_URL="jdbc:postgresql://host.docker.internal:5432/remart" `
  -e DB_USERNAME="remart" `
  -e DB_PASSWORD="change-me" `
  -e JWT_SECRET="replace-with-a-random-secret-of-at-least-32-bytes" `
  -e JWT_EXPIRATION_MS="86400000" `
  -e UPLOAD_DIR="/app/uploads" `
  -e CORS_ALLOWED_ORIGINS="http://localhost:5173" `
  remart-backend
```

For JWT generation and production secrets, use a cryptographically random value of at least 32 bytes.
