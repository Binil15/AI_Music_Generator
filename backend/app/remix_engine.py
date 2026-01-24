import os
import uuid
import subprocess
from pydub import AudioSegment

TEMP_FOLDER = "temp_audio"
OUTPUT_FOLDER = "static/remixes"

os.makedirs(TEMP_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)


def separate_stems(song_path):

    command = [
        "python",
        "demucs",
        "-n", "htdemucs",
        song_path,
        "-o", TEMP_FOLDER
    ]

    subprocess.run(command, check=True)

    song_name = os.path.splitext(os.path.basename(song_path))[0]

    stem_folder = os.path.join(
        TEMP_FOLDER,
        "htdemucs",
        song_name
    )

    return stem_folder


def apply_remix(stem_folder, remix_type):

    vocals = AudioSegment.from_file(os.path.join(stem_folder, "vocals.wav"))
    drums = AudioSegment.from_file(os.path.join(stem_folder, "drums.wav"))
    bass = AudioSegment.from_file(os.path.join(stem_folder, "bass.wav"))
    other = AudioSegment.from_file(os.path.join(stem_folder, "other.wav"))

    if remix_type == "energetic":

        drums = drums + 6
        bass = bass + 4
        final_audio = drums.overlay(bass).overlay(other).overlay(vocals)

    elif remix_type == "chill":

        drums = drums - 6
        bass = bass - 2
        final_audio = other.overlay(vocals)

    elif remix_type == "nightcore":

        final_audio = drums.overlay(bass).overlay(other).overlay(vocals)
        final_audio = final_audio.speedup(playback_speed=1.25)

    else:

        final_audio = drums.overlay(bass).overlay(other).overlay(vocals)

    return final_audio


def remix_audio(song_path, remix_type):

    print("Running Demucs AI separation...")

    stem_folder = separate_stems(song_path)

    print("Applying remix preset:", remix_type)

    remixed_audio = apply_remix(stem_folder, remix_type)

    output_name = f"remix_{uuid.uuid4()}.mp3"
    output_path = os.path.join(OUTPUT_FOLDER, output_name)

    remixed_audio.export(output_path, format="mp3")

    print("Remix generated:", output_path)

    return output_path
