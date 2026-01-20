def analyze_mood(mood_text: str):

    mood = mood_text.lower()

    mood_map = {
        "happy": ["pop", "dance", "happy"],
        "sad": ["acoustic", "piano", "slow"],
        "angry": ["rock", "metal"],
        "romantic": ["love", "romance"],
        "chill": ["chillout", "lofi"],
        "energetic": ["edm", "party"]
    }

    for key in mood_map:
        if key in mood:
            return mood_map[key]

    return ["pop"]   
