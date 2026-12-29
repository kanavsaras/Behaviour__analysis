# Behaviour Analysis

A behavioural research system that helps discover which interventions genuinely improve behaviour through evidence instead of assumptions.

## Project Vision

The Behavioural Research System (BRS) is designed to investigate the gap between intention and actual behaviour.

Rather than functioning as a conventional habit tracker, it aims to collect behavioural data, measure patterns and evaluate interventions through structured experimentation.

## Current Status

- Week 1: ✅ Complete — Product definition and requirements.
- Week 2: ✅ Complete — Initial full-stack setup and database integration.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite

### Backend
- Python
- FastAPI
- Uvicorn

### Database
- PostgreSQL
- SQLAlchemy ORM
- Psycopg

### Development Tools
- Git and GitHub
- VS Code

## Architecture

The application follows a frontend-backend-database architecture.

```text
React + TypeScript
       |
       | HTTP Requests (JSON)
       |
    FastAPI
       |
    SQLAlchemy
       |
   PostgreSQL
```

- **Frontend:** Handles user interaction and displays information.
- **Backend:** Handles API requests and application logic.
- **SQLAlchemy:** Provides an ORM interface for database operations.
- **PostgreSQL:** Stores behavioural activity records persistently.

## Current Features

### 1. Backend API
- FastAPI application configured.
- GET endpoint for checking backend availability.
- POST endpoint for submitting activities.
- GET endpoint for retrieving saved activities.

### 2. Database Integration
- PostgreSQL database configured.
- SQLAlchemy engine and session management implemented.
- ActivityLog model mapped to the `activity_logs` table.
- Activity records persist in PostgreSQL.

### 3. Frontend Integration
- React frontend connected to FastAPI.
- Activity submission through a form.
- Activity history retrieved from the backend.
- Activity history automatically refreshes after submission.

## Project Structure

```text
Behaviour analysis/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   │   └── database.py
│   │   ├── models/
│   │   │   └── activity.py
│   │   └── main.py
│   │
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   └── src/
│       └── App.tsx
│
├── docs/
│
├── .gitignore
└── README.md
```

## Running Locally

### Prerequisites
- Python
- Node.js and npm
- PostgreSQL

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies if necessary:

```bash
pip install -r requirements.txt
```

Configure the `backend/.env` file:

```env
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=brs
```

Start FastAPI:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Development Roadmap

- [x] Week 1 — Product definition and requirements.
- [x] Week 2 — Full-stack foundation and database integration.
- [ ] Week 3 — To be defined.

## Long-Term Direction

The planned system will progressively introduce:

- Structured daily behavioural observations.
- Measurement of behavioural patterns and trends.
- Experiment tracking.
- Fixed-cycle analysis and reflection.
- Evidence-based intervention evaluation.