# 🎵 AI Music Remix & Mood Generator

## 📌 Problem Statement

Traditional music remixing and creation requires professional software
and technical expertise. Many students and beginners do not have access
to such tools. This project provides an AI-powered platform that allows
users to generate creative music remixes and mood-based playlists
without advanced music production knowledge.

------------------------------------------------------------------------

## 💡 Project Overview

AI Music Remix & Mood Generator is a full-stack web application that
recommends songs based on the user's mood and generates intelligent
remixes using deep learning audio processing models.

Users can: - Enter their current mood - Receive recommended songs -
Select remix styles - Generate AI-based remixes - Toggle between
original and remix audio playback

------------------------------------------------------------------------

## 🚀 Features

-   Mood-based song recommendation
-   AI-powered remix generation
-   Multiple remix styles (Energetic, Chill, Nightcore)
-   Original vs Remix playback toggle
-   AI remix progress indicator
-   Responsive design (Desktop and Mobile)
-   Real-time audio streaming
-   User-friendly interface

------------------------------------------------------------------------

## 🧠 AI Technologies Used

### Demucs (Deep Learning Model)

Demucs is used for audio source separation. It separates songs into
vocals, drums, bass, and instrumental stems. These stems are recombined
and processed to generate remix variations.

### Audio Processing Tools

-   Torch and Torchaudio for AI audio processing
-   FFmpeg for audio conversion
-   Pydub for remix enhancement

------------------------------------------------------------------------

## 🛠 Tech Stack

### Frontend

-   React (Vite)
-   Tailwind CSS
-   Axios

### Backend

-   FastAPI (Python)
-   REST API Architecture
-   Demucs AI Model
-   Torch + Torchaudio
-   FFmpeg
-   Pydub

------------------------------------------------------------------------

## 🏗 System Architecture

User (Browser)
      |
      |
Frontend (React + Tailwind)
      |
      |
FastAPI Backend (REST API)
      |
      |
AI Processing Layer (Demucs + Audio Engine)
      |
      |
Remixed Audio Output


------------------------------------------------------------------------

## 📁 Project Directory Structure

AI_Music_Generator
│
├── backend
│   ├── app
│   │   ├── main.py          # FastAPI entry point
│   │   ├── remix_engine.py  # AI remix logic
│   │   ├── music_fetcher.py # Song fetching logic
│   │   ├── mood_ai.py       # Mood to tag mapping
│   │   └── models.py        # Request models
│   │
│   ├── static               # Generated remix files
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── components       # UI components
│   │   ├── pages            # Main pages
│   │   └── services         # API services
│   │
│   ├── public
│   └── package.json
│
├── .gitignore
└── README.md

------------------------------------------------------------------------

## ⚙ Installation & Setup

### Step 1: Clone Repository

git clone https://github.com/Binil15/AI_Music_Generator.git cd
AI_Music_Generator

------------------------------------------------------------------------

### Step 2: Backend Setup

cd backend python -m venv ai_env ai_env`\Scripts`{=tex}`\activate`{=tex}

Install dependencies:

pip install -r requirements.txt

Install AI libraries:

pip install demucs torch torchaudio soundfile pydub

Run backend server:

uvicorn app.main:app --reload

Backend runs at:

http://localhost:8000

------------------------------------------------------------------------

### Step 3: Frontend Setup

cd frontend npm install npm run dev

Frontend runs at:

http://localhost:5173

------------------------------------------------------------------------

## 🔐 Environment Variables

Create a .env file inside backend folder:

JAMENDO_CLIENT_ID=your_api_key_here

------------------------------------------------------------------------

## 🎧 How The System Works

1.  User enters mood
2.  Backend maps mood to music tags
3.  Songs are fetched using online API
4.  User selects remix style
5.  AI separates audio stems
6.  Remix processing is applied
7.  Remixed song is generated
8.  User plays original or remix version

------------------------------------------------------------------------

## 📱 Responsive Design

The frontend is optimized for: - Desktop browsers - Tablets - Mobile
devices

------------------------------------------------------------------------

## 🎯 Use Cases

-   AI learning demonstration
-   Music remix experimentation
-   Educational AI project
-   Student mini project
-   Portfolio showcase

------------------------------------------------------------------------

## 🔮 Future Enhancements

-   NLP-based mood detection
-   Cloud deployment
-   User authentication and playlists
-   GPU acceleration
-   Advanced remix controls
-   Text-to-music generation

------------------------------------------------------------------------

## 👨‍💻 Author
**Binil K Joseph**  
B.Tech – Artificial Intelligence & Data Science  
Muthoot Institute of Technology and Science
