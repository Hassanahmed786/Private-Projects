from fastapi import APIRouter

router = APIRouter()

@router.get("/api/motivation")
async def get_motivation():
    return {
        "quote": "You are stronger than you think. Every day is a new beginning.",
        "affirmation": "I am worthy of love and support."
    }
