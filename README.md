# Employee Project Allocation Portal

A centralized employee and project resource management portal designed to simplify employee management, skill tracking, project management, candidate identification, and employee project allocation.

The application provides a unified platform for managing employee records, maintaining technical skills, defining project requirements, identifying suitable employees, tracking allocation history, and monitoring workforce availability.

Built as a practical enterprise application, the project focuses on clean architecture, maintainability, data integrity, secure access, and real-world HR resource management workflows.

---

## Overview

The Employee Project Allocation Portal helps organizations manage the relationship between employees, their technical skills, and project resource requirements.

HR administrators can maintain employee and project information, associate employees with multiple skills, define project-specific skill requirements, identify matching candidates, allocate employees to active projects, and release employees when allocations end.

The portal also provides a centralized dashboard for monitoring workforce availability, project activity, and allocation statistics.

---

## Features

### 1. Employee Management

- Create, view, update, and manage employee records.
- Maintain employee details such as employee code, name, email, location, mobile number, and training information.
- Prevent duplicate employee codes and email addresses.
- Associate employees with multiple technical skills.
- View employee skill information.
- Protect employee records associated with allocation history from accidental deletion.

### 2. Skills Management

- Create and manage technical skills.
- Maintain a centralized skill catalog.
- Assign multiple skills to employees.
- View skills associated with individual employees.
- Prevent duplicate skill names and employee-skill assignments.

### 3. Project Management

- Create, view, update, and manage projects.
- Maintain project details, client information, technology, location, and project timelines.
- Define required employee counts.
- Track project status: Active, Inactive, and Completed.
- Associate projects with multiple required skills.
- Prevent deletion of projects with existing allocation history.

### 4. Project Skills Management

- Define skill requirements for individual projects.
- Associate multiple skills with a project.
- Maintain project-specific technical requirements.
- Support skill-based employee matching and resource filtering.

### 5. Resource Pool

- View employees who are currently available for allocation.
- Exclude employees with active project allocations.
- Filter employees by project requirements.
- Identify suitable resources based on technical skills.
- Support project-specific resource discovery.
- View employee details and candidate project information.

### 6. Project Candidates

- Identify employees who match project skill requirements.
- Maintain employee-project candidate associations.
- Track candidate statuses such as Applied, Shortlisted, Interview, and Rejected.
- Store candidate shortlist dates, interview dates, and remarks.
- Support candidate discovery across multiple projects.

### 7. Employee Project Allocation

- Allocate employees to projects.
- Assign roles to employees within projects.
- Maintain allocation dates and allocator information.
- Track active and released allocations.
- Maintain complete allocation history.
- Prevent employees from having multiple active project allocations.
- Allow employees to be allocated again after their previous allocation is released.
- Restrict new allocations to active projects.

### 8. Allocation Release and History

- Release employees from active projects.
- Maintain release dates.
- Preserve historical allocation records.
- Track employee allocation history.
- Make released employees available for future allocation.

### 9. Dashboard

- View total employees.
- Monitor allocated and available employees.
- Track total and active projects.
- Monitor total allocations and active allocations.
- Provide centralized workforce and project statistics.

### 10. Authentication and Authorization

- Implement secure authentication using ASP.NET Core Identity and JWT.
- Provide a dedicated login page.
- Authenticate users using email and password.
- Generate and validate JWT access tokens.
- Protect management APIs using authorization.
- Restrict management operations to the HR Admin role.
- Maintain authenticated frontend sessions using browser session storage.
- Protect frontend routes using authentication guards.
- Automatically attach JWT tokens to authorized API requests through an HTTP interceptor.

---

## Application Modules

| Module | Description |
|---|---|
| Dashboard | Workforce and project statistics |
| Employees | Employee information management |
| Skills | Technical skill catalog management |
| Projects | Project and client information management |
| Project Skills | Project-specific skill requirements |
| Resource Pool | Available employee discovery and filtering |
| Project Candidates | Employee-project matching and candidate tracking |
| Allocations | Employee project assignment and release history |
| Authentication | Login, JWT authentication, and HR Admin authorization |

---

## Business Rules

- Every employee must have a unique employee code.
- Employee email addresses must be unique.
- Skill names must be unique.
- Project codes must be unique.
- An employee can have multiple skills.
- A project can require multiple skills.
- Employee-skill assignments must not contain duplicates.
- Project-skill assignments must not contain duplicates.
- An employee can have only one active project allocation at a time.
- An employee can be allocated again after their previous allocation is released.
- Only active projects can receive new employee allocations.
- Allocation history is retained even after an employee is released.
- Employees and projects with allocation history cannot be deleted.
- Resource Pool excludes employees with active allocations.
- Project-specific resource filtering requires employees to possess all skills associated with the selected project.
- A project without assigned project skills can return all currently available employees.
- Management APIs require authentication and HR Admin authorization.

