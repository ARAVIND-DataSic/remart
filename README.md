# ReMart

## Local deployment with Docker Compose

1. Copy `.env.example` to `.env` and set `POSTGRES_PASSWORD` and `JWT_SECRET` to local values. `JWT_SECRET` must be at least 32 bytes.
2. From the repository root, run:

   ```powershell
   docker compose up --build -d
   ```

3. Open the frontend at `http://localhost:5173`. The backend health endpoint is `http://localhost:8080/actuator/health`.

The database schema and category seed are applied when the PostgreSQL volume is first created. Database data and uploaded images persist in Docker volumes when the services are stopped with `docker compose down`.