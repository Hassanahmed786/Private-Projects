
# Suicide Prevention & Support App

A React-based cross-platform app providing immediate support, mental health resources, early warning detection, and personalized coping strategies for users at risk.

## Features
- **Emergency Support:** One-tap SOS button, location-based help routing
- **AI-powered Chatbot:** Detects distress, provides support, sentiment analysis
- **Mood & Mental Health Tracking:** Journaling, insights, graphical trends
- **Resource Library:** Articles, meditation, videos, podcasts
- **Risk Prediction & Alerts:** ML-based risk detection, emergency notifications
- **Community Support:** Anonymous forums, peer groups, AI moderation

## Tech Stack
- Frontend: React (Vite)
- Backend: Azure (App Service, Functions)
- Database: Azure SQL / Cosmos DB
- AI/ML: Azure OpenAI, Gemini, Cognitive Services
- Notifications: Azure Notification Hub
- Security: End-to-end encryption, GDPR/HIPAA compliant

## Getting Started
1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Open [http://localhost:5173](http://localhost:5173)

## Folder Structure
- `src/components`: UI components (SOSButton, MoodTracker, Chatbot, etc.)
- `src/screens`: App screens (future expansion)
- `src/services`: API and backend service logic
- `src/models`: Data models
- `src/resources`: Resource library content
- `src/community`: Community forum components

## Note
This is a demo scaffold. Integrate Azure services, AI/ML, and security features for production use.
