from fastapi import APIRouter, Request

router = APIRouter()

@router.post("/api/assessment")
async def submit_assessment(request: Request):
    data = await request.json()
    score = 0
    if data.get("q1") == "yes": score += 1
    if data.get("q2") == "yes": score += 1
    if data.get("q3") == "no": score += 1
    if score == 0:
        result = "Low: Your responses show you’re managing well. Keep using the app for support."
    elif score == 1:
        result = "Moderate: You may be at risk. Consider reaching out to a counselor or trusted contact."
    else:
        result = "High: Immediate support is recommended. Please use the SOS button or contact a helpline."
    return {"result": result}