---

## Technology Stack

### Backend

- ASP.NET Core Web API (.NET 10)
- C#
- Entity Framework Core
- SQL Server
- SQL Server LocalDB
- ASP.NET Core Identity
- JWT Authentication
- Role-Based Authorization
- Service Layer Architecture
- Swagger / OpenAPI

### Frontend

- Angular 22
- Standalone Components
- TypeScript
- HTML
- SCSS
- Angular Router
- Angular HTTP Client
- Authentication Guards
- HTTP Interceptors
- Reactive API integration

### Development Tools

- Visual Studio
- Visual Studio Code
- SQL Server Object Explorer
- SQL Server Management Studio
- Swagger UI
- Git
- GitHub
- Angular CLI
- .NET CLI

---

## Project Structure

### Backend

```text
Backend/
│
├── Controllers/
│   ├── AuthController.cs
│   ├── EmployeesController.cs
│   ├── SkillsController.cs
│   ├── ProjectsController.cs
│   ├── ProjectSkillsController.cs
│   ├── ResourcePoolController.cs
│   ├── ProjectCandidatesController.cs
│   ├── AllocationsController.cs
│   └── DashboardController.cs
│
├── Data/
│   └── AppDbContext.cs
│
├── DTOs/
│   ├── Auth/
│   ├── Employees/
│   ├── Skills/
│   ├── Projects/
│   ├── ProjectSkills/
│   ├── ResourcePool/
│   ├── ProjectCandidates/
│   ├── Allocations/
│   └── Dashboard/
│
├── Models/
│   ├── Employee.cs
│   ├── Skill.cs
│   ├── EmployeeSkill.cs
│   ├── Project.cs
│   ├── ProjectSkill.cs
│   ├── ProjectCandidate.cs
│   └── ProjectAllocation.cs
│
├── Services/
│   ├── Interfaces/
│   └── Implementations/
│
├── Migrations/
├── Properties/
├── appsettings.json
├── Program.cs
└── EmployeeProjectAllocation.csproj
```

### Frontend

```text
Frontend/
│
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── auth/
│   │   │   ├── guards/
│   │   │   └── interceptors/
│   │   │
│   │   ├── layout/
│   │   │
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   ├── employees/
│   │   │   ├── skills/
│   │   │   ├── projects/
│   │   │   ├── project-skills/
│   │   │   ├── resource-pool/
│   │   │   ├── project-candidates/
│   │   │   └── allocations/
│   │   │
│   │   ├── app.routes.ts
│   │   ├── app.config.ts
│   │   └── app.ts
│   │
│   ├── assets/
│   ├── styles.scss
│   └── index.html
│
├── proxy.conf.json
├── angular.json
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

Make sure the following are installed:

- .NET 10 SDK
- Node.js and npm compatible with Angular 22
- Angular CLI
- SQL Server LocalDB or SQL Server
- Visual Studio or Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/anirudhxmishra/employee-project-allocation.git
```

### 2. Navigate to the Project

```bash
cd employee-project-allocation
```

### 3. Configure the Database

Update the `DefaultConnection` in `Backend/appsettings.json` according to your SQL Server configuration.

Example:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=EmployeeProjectAllocationDB;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
  }
}
```

### 4. Configure Application Secrets

Configure sensitive settings using ASP.NET Core User Secrets or environment variables.

Required configuration includes:

- JWT signing key
- HR Admin email
- HR Admin password

Do not commit passwords, JWT signing keys, or other sensitive configuration values to source control.

### 5. Apply Database Migrations

Navigate to the backend:

```bash
cd Backend
```

If Entity Framework Core CLI is not installed:

```bash
dotnet tool install --global dotnet-ef
```

Restore dependencies:

```bash
dotnet restore
```

Apply migrations:

```bash
dotnet ef database update
```

### 6. Run the Backend

```bash
dotnet build
dotnet run
```

The backend runs at the configured ASP.NET Core URL.

Example:

```text
http://localhost:5104
```

### 7. Run the Frontend

Open a separate terminal:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start Angular:

```bash
ng serve
```

The frontend is available at:

```text
http://localhost:4200
```

### 8. Login

Open the frontend in your browser and sign in using the configured HR Admin credentials.

The application provides authenticated access to employee, skill, project, resource pool, candidate, allocation, and dashboard modules.

### 9. Open Swagger

Open the Swagger URL configured by the backend.

Example:

```text
http://localhost:5104/swagger
```

The actual Swagger URL may vary depending on the application configuration.

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/Auth/login` | Authenticate and generate JWT |
| GET | `/api/Auth/me` | Retrieve authenticated user information |

