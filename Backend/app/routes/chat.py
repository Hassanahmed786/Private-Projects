from fastapi import APIRouter, Request

router = APIRouter()

@router.post("/api/sentiment")
async def analyze_sentiment(request: Request):
    data = await request.json()
    text = data.get("text", "")
    risk = "high" if "help" in text else "low"
    return {"risk": risk}
