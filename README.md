# 🏫 Campus Wave

Full-stack college management system built with **React**, **Django REST Framework**, and **PostgreSQL**.

---

## Tech Stack

| Layer     | Tech                                              |
|-----------|---------------------------------------------------|
| Frontend  | React 18, React Router v6, Axios                  |
| Backend   | Django 4.2, Django REST Framework, SimpleJWT      |
| Database  | PostgreSQL 15 (optimised indexes, select_related) |
| Auth      | JWT (access + refresh with auto-rotation)         |
| DevOps    | Docker + Docker Compose                           |

---

## Features

- 🔐 **JWT Auth** — role-based (Admin / Faculty / Student)
- 🎓 **Student Management** — profiles, roll numbers, branch, semester
- 📚 **Course & Enrollment** — department-wise, faculty-assigned
- ✅ **Attendance** — session-based with P/A/L status + summary API
- 📝 **Results** — auto-grade computation (O/A+/A/B+/B/C/F)
- 📢 **Notices** — pinnable, categorised, role-targeted
- 📊 **Dashboard** — overview stats per role

---

## Quick Start (Docker)

```bash
docker-compose up --build
```

- Frontend → http://localhost:3000  
- Backend API → http://localhost:8000/api  
- Django Admin → http://localhost:8000/admin

---

## Local Development

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set up PostgreSQL and create DB: campus_wave
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## API Endpoints

| Method | Endpoint                          | Description              |
|--------|-----------------------------------|--------------------------|
| POST   | /api/token/                       | Login (get JWT)          |
| POST   | /api/token/refresh/               | Refresh token            |
| GET    | /api/users/me/                    | Current user             |
| GET    | /api/users/students/              | List students            |
| GET    | /api/courses/                     | List courses             |
| POST   | /api/attendance/sessions/         | Create session           |
| GET    | /api/attendance/sessions/summary/ | Attendance % per student |
| GET    | /api/results/topper/              | Course topper            |
| GET    | /api/notices/                     | List notices             |

---

## Database Optimisations

- `select_related` on all FK-heavy querysets (zero N+1)
- Composite indexes on `(course, date)`, `(student, course)`, `(role, username)`
- `unique_together` constraints on enrollment and attendance records
- Paginated list endpoints (20 per page default)

---

## Project Structure

```
campus_wave/
├── backend/
│   ├── apps/
│   │   ├── users/         # Custom user model + profiles
│   │   ├── courses/       # Courses, departments, enrollments
│   │   ├── attendance/    # Sessions + records
│   │   ├── notices/       # Bulletin board
│   │   └── results/       # Marks + auto-grading
│   ├── campus_wave/       # Django settings & urls
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios client + all API calls
│   │   ├── context/       # Auth context (JWT + refresh)
│   │   ├── components/    # DashboardLayout
│   │   └── pages/         # Login, Admin, Faculty, Student views
│   └── package.json
└── docker-compose.yml
```
