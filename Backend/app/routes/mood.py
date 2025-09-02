from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse

router = APIRouter()

@router.get("/api/mood-logs")
async def get_mood_logs():
    return [
        {"mood": "happy", "note": "Had a good day", "date": "2025-09-03"},
        {"mood": "sad", "note": "Feeling down", "date": "2025-09-02"}
    ]

@router.post("/api/mood-logs")
async def add_mood_log(request: Request):
    data = await request.json()
    return JSONResponse(content=data)
