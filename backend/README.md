# 🏗️ BuildOps AI Backend Foundation

Production-ready FastAPI backend for **BuildOps AI Enterprise Construction Intelligence Platform**.

Designed following Clean Architecture, Repository Pattern, and Service Layer Pattern to prepare the codebase for future AI/RAG/LangGraph integrations without architectural rewrites.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: FastAPI (Python 3.13)
- **Database**: Supabase PostgreSQL (SQLAlchemy 2.0 Async + Alembic Migrations)
- **Validation & Serialization**: Pydantic v2
- **Auth**: JWT Tokens with Bcrypt password hashing & Role-Based Access Control (RBAC: `Admin`, `Project Manager`, `Site Engineer`)
- **Storage**: Supabase Storage Service Abstraction

---

## 📂 Project Structure

```
backend/
├── app/
│   ├── api/                    # Routers, Middleware & Dependencies
│   ├── core/                   # Config, Security, Exception Handlers & Logging
│   ├── database/               # Async Engine & Session Manager
│   ├── models/                 # SQLAlchemy 2.0 ORM Models
│   ├── schemas/                # Pydantic v2 Request/Response Schemas
│   ├── services/               # Business Logic Layer
│   ├── repositories/           # Database Access Layer
│   └── utils/                  # Helper Utilities
├── main.py                     # App Entrypoint
├── alembic.ini                 # DB Migration Configuration
└── requirements.txt            # Dependencies
```

---

## 🚀 Getting Started

### 1. Setup Virtual Environment

```bash
cd backend
python -m venv venv

# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1

# On Linux/macOS:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

### 4. Run Development Server

```bash
uvicorn main:app --reload --port 8000
```

Access Interactive Swagger Documentation at: `http://localhost:8000/docs`
