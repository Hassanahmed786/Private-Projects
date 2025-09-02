from fastapi import APIRouter

router = APIRouter()

@router.get("/api/resources")
async def get_resources():
    return [
        {"title": "Coping with Anxiety", "type": "Article", "link": "#"},
        {"title": "Guided Meditation", "type": "Video", "link": "#"},
        {"title": "Understanding Depression", "type": "Podcast", "link": "#"}
    ]
