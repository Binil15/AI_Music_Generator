from dotenv import load_dotenv
import os

load_dotenv()
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.models import MoodRequest, RemixRequest
from app.mood_ai import analyze_mood
from app.music_fetcher import fetch_songs
from app.remix_engine import remix_audio
import requests
import uuid


app = FastAPI(title="AI Music Remixer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
def home():
    return {"status": "AI Music Remix Backend Running"}


@app.post("/api/mood")
def mood_recommend(request: MoodRequest):

    tags = analyze_mood(request.mood)

    songs = fetch_songs(tags)

    return {
        "mood": request.mood,
        "recommended_songs": songs
    }


@app.post("/api/remix")
async def remix_song(request: RemixRequest):

    headers = {"Range": "bytes=0-5000000"}
    response = requests.get(request.song_url, headers=headers, timeout=15)

    file_name = f"song_{uuid.uuid4()}.mp3"

    with open(file_name, "wb") as f:
        f.write(response.content)

    remix_path = remix_audio(file_name, request.remix_type)


    os.remove(file_name)

    clean_path = remix_path.replace("\\", "/")
    remix_url = f"http://localhost:8000/{clean_path}"

    return {
        "message": "Remix Generated Successfully",
        "remix_url": remix_url
    }
