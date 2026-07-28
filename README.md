# 🏗️ BuildOps AI

> **Enterprise Construction Intelligence Platform powered by Multi-Agent AI**

BuildOps AI is an enterprise-grade construction management platform that leverages **Agentic AI**, **Retrieval-Augmented Generation (RAG)**, and **LangGraph** to help construction companies monitor project progress, budgets, procurement, safety, and project health from a single intelligent dashboard.

Instead of replacing project managers, BuildOps AI acts as an AI-powered operations assistant that continuously analyzes project data, predicts risks, summarizes reports, and provides actionable recommendations.

---

## 🚀 Features

### 🔐 Authentication
- Secure Login & Registration
- Supabase Authentication
- Role-Based Access Control
- User Profile Management

### 📁 Project Management
- Create & Manage Projects
- Milestone Tracking
- Task Progress Monitoring
- Project Dashboard

### 💰 Budget Management
- Budget Allocation
- Expense Tracking
- Planned vs Actual Budget Analysis
- Budget Status Monitoring

### 📦 Procurement Management
- Vendor Management
- Material Requests
- Purchase Orders
- Delivery Tracking

### 🦺 Safety Management
- Safety Reports
- Incident Reports
- Safety Compliance Monitoring
- Safety Dashboard

### 📄 Document Center
Upload and manage:

- Daily Reports
- Safety Reports
- Purchase Orders
- Site Images
- Construction Documents

---

# 🤖 AI Intelligence Center

The AI Intelligence Center coordinates multiple specialized AI agents to analyze project data and generate intelligent recommendations.

## Multi-Agent Architecture

### 📅 Schedule Planning Agent

**Responsibilities**

- Analyze project timelines
- Detect delayed tasks
- Suggest task priorities
- Predict schedule delays

---

### 💰 Budget Monitoring Agent

**Responsibilities**

- Compare planned vs actual expenses
- Detect overspending
- Forecast remaining budget
- Recommend cost-saving opportunities

---

### 📦 Procurement Agent

**Responsibilities**

- Monitor purchase orders
- Track delayed deliveries
- Recommend alternative vendors (Rule-Based)
- Estimate procurement impact

---

### 🦺 Safety Inspection Agent

**Responsibilities**

- Summarize safety inspection reports
- Detect recurring safety issues
- Generate safety recommendations
- Produce safety score

---

### 🧠 Project Insight Agent (Supervisor)

The Project Insight Agent acts as the orchestration layer using **LangGraph**.

It coordinates all AI agents and provides:

- Executive Project Summary
- Overall Project Health Score
- AI Chat Assistant
- RAG-powered Question Answering
- Cross-Agent Decision Making

---

# 🏢 User Roles

Version 1 supports three enterprise roles:

| Role | Description |
|-------|-------------|
| 👑 Administrator | Full platform management |
| 📋 Project Manager | Project planning and monitoring |
| 👷 Site Engineer | Site updates and safety reporting |

---

# 📊 Enterprise Modules

- Authentication
- Project Management
- Budget Management
- Procurement Management
- Safety Management
- Document Center
- AI Intelligence Center
- AI Chat Assistant
- Audit Logs
- Activity Timeline
- Dashboard Analytics

---

# 🧠 AI Workflow

```text
                User
                  │
                  ▼
         AI Chat Assistant
                  │
                  ▼
          LangGraph Supervisor
                  │
     ┌────────────┼────────────┐
     ▼            ▼            ▼
 Schedule      Budget      Procurement
   Agent        Agent          Agent
     │            │            │
     └────────────┼────────────┘
                  │
                  ▼
          Safety Inspection
                Agent
                  │
                  ▼
       Project Insight Agent
                  │
                  ▼
      Executive Summary & RAG
```

---

# 🏗️ System Architecture

```text
React Frontend
        │
        ▼
FastAPI Backend
        │
        ▼
LangGraph Supervisor
        │
 ┌──────┼────────┬────────┬────────┐
 ▼      ▼        ▼        ▼        ▼
Schedule Budget Procurement Safety Project Insight
 Agent    Agent     Agent      Agent     Agent
        │
        ▼
Supabase PostgreSQL + pgvector
```

---

# 🛠️ Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- TanStack Query
- Recharts

---

## Backend

- FastAPI
- Python 3.13
- SQLAlchemy
- Alembic
- Pydantic

---

## Database

- Supabase PostgreSQL
- pgvector

---

## Authentication

- Supabase Auth

---

## Storage

- Supabase Storage

---

## AI Stack

- LangGraph
- LangChain
- OpenAI-Compatible LLM
- Retrieval-Augmented Generation (RAG)

---

## Monitoring

- LangSmith

---

## Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Railway |
| Database | Supabase |

---

# 📂 Project Structure

```text
BuildOps-AI/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── services/
│   └── layouts/
│
├── backend/
│   ├── app/
│   ├── api/
│   ├── models/
│   ├── services/
│   ├── agents/
│   ├── rag/
│   ├── database/
│   ├── schemas/
│   └── utils/
│
├── docs/
├── prompts/
├── uploads/
├── README.md
└── requirements.txt
```

---

# 🎯 Version 1 Scope

- ✅ User Authentication
- ✅ Role-Based Access
- ✅ Project Management
- ✅ Budget Tracking
- ✅ Procurement Tracking
- ✅ Safety Management
- ✅ Document Upload
- ✅ RAG Document Search
- ✅ Multi-Agent AI Workflow
- ✅ AI Chat Assistant
- ✅ Dashboard Analytics
- ✅ Activity Timeline
- ✅ Basic Audit Logs

---

# 🔮 Future Enhancements

- BIM Integration
- Drone Image Analysis
- IoT Sensor Integration
- Real-Time Site Monitoring
- Predictive Maintenance
- Voice-Based AI Assistant
- Mobile Application
- Advanced Vendor Recommendation System
- Construction Cost Forecasting
- Multi-Language Support

---

# 🎯 Problem Statement

Construction companies often manage multiple projects simultaneously, making it difficult to monitor schedules, budgets, procurement, and safety using traditional spreadsheets and manual reporting.

BuildOps AI centralizes these operations into a single AI-powered platform where specialized AI agents continuously analyze project data, detect risks, and provide intelligent recommendations, enabling project managers to make faster, data-driven decisions.

---

# ⭐ Key Highlights

- Enterprise Construction Intelligence Platform
- Multi-Agent AI Architecture
- LangGraph Agent Orchestration
- Retrieval-Augmented Generation (RAG)
- Secure Document Intelligence
- AI-Powered Executive Insights
- Real-Time Dashboard Analytics
- Scalable Cloud-Native Architecture

---

# 👨‍💻 Author

**Karan C J**

Electronics & Communication Engineering  
AI | Data Engineering | Full Stack Development | Agentic AI

---

## 📄 License

This project is intended for educational, research, and portfolio purposes. Choose and add an open-source license (such as MIT or Apache 2.0) if you plan to distribute it publicly.