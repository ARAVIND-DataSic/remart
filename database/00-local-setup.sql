-- ReMart PostgreSQL local setup
-- Run this file in psql while connected to the maintenance database (usually "postgres").
-- Do not put real passwords in this file.

\echo '1. Create the application role.'
\echo 'Enter a password for remart_user when prompted.'
\prompt 'remart_user password: ' remart_password

DO $body$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_roles
        WHERE rolname = 'remart_user'
    ) THEN
        EXECUTE format(
            'CREATE ROLE remart_user LOGIN PASSWORD %L',
            :'remart_password'
        );
    ELSE
        EXECUTE format(
            'ALTER ROLE remart_user LOGIN PASSWORD %L',
            :'remart_password'
        );
    END IF;
END;
$body$;

\echo '2. Create remart_db if it does not exist.'
SELECT 'CREATE DATABASE remart_db OWNER remart_user'
WHERE NOT EXISTS (
    SELECT 1
    FROM pg_database
    WHERE datname = 'remart_db'
)\gexec

\echo '3. Connect to remart_db and grant public-schema access.'
\connect remart_db
GRANT USAGE, CREATE ON SCHEMA public TO remart_user;
ALTER DEFAULT PRIVILEGES FOR ROLE remart_user IN SCHEMA public
    GRANT ALL PRIVILEGES ON TABLES TO remart_user;
ALTER DEFAULT PRIVILEGES FOR ROLE remart_user IN SCHEMA public
    GRANT ALL PRIVILEGES ON SEQUENCES TO remart_user;

\echo '4. remart_db is ready. Run 01-schema.sql and the remaining files from remart_db.'
