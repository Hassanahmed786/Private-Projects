from fastapi import APIRouter

router = APIRouter()

@router.get("/api/profile")
async def get_profile():
    # Mock profile data
    return {
        "mood_history": [
            {"date": "2025-09-03", "mood": "happy"},
            {"date": "2025-09-02", "mood": "sad"}
        ],
        "progress": "You’ve checked in 2 days in a row—keep going!",
        "personalized": "Based on your mood, here are some resources and tips just for you."
    }
