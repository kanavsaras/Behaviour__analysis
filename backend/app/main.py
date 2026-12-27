from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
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
def log_activity(data: Activity):
    return{
        "message": f"{data.activity} logged successfully!",
        "activity": data.activity,
        "hours": data.hours
    }