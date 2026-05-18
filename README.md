# Placement Management System

Full-stack placement management application with a Spring Boot backend and React frontend.

## Prerequisites

- Java 17
- Node.js and npm
- PostgreSQL

## Database

Create a PostgreSQL database named `pmc_db`.

Default local backend settings are in `backend/src/main/resources/application.properties`:

- URL: `jdbc:postgresql://localhost:5432/pmc_db`
- Username: `postgres`
- Password: `root`
- Backend port: `8080`

Update that file if your local PostgreSQL credentials are different.

## Run Backend

```powershell
cd backend
.\gradlew.bat bootRun
```

The backend runs at `http://localhost:8080`.

## Run Frontend

```powershell
cd frontend
npm install
npm start
```

The frontend runs at `http://localhost:3000`.

## Build Checks

```powershell
cd backend
.\gradlew.bat build
```

```powershell
cd frontend
npm run build
```
