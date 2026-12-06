# Employee Project Allocation Portal

<p align="center">
  <strong>A centralized workforce planning and project resource management platform</strong><br>
  Manage employees, skills, project requirements, candidate pipelines, and allocations in one place.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white" alt="Angular 22">
  <img src="https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet&logoColor=white" alt=".NET 10">
  <img src="https://img.shields.io/badge/SQL_Server-Database-CC2927?logo=microsoftsqlserver&logoColor=white" alt="SQL Server">
  <img src="https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens&logoColor=white" alt="JWT Authentication">
</p>

---

## Overview

The Employee Project Allocation Portal is a full-stack HR resource management application that helps administrators manage workforce information and align employee skills with project needs.

It supports the resource lifecycle—from maintaining employee and project data, discovering skill-matched candidates, and allocating staff to active projects, through releasing resources and retaining allocation history.

## Key Capabilities

| Module | What it supports |
|---|---|
| **Dashboard** | Workforce availability, project activity, and allocation statistics |
| **Employees** | Employee records, locations, contact details, training information, and skills |
| **Skills** | Central skill catalog and employee-skill associations |
| **Projects** | Client, technology, location, timeline, capacity, and project status |
| **Project Skills** | Skills and technical requirements defined per project |
| **Resource Pool** | Available employee discovery and project-based skill filtering |
| **Project Candidates** | Candidate tracking with Applied, Shortlisted, Interview, and Rejected statuses |
| **Allocations** | Project assignment, role, active/released status, and allocation history |
| **Authentication** | JWT login, protected routes, and HR Admin authorization |

## Business Rules

- Employee codes, employee emails, skill names, and project codes are unique.
- Employees and projects can have multiple skill associations, without duplicate links.
- An employee can have only **one active allocation** at a time.
- Released employees can be allocated again; allocation history remains available.
- New allocations are restricted to active projects.
- Resource Pool excludes employees who are actively allocated.
- Project-based resource filtering matches **all** skills assigned to that project.
- Projects without configured skills can return all available employees.
- Employees and projects with allocation history are protected from deletion.
- Management APIs require authenticated HR Admin access.

## Technology

**Frontend:** Angular 22, TypeScript, standalone components, HTML, SCSS, Angular Router, HTTP Client, route guards, and HTTP interceptors.

**Backend:** ASP.NET Core Web API (.NET 10), C#, Entity Framework Core, service-layer architecture, ASP.NET Core Identity, JWT, and role-based authorization.

**Database & Tools:** SQL Server / LocalDB, EF Core migrations, Swagger / OpenAPI, Git, and GitHub.

## Architecture

```text
Angular SPA
  ├── Feature modules and shared layout
  ├── Auth service, route guards, HTTP interceptor
  └── REST API integration
          │
          ▼
ASP.NET Core Web API
  ├── Controllers
  ├── DTOs and Models
  ├── Service Layer
  ├── Authentication / Authorization
  └── Entity Framework Core
          │
          ▼
SQL Server
  ├── Employees and Skills
  ├── Projects and Project Skills
  ├── Project Candidates
  ├── Project Allocations
  └── Identity and Role Tables
```

## Project Structure

```text
employee-project-allocation/
├── Backend/
│   ├── Controllers/
│   ├── Data/
│   ├── DTOs/
│   ├── Models/
│   ├── Services/
│   │   ├── Interfaces/
│   │   └── Implementations/
│   ├── Migrations/
│   ├── Properties/
│   ├── Program.cs
│   └── EmployeeProjectAllocation.csproj
├── Frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/       # Authentication, guards, interceptors
│   │   │   ├── layout/
│   │   │   └── features/   # Dashboard and business modules
│   │   ├── assets/
│   │   └── styles.scss
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- .NET 10 SDK
- Node.js and npm compatible with Angular 22
- Angular CLI
- SQL Server LocalDB or SQL Server
- Visual Studio / Visual Studio Code
- Git

### 1. Clone the repository

```bash
git clone https://github.com/anirudhxmishra/employee-project-allocation.git
cd employee-project-allocation
```

### 2. Configure the database

Set `DefaultConnection` in `Backend/appsettings.json` to match your SQL Server instance. Example for LocalDB:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=EmployeeProjectAllocationDB;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
  }
}
```

### 3. Configure secrets

Set the JWT signing key and HR Admin credentials using ASP.NET Core User Secrets or environment variables. Never commit passwords, signing keys, or other sensitive values.

### 4. Run the backend

```bash
cd Backend
dotnet restore
dotnet ef database update
dotnet build
dotnet run
```

Example backend URL: `http://localhost:5104`

### 5. Run the frontend

Open another terminal:

```bash
cd Frontend
npm install
ng serve
```

Frontend URL: `http://localhost:4200`

Open the frontend in your browser and sign in with the configured HR Admin account. Swagger is available at the backend's configured Swagger URL in Development mode (commonly `http://localhost:5104/swagger`).

## API Modules

The REST API is organized around these areas:

`Auth` · `Employees` · `Skills` · `Projects` · `ProjectSkills` · `ResourcePool` · `ProjectCandidates` · `Allocations` · `Dashboard`

For endpoint details and request/response schemas, run the backend in Development mode and use Swagger / OpenAPI.

## Sample Development Data

The documented development database includes:

| Entity | Records |
|---|---:|
| Employees | 100 |
| Skills | 28 |
| Projects | 20 |
| Employee Skills | 242 |
| Project Skills | 57 |
| Project Candidates | 799 |
| Allocation History | 100 |
| Active Allocations | 75 |
| Released Allocations | 25 |

Sample data includes multiple locations and technology skill areas. It is intended for local development and demonstration.

## Security & Data Integrity

- JWT-based authentication and HR Admin role authorization
- Angular route guards and token-injecting HTTP interceptor
- Database constraints and indexes for uniqueness and allocation integrity
- Sensitive configuration managed outside source control

## Project Status

Core application modules and workflows are implemented, including employee and project management, skill-based resource discovery, candidate tracking, allocation and release history, dashboard statistics, and authenticated administration.

## Author & Repository

**Anirudh Mishra**

- GitHub: [@anirudhxmishra](https://github.com/anirudhxmishra)
- Repository: [Employee Project Allocation Portal](https://github.com/anirudhxmishra/employee-project-allocation)

---

<p align="center">
  <sub>Built as a portfolio project demonstrating enterprise-style workforce management with Angular, ASP.NET Core, and SQL Server.</sub>
</p>
