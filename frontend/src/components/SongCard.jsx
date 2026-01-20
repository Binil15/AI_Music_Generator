import { useState } from "react";
import API from "../services/api";

function SongCard({
  song,
  index,
  activeSongId,
  setActiveSongId,

  // NEW PROPS FROM HOME
  isRemixing,
  onRemixStart,
  onRemixEnd
}) {

  const [originalUrl] = useState(song.audio_url);
  const [audioUrl, setAudioUrl] = useState(song.audio_url);
  const [remixType, setRemixType] = useState("default");
  const [isRemix, setIsRemix] = useState(false);

  const isActive = activeSongId === index;

  const handlePlay = () => {
    setActiveSongId(isActive ? null : index);
  };

  // ---------------------
  // Remix Handler
  // ---------------------

  const remixSong = async () => {

    const progressInterval = onRemixStart(); // START AI LOADER

    try {

      const res = await API.post("/api/remix", {
        song_url: originalUrl,
        remix_type: remixType
      });

      setAudioUrl(res.data.remix_url);
      setIsRemix(true);
      setActiveSongId(index);

    } catch (err) {
      console.error(err);
      alert("Remix failed");
    }

    onRemixEnd(progressInterval); // STOP AI LOADER
  };

  const toggleAudio = () => {
    if (isRemix) {
      setAudioUrl(originalUrl);
      setIsRemix(false);
    } else {
      setIsRemix(true);
    }
  };

  return (
    <div
      className={`bg-slate-800 rounded-xl p-4 transition-all duration-300 ${
        isActive ? "scale-[1.02]" : ""
      }`}
    >

      <div className="flex gap-3">

        <img
          src={song.image}
          alt="cover"
          className="w-20 h-20 rounded"
        />

        <div className="flex-1">

          <p className="font-semibold">{song.name}</p>
          <p className="text-sm text-gray-400">{song.artist}</p>

          <div className="mt-2 flex flex-wrap gap-2">

            <button
              onClick={handlePlay}
              className="bg-green-500 px-3 py-1 rounded text-sm"
            >
              {isActive ? "Close" : "Play"}
            </button>

            {/* Remix Button */}

            <button
              onClick={remixSong}
              disabled={isRemixing}
              className={`bg-purple-500 px-3 py-1 rounded text-sm ${
                isRemixing ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isRemixing ? "Remixing..." : "Remix"}
            </button>

            {isRemix && (
              <button
                onClick={toggleAudio}
                className="bg-blue-500 px-3 py-1 rounded text-sm"
              >
                Play Original
              </button>
            )}

          </div>

          {/* Remix Type Selector */}

          <select
            value={remixType}
            onChange={(e) => setRemixType(e.target.value)}
            className="mt-2 bg-slate-700 text-white px-2 py-1 rounded text-sm"
          >
            <option value="default">Default Remix</option>
            <option value="energetic">Energetic Remix</option>
            <option value="chill">Chill Remix</option>
            <option value="nightcore">Nightcore Remix</option>
          </select>

        </div>

      </div>

      {isActive && (
        <div className="mt-4">
          <audio
            controls
            autoPlay
            className="w-full"
            src={audioUrl}
          />
        </div>
      )}

    </div>
  );
}

export default SongCard;
