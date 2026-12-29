from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from fastapi import Depends

from app.database.database import get_db
from app.models.activity import ActivityLog
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)

class Activity(BaseModel):
    activity:str
    hours:float


@app.get("/")
def root():
    return {
        "message": "Welcome to the Behavioral Research System API!"
    }

@app.post("/log")
def log_activity(data: Activity, db: Session = Depends(get_db)):

    new_activity = ActivityLog(
        activity=data.activity,
        hours=data.hours
    )

    db.add(new_activity)
    db.commit()
    db.refresh(new_activity)

    return {
        "message": f"{new_activity.activity} logged successfully!",
        "id": new_activity.id,
        "activity": new_activity.activity,
        "hours": float(new_activity.hours)
    }
@app.get("/logs")
def get_activities(db: Session = Depends(get_db)):

    activities = db.query(ActivityLog).all()

    return activities