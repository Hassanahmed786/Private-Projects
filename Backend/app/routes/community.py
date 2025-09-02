from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse

router = APIRouter()

@router.get("/api/community/posts")
async def get_posts():
    return [
        {"user": "anon1", "text": "You are not alone."},
        {"user": "anon2", "text": "Stay strong!"}
    ]

@router.post("/api/community/posts")
async def add_post(request: Request):
    data = await request.json()
    return JSONResponse(content=data)
