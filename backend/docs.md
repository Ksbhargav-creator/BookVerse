# BookVerse Backend Architecture

## Overview

The BookVerse backend is designed using a **layered architecture** that separates responsibilities into distinct packages. This keeps the codebase modular, maintainable, and scalable as the application grows.

Rather than placing all application logic inside a single file, each feature is divided into layers with a single responsibility. This architecture allows multiple developers to work independently, improves testability, and makes future migration to a microservices architecture significantly easier.

The request lifecycle is illustrated below:

```text
Client
   │
   ▼
Gin Router
   │
   ▼
Handler
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
PostgreSQL
```

Each layer only communicates with the layer directly below it.

---

# Project Structure

```text
backend/
│
├── cmd/
│   └── api/
│       └── main.go
│
├── internal/
│   ├── auth/
│   ├── books/
│   ├── reviews/
│   ├── users/
│   ├── library/
│   ├── server/
│   │   └── routes.go
│   ├── database/
│   ├── middleware/
│   ├── config/
│   └── logger/
│
├── migrations/
│
├── docs/
│
├── Dockerfile
├── docker-compose.yml
├── go.mod
└── go.sum
```

---

# Directory Responsibilities

## cmd/

The `cmd` directory contains the application's entry points.

Each executable application has its own folder.

For BookVerse, we currently have a single API server.

```text
cmd/
└── api/
    └── main.go
```

### Responsibilities

- Create the Gin engine
- Load application configuration
- Connect to the database
- Register routes
- Start the HTTP server

This directory should contain very little business logic.

---

## internal/

The `internal` directory contains the application's private implementation.

Go prevents packages outside the module from importing anything inside `internal`, making it ideal for code that should remain internal to BookVerse.

Each feature is organized into its own package.

---

# Feature Packages

Example:

```text
internal/
    auth/
    books/
    reviews/
    users/
    library/
```

Each feature owns everything related to that domain.

For example:

```text
auth/
├── handler.go
├── service.go
├── repository.go
└── model.go
```

This organization keeps related code together and avoids large "utility" folders.

---

# handler.go

The handler layer is responsible for HTTP communication.

It acts as the bridge between the client and the backend.

Responsibilities:

- Receive HTTP requests
- Parse JSON
- Validate request data
- Call the appropriate service
- Return HTTP responses
- Set HTTP status codes

Handlers should **not** contain business logic or SQL queries.

Example flow:

```text
POST /auth/signup

↓

Read JSON

↓

Validate request

↓

Call AuthService.SignUp()

↓

Return 201 Created
```

---

# service.go

The service layer contains the application's business logic.

This layer determines **how the application behaves**.

Examples:

- Hash passwords
- Check whether a user already exists
- Verify permissions
- Calculate recommendations
- Validate business rules

Services do **not** know anything about HTTP requests or SQL.

Instead, they coordinate the application's behavior.

Example:

```text
Sign Up

↓

Check if email exists

↓

Hash password

↓

Store user

↓

Return result
```

---

# repository.go

The repository layer communicates with the database.

Its only responsibility is data persistence.

Responsibilities:

- Execute SQL queries
- Insert records
- Update records
- Delete records
- Fetch records

Repositories should not contain business rules.

Example:

```text
CreateUser()

↓

INSERT INTO users ...
```

The service decides **when** to call the repository.

The repository decides **how** the data is stored.

---

# model.go

Models define the application's data structures.

Examples include:

- User
- Book
- Review
- ReadingList

Models are shared between handlers, services, and repositories.

Example:

```go
type User struct {
    ID           int
    Username     string
    Email        string
    PasswordHash string
}
```

---

# server/

The server package contains the HTTP server configuration.

Currently:

```text
server/
└── routes.go
```

Responsibilities:

- Register all API routes
- Group endpoints
- Configure API versioning
- Register middleware

Example:

```text
/api/v1/auth
/api/v1/books
/api/v1/reviews
/api/v1/users
```

As the project grows, this package may also configure:

- CORS
- Rate limiting
- Health endpoints
- API versioning
- Request logging

---

# database/

The database package is responsible for creating and managing database connections.

Responsibilities:

- Connect to PostgreSQL
- Configure connection pooling
- Handle database initialization
- Perform health checks

Business logic should never be placed here.

---

# middleware/

Middleware executes before requests reach the handlers.

Examples include:

- JWT authentication
- Logging
- Rate limiting
- Request tracing
- Panic recovery
- CORS

Middleware allows cross-cutting concerns to be implemented once and reused across the application.

---

# config/

The configuration package manages application settings.

Examples:

- Environment variables
- Database credentials
- JWT secrets
- Redis configuration
- AWS configuration

Keeping configuration centralized simplifies deployment across different environments.

---

# logger/

The logger package provides structured logging for the application.

Instead of printing plain text:

```text
User logged in
```

Structured logging produces machine-readable logs:

```json
{
  "level": "info",
  "user_id": 42,
  "endpoint": "/auth/login",
  "timestamp": "2026-07-06T12:00:00Z"
}
```

Structured logs integrate well with monitoring and observability tools.

---

# migrations/

Contains database migration files.

Example:

```text
000001_create_users.sql

000002_create_books.sql

000003_create_reviews.sql
```

Migrations allow the database schema to evolve in a controlled and reproducible manner.

---

# docs/

Contains project documentation.

Examples:

- API documentation
- Architecture decisions
- Database schema
- Deployment guides
- Engineering handbook

---

# Request Lifecycle

A typical request follows the sequence below:

```text
Frontend

↓

Gin Router

↓

Handler

↓

Service

↓

Repository

↓

PostgreSQL

↓

Repository

↓

Service

↓

Handler

↓

HTTP Response
```

Each layer has a single responsibility and communicates only with adjacent layers.

---

# Design Principles

The backend architecture follows several engineering principles:

- Separation of concerns
- Single responsibility principle
- Feature-based organization
- Modular design
- Clear dependency flow
- Maintainability
- Scalability
- Testability

---

# Future Expansion

As BookVerse evolves, additional packages may be introduced:

```text
recommendations/
notifications/
cache/
search/
workers/
metrics/
telemetry/
storage/
```

Because the project is organized by feature rather than by file type, new functionality can be added with minimal impact on existing code.

---

# Long-Term Goal

The architecture is intentionally designed as a **modular monolith**.

This provides the simplicity of a single application while enforcing clear boundaries between domains.

If future scaling requires microservices, many of these feature packages can be extracted into independent services with minimal restructuring.