### Employees

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/Employees` | Get all employees |
| GET | `/api/Employees/{employeeCode}` | Get employee by code |
| POST | `/api/Employees` | Create employee |
| PUT | `/api/Employees/{employeeCode}` | Update employee |
| DELETE | `/api/Employees/{employeeCode}` | Delete employee |

### Skills

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/Skills` | Get all skills |
| POST | `/api/Skills` | Create skill |
| POST | `/api/Skills/assign/{employeeCode}` | Assign skills to employee |
| GET | `/api/Skills/employee/{employeeCode}` | Get employee skills |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/Projects` | Get all projects |
| GET | `/api/Projects/{id}` | Get project by ID |
| POST | `/api/Projects` | Create project |
| PUT | `/api/Projects/{id}` | Update project |
| DELETE | `/api/Projects/{id}` | Delete project |

### Project Skills

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/ProjectSkills/{projectId}` | Get project skills |
| POST | `/api/ProjectSkills/{projectId}` | Assign skills to project |

### Resource Pool

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/ResourcePool` | Get available employees |
| GET | `/api/ResourcePool?projectId={id}` | Get employees filtered by project requirements |

### Project Candidates

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/ProjectCandidates` | Get candidate records |
| GET | `/api/ProjectCandidates/project/{projectId}` | Get candidates for a project |
| POST | `/api/ProjectCandidates` | Create candidate record |
| PUT | `/api/ProjectCandidates/{id}` | Update candidate status |

### Allocations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/Allocations` | Get all allocations |
| GET | `/api/Allocations/{id}` | Get allocation by ID |
| POST | `/api/Allocations` | Allocate employee to project |
| GET | `/api/Allocations/employee/{employeeCode}` | Get employee allocation history |
| PUT | `/api/Allocations/release/{id}` | Release an allocation |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/Dashboard` | Get dashboard statistics |

All management endpoints are protected by HR Admin authorization.

---

## Database Design

The application uses SQL Server with Entity Framework Core.

### Core Entities

- **Employees** – Stores employee information.
- **Skills** – Stores available technical skills.
- **EmployeeSkills** – Maintains the many-to-many relationship between employees and skills.
- **Projects** – Stores project and client information.
- **ProjectSkills** – Maintains project-specific skill requirements.
- **ProjectCandidates** – Maintains employee-project candidate associations and candidate status.
- **ProjectAllocations** – Maintains employee allocation records, release details, and allocation history.
- **ASP.NET Identity Tables** – Store authentication, user, role, and authorization information.

Database constraints and indexes enforce important business rules, including unique employee codes, unique employee emails, unique skill names, unique project codes, and one active allocation per employee.

---

## Sample Database

The development database has been populated with realistic sample data for demonstration and testing.

| Entity | Sample Records |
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

The sample dataset includes employees across Greater Noida, Bangalore, Hyderabad, and Delhi, with technology skills covering .NET Core, Python, Java, Software Testing, Mainframe, Database, AI Development, Cloud, DevOps, and related technologies.

Sample records are intended for local development and demonstration.

---

## Development Status

### Completed

- [x] Employee Management
- [x] Skills Management
- [x] Project Management
- [x] Project Skills Management
- [x] Employee Project Allocation
- [x] Allocation Release and History
- [x] Resource Pool
- [x] Project-Based Resource Filtering
- [x] Project Candidates
- [x] Dashboard Statistics
- [x] Service Layer Architecture
- [x] Database Constraints and Indexes
- [x] JWT Authentication
- [x] HR Admin Role-Based Authorization
- [x] Angular Login and Authentication
- [x] Frontend Route Guards
- [x] JWT HTTP Interceptor
- [x] SQL Server Database Setup
- [x] Sample Data Population
- [x] Local Development Configuration

### Final Review / Future Improvements

- [ ] Global Exception Handling Review
- [ ] Database Relationship and Performance Review
- [ ] Backend Automated Testing
- [ ] Frontend Automated Testing
- [ ] API Validation and Error Response Review
- [ ] Pagination and Advanced Search
- [ ] Logging and Monitoring Improvements
- [ ] Production Deployment
- [ ] CI/CD Pipeline

---

## Future Enhancements

- Advanced employee and project search.
- Filtering, sorting, and pagination.
- Improved dashboard visualizations.
- Allocation utilization reporting.
- Notification workflows for allocation and release.
- Enhanced candidate lifecycle management.
- Automated testing and deployment.
- Production hosting and monitoring.
- Additional HR roles and permissions.

---

## Author

**Anirudh Mishra**

GitHub: https://github.com/anirudhxmishra

Repository: https://github.com/anirudhxmishra/employee-project-allocation

---

*This project is developed for portfolio demonstration and exploring practical enterprise application development using Angular, ASP.NET Core, and SQL Server.*
