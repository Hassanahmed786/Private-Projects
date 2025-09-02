# Suicide Prevention App Backend (FastAPI)

A free, privacy-focused backend for the suicide prevention app. Features:
- User authentication (JWT, open-source)
- SOS/emergency routing
- Mood logs and history
- AI chatbot integration (Azure OpenAI/Gemini, free tier)
- Resource management
- Community/forum
- Notifications (email/push, free tier)
- Risk assessment

## Tech Stack
- Python 3.10+
- FastAPI
- Azure Functions or App Service (free tier)
- Cosmos DB (free tier)

## Getting Started
1. Install dependencies: `pip install -r requirements.txt`
2. Run the app: `uvicorn app.main:app --reload`

## Folder Structure
- `app/` - main FastAPI app
- `models/` - Pydantic models
- `routes/` - API endpoints
- `services/` - business logic, integrations
- `tests/` - unit tests

## Environment Variables
See `.env.example` for required keys and secrets.

## License
MIT (free for all users)
