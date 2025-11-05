from fastapi import FastAPI, Response, Request, Depends, HTTPException, status, Cookie
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import uuid
from datetime import timedelta, datetime

app = FastAPI()

sessions = {}

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # your Next.js app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SESSION_EXPIRY = timedelta(seconds=30)

@app.post("/login")
def login(response: Response):
    user_id = "123"
    session_id = str(uuid.uuid4())

    sessions[session_id] = {"user_id": user_id}

    response.set_cookie(
        key="session_id",
        value=session_id,
        httponly=True,
        secure=False,
        samesite="lax",
        expires=timedelta(seconds=10),
        max_age=10
    )
    return {"message": "Login successful"}

@app.get('/me')
def get_me(session_id: Optional[str] = Cookie(None)):
    if not session_id or session_id not in sessions:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)
    return {"user": sessions[session_id]["user_id"]}

@app.post("/logout")
def logout(response: Response, session_id: Optional[str] = Cookie(None)):
    if session_id in sessions:
        del sessions[session_id]
    response.delete_cookie("session_id")
    return {"message": "Logged out successfully"}