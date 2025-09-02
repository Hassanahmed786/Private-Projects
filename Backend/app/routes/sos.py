from fastapi import APIRouter, Request

router = APIRouter()

@router.post("/api/sos")
async def send_sos(request: Request):
    data = await request.json()
    return {"message": "SOS sent!", "location": data.get("location", "Unknown")}
