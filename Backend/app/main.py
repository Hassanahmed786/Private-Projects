from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes.sos import router as sos_router
from .routes.mood import router as mood_router
from .routes.resources import router as resources_router
from .routes.community import router as community_router
from .routes.risk import router as risk_router
from .routes.motivation import router as motivation_router
from .routes.profile import router as profile_router
from .routes.notify import router as notify_router
from .routes.chat import router as chat_router
from .routes.auth import router as auth_router

app = FastAPI()

# Enable CORS for frontend-backend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Suicide Prevention App Backend is running."}

app.include_router(sos_router)
app.include_router(mood_router)
app.include_router(resources_router)
app.include_router(community_router)
app.include_router(risk_router)
app.include_router(motivation_router)
app.include_router(profile_router)
app.include_router(notify_router)
app.include_router(chat_router)
app.include_router(auth_router)
