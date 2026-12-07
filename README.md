# Notes Application

Full Stack Implementation Exercise – Ensolvers

## Overview

This project implements **Phase 1** and **Phase 2** of the Ensolvers Full Stack Exercise.

The application allows users to:

* Create notes
* Edit notes
* Delete notes
* Archive notes
* Unarchive notes
* List active notes
* List archived notes
* Create tags
* Edit tags
* Delete tags
* Add tags to notes
* Remove tags from notes
* Filter notes by tag

The application follows a **Single Page Application (SPA)** architecture:

* **Frontend:** Vue.js + Vite
* **Backend:** NestJS REST API
* **Database:** PostgreSQL
* **ORM:** Prisma

Data persistence is implemented using PostgreSQL and Prisma ORM. No in-memory storage or mocks are used.

---

## Project Structure

```text
.
├── backend
│   ├── src
│   ├── prisma
│   ├── Dockerfile
│   └── package.json
│
├── frontend
│   ├── src
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── start-project.sh
└── README.md
```

---

## Architecture

### Frontend

* Vue 3
* Vue Router
* Vite
* Axios

The frontend is a standalone SPA that communicates with the backend through REST endpoints.

### Backend

The backend is implemented using NestJS and follows a layered architecture:

* Controllers
* Services
* Repositories
* Domain Entities

The backend exposes REST endpoints consumed by the frontend.

### Database

* PostgreSQL 17
* Prisma ORM

Database schema creation and migrations are handled automatically through Prisma migrations.

---

## Runtime Requirements

The application is containerized using Docker.

### Required Software

| Tool           | Version       |
| -------------- | ------------- |
| Docker         | 28.x or newer |
| Docker Compose | 2.x or newer  |

---

## Technology Stack

### Backend

| Technology                         | Version |
| ---------------------------------- | ------- |
| Node.js                            | 22      |
| NestJS                             | 11.0.1  |
| Prisma                             | 6.19.3  |
| PostgreSQL Driver (@prisma/client) | 6.19.3  |

### Frontend

| Technology | Version |
| ---------- | ------- |
| Node.js    | 22      |
| Vue        | 3.5.13  |
| Vue Router | 4.5.1   |
| Vite       | 6.3.3   |
| Axios      | 1.9.0   |

### Database

| Technology | Version |
| ---------- | ------- |
| PostgreSQL | 17      |

---

## Running the Application

### Linux / macOS

Grant execution permissions:

```bash
chmod +x start-project.sh
```

Run:

```bash
./start-project.sh
```

### Alternative

The application can also be started directly with Docker Compose:

```bash
docker compose up --build
```

---

## Application URLs

After startup:

### Frontend

```text
http://localhost:5173
```

### Backend

```text
http://localhost:3000
```

---

## Database

The PostgreSQL database is automatically created and initialized by Docker Compose.

Prisma migrations are automatically applied during backend startup.

Database configuration:

```text
Database: notesdb
Engine: PostgreSQL 17
ORM: Prisma
```

---

## Implemented User Stories (Phase 1)

### Notes Management

* Create notes
* Edit notes
* Delete notes

### Note Status

* Archive notes
* Unarchive notes

### Listing

* List active notes
* List archived notes

---

## Implemented User Stories (Phase 2)

### Tags Management

* Create tags
* Edit tags
* Delete tags

### Note-Tag Association

* Add tags to notes
* Remove tags from notes

### Filtering

* Filter notes by tag
* Combine tag filter with active/archived filter

---

## Authentication

This application does not implement authentication.

No login screen is required to use the application.

---

## Live Deployment

A live deployment is not included in this submission.

---

## Notes

The application is fully containerized.

Running Docker Compose automatically:

1. Starts PostgreSQL.
2. Creates the database.
3. Applies Prisma migrations.
4. Starts the NestJS backend.
5. Starts the Vue frontend.

No additional setup steps are required.
