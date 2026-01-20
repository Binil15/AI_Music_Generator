from pydantic import BaseModel

class MoodRequest(BaseModel):
    mood: str

class RemixRequest(BaseModel):
    song_url: str
    remix_type: str   
