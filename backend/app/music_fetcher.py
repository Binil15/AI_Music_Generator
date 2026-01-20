from urllib import response
import requests
import os

JAMENDO_CLIENT_ID = os.getenv("JAMENDO_CLIENT_ID")
print("Loaded JAMENDO KEY:", JAMENDO_CLIENT_ID)

def fetch_songs(tags):

    tag_string = tags[0]

    url = "https://api.jamendo.com/v3.0/tracks/"

    params = {
        "client_id": JAMENDO_CLIENT_ID,
        "format": "json",
        "limit": 5,
        "tags": tag_string,
        "audioformat": "mp32",
        "include": "musicinfo"
    }

    response = requests.get(url, params=params)

    print("Jamendo URL:", response.url)
    print("Jamendo RAW JSON:", response.json())

    data = response.json()


    songs = []
    if "results" not in data:
        return songs
    for track in data["results"]:
        songs.append({
            "name": track["name"],
            "artist": track["artist_name"],
            "audio_url": track["audio"],
            "image": track["image"]
        })

    return songs
    print("STATUS:", response.status_code)
    print("RAW RESPONSE:", response.text)
