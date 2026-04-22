# from fastapi import FastAPI

# app = FastAPI()

# @app.get("/")
# def home():
#     return {"message": "FastAPI started !"}

#--------------------FAST API---------------------------#

# from fastapi import FastAPI
# from database import engine
# import models
# from routers import department

# models.Base.metadata.create_all(bind=engine)

# app = FastAPI(title="College ERP System")

# # Include routers
# app.include_router(department.router)

# @app.get("/")
# def home():
#     return {"message": "College ERP API is running!"}

#~~~~~~~~~~~~~~~~~~~~~~~~~~~~API for all routers~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#

from fastapi import FastAPI
from database import engine
import models



from routers import (
    department,
    academic_year,
    section,
    program,
    class_,
    division,
    batch,
    faculty,
    course,
    semester,
    classroom,
    lab,
    academic_calendar,
    timetable,
    faculty_timetable,
    classroom_occupancy,
    student_batch,
    logs,
    fees,
)

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="College ERP System — Timetable & Academic Planning")

from fastapi.middleware.cors import CORSMiddleware

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register all routers ──────────────────────────────────────
app.include_router(department.router)
app.include_router(academic_year.router)
app.include_router(section.router)
app.include_router(program.router)
app.include_router(class_.router)
app.include_router(division.router)
app.include_router(batch.router)
app.include_router(faculty.router)
app.include_router(course.router)
app.include_router(semester.router)
app.include_router(classroom.router)
app.include_router(lab.router)
app.include_router(academic_calendar.router)
app.include_router(timetable.router)
app.include_router(faculty_timetable.router)
app.include_router(classroom_occupancy.router)
app.include_router(student_batch.router)
app.include_router(logs.router)
app.include_router(fees.router) 


@app.get("/")
def home():
    return {"message": "College ERP API is running!"}

# --- Mock Endpoints from older version for React Frontend ---

@app.get("/api/dashboard/stats")
def get_dashboard_stats():
    return {
        "totalCourses": 135,
        "activeProfessors": 52,
        "enrolledStudents": 3450,
        "classesToday": 32,
        "scheduleOverview": [
            { "time": "09:00 AM", "course": "Data Structures", "prof": "Rekha Joshi", "room": "Lab 4" },
            { "time": "11:00 AM", "course": "Database Systems", "prof": "Priyanka Khutwad", "room": "Room 302" },
            { "time": "01:00 PM", "course": "Web Development", "prof": "Swati Mam", "room": "Lab 2" },
            { "time": "02:00 PM", "course": "Computer Networks", "prof": "Prashant Sir", "room": "Room 105" },
            { "time": "04:00 PM", "course": "Artificial Intelligence", "prof": "Swapnil Sir", "room": "Room 204" }
        ],
        "recentActivity": [
             {"type": "primary", "text": "New Course Added: Quantum Computing", "time": "1 hour ago"},
             {"type": "success", "text": "Schedule Update: Physics 101 moved to Room 402", "time": "3 hours ago"},
             {"type": "secondary", "text": "Professor Assigned: Swapnil Sir to CS300", "time": "5 hours ago"}
        ]
    }

@app.get("/api/timetable")
def get_timetable():
    return [
        {"i": 1, "j": 2, "title": "Database Systems", "meta": "Priyanka Khutwad • Room 302", "color": "bg-primary-light"},
        {"i": 4, "j": 0, "title": "Computer Networks", "meta": "Prashant Sir • Room 105", "color": "bg-secondary-light"},
        {"i": 0, "j": 4, "title": "Data Structures", "meta": "Rekha Joshi • Lab 4", "color": "bg-success-light"},
        {"i": 2, "j": 1, "title": "Operating Systems", "meta": "Swati Mam • Room 201", "color": "bg-danger-light"},
        {"i": 3, "j": 3, "title": "Software Engineering", "meta": "Swapnil Sir • Lab 1", "color": "bg-primary-light"},
        {"i": 1, "j": 0, "title": "Python", "meta": "Swapnil Sir • Lab 3", "color": "bg-warning-light"},
        {"i": 2, "j": 2, "title": "Data Analytics", "meta": "Rekha Joshi • Room 102", "color": "bg-success-light"},
        {"i": 5, "j": 1, "title": "Cloud Computing", "meta": "Prashant Sir • Room 305", "color": "bg-secondary-light"},
        {"i": 6, "j": 4, "title": "Cybersecurity", "meta": "Priyanka Khutwad • Lab 5", "color": "bg-danger-light"},
        {"i": 0, "j": 3, "title": "Web Development", "meta": "Swati Mam • Lab 2", "color": "bg-primary-light"}
    ]

@app.get("/api/courses")
def get_courses():
    return [
        { "id": "CS101", "name": "Introduction to Programming", "credits": 4, "prof": "Rekha Joshi", "type": "Core", "students": 120 },
        { "id": "CS201", "name": "Data Structures & Algorithms", "credits": 4, "prof": "Prashant Sir", "type": "Core", "students": 85 },
        { "id": "CS305", "name": "Machine Learning Basics", "credits": 3, "prof": "Priyanka Khutwad", "type": "Elective", "students": 60 },
        { "id": "PHY101", "name": "Python", "credits": 3, "prof": "Swapnil Sir", "type": "Core", "students": 150 },
        { "id": "MTH202", "name": "Discrete Mathematics", "credits": 3, "prof": "Swati Mam", "type": "Core", "students": 90 },
        { "id": "ART105", "name": "Data Analytics", "credits": 2, "prof": "Rekha Joshi", "type": "Elective", "students": 45 },
        { "id": "CS401", "name": "Cloud Computing", "credits": 4, "prof": "Prashant Sir", "type": "Core", "students": 110 },
        { "id": "CS405", "name": "Cybersecurity", "credits": 3, "prof": "Priyanka Khutwad", "type": "Elective", "students": 75 },
        { "id": "CS205", "name": "Web Development", "credits": 3, "prof": "Swati Mam", "type": "Elective", "students": 130 },
        { "id": "CS410", "name": "Artificial Intelligence", "credits": 4, "prof": "Swapnil Sir", "type": "Core", "students": 95 }
    ]
