from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/mood-logs")
def get_mood_logs():
    # Return mock data for now
    return [
        {"mood": "happy", "note": "Had a good day", "date": "2025-09-03"},
        {"mood": "sad", "note": "Feeling down", "date": "2025-09-02"}
    ]

@app.post("/api/mood-logs")
async def add_mood_log(log: Request):
    data = await log.json()
    return JSONResponse(content=data)

@app.post("/api/sentiment")
async def analyze_sentiment(payload: Request):
    data = await payload.json()
    text = data.get("text", "")
    risk = "high" if "help" in text else "low"
    return {"risk": risk}

@app.get("/api/resources")
def get_resources():
    return [
        {"title": "Coping with Anxiety", "type": "Article", "link": "#"},
        {"title": "Guided Meditation", "type": "Video", "link": "#"},
        {"title": "Understanding Depression", "type": "Podcast", "link": "#"}
    ]

@app.post("/api/sos")
async def send_sos(payload: Request):
    data = await payload.json()
    return {"message": "SOS sent!", "location": data.get("location", "Unknown")}

@app.post("/api/notify")
def notify_emergency():
    return {"message": "Emergency contact notified!"}

@app.get("/api/community/posts")
def get_posts():
    return [
        {"user": "anon1", "text": "You are not alone."},
        {"user": "anon2", "text": "Stay strong!"}
    ]

@app.post("/api/community/posts")
async def add_post(payload: Request):
    data = await payload.json()
    return JSONResponse(content=data)

@app.post("/api/assessment")
async def submit_assessment(payload: Request):
    data = await payload.json()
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
