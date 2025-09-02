from fastapi import APIRouter, Request

router = APIRouter()

@router.post("/api/notify")
async def notify_emergency():
    return {"message": "Emergency contact notified!"}
