# BookVerse Architecture Design

## 1. Overview
BookVerse is a production-ready social platform for discovering, reviewing, tracking, and recommending books.

## Goals
- Clean layered architecture
- REST API
- Modular backend
- Scalable deployment
- Easy maintenance

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript + Tailwind CSS |
| Backend | Go + Gin |
| Database | PostgreSQL |
| Cache | Redis |
| Authentication | JWT |
| External API | Open Library API |
| Storage | Cloudinary (later AWS S3) |
| DevOps | Docker, GitHub Actions |
| Deployment | AWS EC2 |

---

## High-Level Architecture

```text
                    Internet
                        │
                        ▼
            React + TypeScript Frontend
                        │
                 HTTPS REST API
                        │
                        ▼
                  Go + Gin Backend
                        │
        ┌───────────────┼────────────────┐
        ▼               ▼                ▼
   PostgreSQL       Redis Cache    JWT Middleware
        │
        ├──────────────┐
        ▼              ▼
 Open Library API   Cloudinary
```

---

## Request Flow

1. User opens the application.
2. React sends REST requests.
3. Gin validates requests.
4. Services execute business logic.
5. Repository queries PostgreSQL.
6. Redis is used for caching.
7. Open Library provides external metadata.

---

## Backend Layers

```text
handlers/
services/
repositories/
models/
middleware/
routes/
config/
```

- Handlers → HTTP endpoints
- Services → Business logic
- Repositories → Database access
- Middleware → JWT, Logging, CORS
- Models → Database entities

---

## Frontend Layers

```text
pages/
components/
hooks/
services/
layouts/
context/
assets/
```

---

## Database Modules

- Users
- Books
- Reviews
- Reading Lists
- Social
- Recommendations
- Analytics

---

## Authentication

- bcrypt password hashing
- JWT access token
- Refresh tokens
- Protected routes

---

## Caching

Redis stores:
- Search results
- Book details
- Trending books
- Recommendations

---

## Deployment

```text
Git Push
   │
GitHub Actions
   │
Build Docker Images
   │
Deploy to AWS EC2
   │
Docker Compose
   │
React + Go + PostgreSQL + Redis
```

---

## Future Improvements

- Kubernetes
- Prometheus
- Grafana
- Elasticsearch
- AWS S3
- Microservices

---

## Week 1 Deliverables

- Architecture approved
- Folder structure finalized
- Technology stack finalized
- API strategy documented
- Deployment strategy documented
