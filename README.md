<h1 align="center">Employee Project Allocation Portal</h1>

<p align="center">
  <strong>Match the right people to the right projects, based on skills and availability.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white" alt="Angular 22">
  <img src="https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet&logoColor=white" alt=".NET 10">
  <img src="https://img.shields.io/badge/SQL_Server-CC2927?logo=microsoftsqlserver&logoColor=white" alt="SQL Server">
  <img src="https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white" alt="JWT">
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-how-it-works">How It Works</a> •
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-business-rules">Rules</a> •
  <a href="#-api">API</a>
</p>

---

## 💡 What is it?

A full-stack HR tool for administrators to manage employees, skills, and projects, find skill-matched candidates, and allocate people to active work, while keeping a full allocation history.

## 🔄 How It Works

```mermaid
flowchart LR
    A[Define project<br/>& required skills] --> B[Resource Pool<br/>skill-matched, available only]
    B --> C[Track candidates<br/>Applied → Shortlisted → Interview]
    C --> D[Allocate<br/>one active project per employee]
    D --> E[Release<br/>history retained]
    E -.available again.-> B
```

## ✨ Features

<table>
  <tr>
    <td width="33%"><b>📊 Dashboard</b><br>Availability, project activity, allocation stats</td>
    <td width="33%"><b>👥 Employees & Skills</b><br>Records, contacts, training, skill catalog</td>
    <td width="33%"><b>📁 Projects</b><br>Client, tech, timeline, capacity, status</td>
  </tr>
  <tr>
    <td><b>🔍 Resource Pool</b><br>Find available staff matching <i>all</i> project skills</td>
    <td><b>🧑‍💼 Candidates</b><br>Applied, Shortlisted, Interview, Rejected</td>
    <td><b>🔐 Secure Access</b><br>JWT login, guarded routes, HR Admin role</td>
  </tr>
</table>

## 🚀 Quick Start

**Requires:** .NET 10 SDK · Node.js + Angular CLI · SQL Server / LocalDB · Git

```bash
git clone https://github.com/anirudhxmishra/employee-project-allocation.git
cd employee-project-allocation
```

<details open>
<summary><b>1️⃣ Backend</b> &nbsp;→ <code>http://localhost:5104</code></summary>

<br>

Set `DefaultConnection` in `Backend/appsettings.json` (LocalDB example):

```json
"DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=EmployeeProjectAllocationDB;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
```

Set the JWT signing key and HR Admin credentials via **User Secrets** or environment variables. Never commit them.

```bash
cd Backend
dotnet restore
dotnet ef database update
dotnet run
```

</details>

<details open>
<summary><b>2️⃣ Frontend</b> &nbsp;→ <code>http://localhost:4200</code></summary>

<br>

```bash
cd Frontend
npm install
ng serve
```

Sign in with the HR Admin account you configured.

</details>

> 💡 In Development mode, Swagger is available at `http://localhost:5104/swagger`.

## 🏗 Architecture

```mermaid
flowchart TB
    subgraph FE[Angular SPA]
        F1[Feature modules & layout]
        F2[Auth service · Guards · Interceptor]
    end
    subgraph BE[ASP.NET Core Web API]
        B1[Controllers → Services → EF Core]
        B2[Identity · JWT · Role authorization]
    end
    DB[(SQL Server)]
    FE -- REST --> BE --> DB
```

<details>
<summary><b>📂 Project structure</b></summary>

```text
employee-project-allocation/
├── Backend/    Controllers · Data · DTOs · Models · Services · Migrations · Program.cs
└── Frontend/   src/app/{core, layout, features}
```

</details>

<details>
<summary><b>🧰 Tech stack</b></summary>

| Layer | Technologies |
|---|---|
| Frontend | Angular 22, TypeScript, standalone components, SCSS, Router, route guards, HTTP interceptors |
| Backend | ASP.NET Core Web API (.NET 10), C#, EF Core, service layer, Identity, JWT |
| Data & Tools | SQL Server / LocalDB, EF migrations, Swagger / OpenAPI, Git |

</details>

## 📏 Business Rules

<details>
<summary><b>Allocation</b></summary>

- One **active allocation** per employee at a time
- New allocations only on **active projects**
- Released employees can be allocated again; history is kept
- Employees and projects with allocation history cannot be deleted

</details>

<details>
<summary><b>Resource matching</b></summary>

- Resource Pool excludes actively allocated employees
- Project filtering requires employees to match **all** project skills
- Projects with no skills configured return all available employees

</details>

<details>
<summary><b>Data integrity & security</b></summary>

- Unique: employee codes, employee emails, skill names, project codes
- No duplicate employee-skill or project-skill links
- All management APIs require authenticated **HR Admin** access

</details>

## 🔌 API

`Auth` · `Employees` · `Skills` · `Projects` · `ProjectSkills` · `ResourcePool` · `ProjectCandidates` · `Allocations` · `Dashboard`

Run the backend in Development mode and open **Swagger** for full request/response schemas.

## 🗃 Sample Data

<details>
<summary><b>View seeded development data</b></summary>

| Entity | Records |
|---|---:|
| Employees | 100 |
| Skills | 28 |
| Projects | 20 |
| Employee Skills | 242 |
| Project Skills | 57 |
| Project Candidates | 799 |
| Allocations (75 active · 25 released) | 100 |

For local development and demos only.

</details>

---

<p align="center">
  Built by <a href="https://github.com/anirudhxmishra"><b>Anirudh Mishra</b></a><br>
  <sub>A portfolio project demonstrating enterprise-style workforce management with Angular, ASP.NET Core, and SQL Server.</sub>
</p>
