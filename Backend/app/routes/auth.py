from fastapi import APIRouter

router = APIRouter()

@router.post("/api/auth/login")
async def login():
    # Mock login
    return {"token": "demo-token"}

@router.post("/api/auth/register")
async def register():
    # Mock register
    return {"message": "User registered"}
