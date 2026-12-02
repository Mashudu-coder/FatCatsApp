<div align="center">

# RedSkippa API

**ASP.NET Core Web API powering the RedSkippa mobile app for Fat Cats AC**

![.NET](https://img.shields.io/badge/.NET-512BD4?logo=dotnet&logoColor=white)
![C#](https://img.shields.io/badge/C%23-239120?logo=csharp&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?logo=microsoftsqlserver&logoColor=white)
![EF Core](https://img.shields.io/badge/EF%20Core-Code--First-blue)
![Status](https://img.shields.io/badge/status-in%20development-orange)

[Frontend Repo](https://github.com/Mashudu-coder/FatCatsApp) · [Report a Bug](../../issues) · [Request a Feature](../../issues)

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Architecture](#architecture)
5. [Roles and Permissions](#roles-and-permissions)
6. [Race Result Verification Workflow](#race-result-verification-workflow)
7. [API Endpoints](#api-endpoints)
8. [Getting Started](#getting-started)
9. [Configuration](#configuration)
10. [Database and Migrations](#database-and-migrations)
11. [Testing](#testing)
12. [Roadmap](#roadmap)
13. [Contributing](#contributing)
14. [Author](#author)

---

## Overview

Fat Cats AC is an athletics club that needs one place to manage events, members, reminders and race results. **RedSkippa** is the mobile app built for that, and this repository contains its **backend REST API**.

The API handles authentication, role-based access, club events, membership applications and a **race-result verification workflow**. Members submit results with supporting evidence, administrators review them, and only approved results count towards profiles and statistics.

| Component | Repository |
| --- | --- |
| Mobile app (React Native, Expo) | [FatCatsApp](https://github.com/Mashudu-coder/FatCatsApp) |
| Backend API (this repo) | RedSkippa API |

> **Status:** Under active development. Features are built and pushed incrementally, so see the [Roadmap](#roadmap) for current progress.

## Features

- **Role-based access control** for Members, Admins and Super Admins
- **Member profiles** and **membership applications** with an administrator review flow
- **Event management** for creating, updating and viewing club events
- **Race-result submission** with supporting evidence
- **Result verification workflow** so only administrator-approved results affect member statistics
- **Reminders** for upcoming club events *(planned)*
- **Interactive API documentation** with Swagger / OpenAPI

## Tech Stack

| Area | Technology |
| --- | --- |
| Language | C# |
| Framework | ASP.NET Core Web API |
| ORM | Entity Framework Core (code-first migrations) |
| Querying | LINQ |
| Database | SQL Server |
| API Docs | Swagger|
| Authentication | Jwt Bearear/  Security Key |
| Version Control | Git and GitHub |

## Architecture

The API follows a layered structure that separates HTTP concerns from business logic and data access.

```
RedSkippaApi/
├── Controllers/      # HTTP endpoints, request validation, status codes
├── Services/         # Business logic and workflows
├── Models/           # EF Core entities
├── DTOs/             # Request and response contracts
├── Data/             # DbContext and Migrations
├── Program.cs        # Startup, dependency injection, middleware
└── appsettings.json  # Configuration
```
<!-- Update the folder names to match your solution. -->

**Design decisions**

- **Dependency Injection** is used for services and the DbContext to keep components loosely coupled and testable.
- **DTOs** keep API contracts separate from database entities.
- **Code-first migrations** keep the schema versioned alongside the code.

## Roles and Permissions

| Capability | Member | Admin | Super Admin |
| --- | :---: | :---: | :---: |
| View events and own profile | Y | Y | Y |
| Submit race results with evidence | Y | Y | Y |
| Create and manage events | N | Y | Y |
| Review membership applications | N | Y | Y |
| Approve or reject race results | N | Y | Y |
| Manage admin accounts | N | N | Y |

<!-- Adjust this table to match what you have actually implemented. -->

## Race Result Verification Workflow

Only verified results count towards member profiles and statistics.

1. A member submits a race result with supporting evidence. It is saved as **Pending**.
2. An administrator reviews the pending result and the evidence.
3. If **approved**, the result updates the member's profile and statistics.
4. If **rejected**, the result is marked as rejected and does not count.

## API Endpoints

Full interactive documentation is available through Swagger at `/swagger` when the API is running locally.

<!-- Once deployed, add: **Live API docs:** https://your-app-name.azurewebsites.net/swagger -->

| Method | Endpoint | Description | Access | Status |
| --- | --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Authenticate a user | Public | |
| `GET` | `/api/events` | List club events | Authenticated | |
| `POST` | `/api/events` | Create an event | Admin | |
| `POST` | `/api/membership-applications` | Submit an application | Public |  |
| `PUT` | `/api/membership-applications/{id}/review` | Approve or reject an application | Admin |  |
| `POST` | `/api/race-results` | Submit a result with evidence | Member |  |
| `PUT` | `/api/race-results/{id}/verify` | Approve or reject a result | Admin |  |



## Getting Started

### Prerequisites

- [.NET SDK](https://dotnet.microsoft.com/download) 
- [SQL Server](https://www.microsoft.com/sql-server)
- [EF Core CLI tools](https://learn.microsoft.com/ef/core/cli/dotnet): `dotnet tool install --global dotnet-ef`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Mashudu-coder/<repo-name>.git
cd <repo-name>

# 2. Restore dependencies
dotnet restore

# 3. Apply database migrations
dotnet ef database update

# 4. Run the API
dotnet run
```

Then open `https://localhost:<5000>/swagger` to explore the endpoints.

## Configuration

Set the following in `appsettings.Development.json`, or use [user secrets](https://learn.microsoft.com/aspnet/core/security/app-secrets) for sensitive values:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=RedSkippaDb;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

> **Never commit secrets** such as connection strings with passwords or signing keys. Use user secrets locally and environment variables in deployment.

## Database and Migrations

The schema is managed with EF Core code-first migrations.

```bash
# Create a new migration after changing a model
dotnet ef migrations add <MigrationName>

# Apply pending migrations
dotnet ef database update

# Roll back to a specific migration
dotnet ef database update <PreviousMigrationName>
```

## Roadmap

-  Project setup and database schema with EF Core migrations
-  Authentication and role-based authorisation
-  Event management endpoints
-  Membership applications and admin review
-  Race-result submission and verification workflow
-  Reminders
-  CI pipeline with GitHub Actions
-  Deployment



## Contributing

This is a personal project, but feedback is welcome. To suggest a change:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

## Author

**Rathogwa Mashudu Lucky** — Junior .NET / C# Software Developer

[GitHub](https://github.com/Mashudu-coder) · [LinkedIn](http://www.linkedin.com/in/rathogwa-lucky) · [Portfolio](https://rathogwaluckyportfolio.netlify.app/) · rathogwalucky06@gmail.com
