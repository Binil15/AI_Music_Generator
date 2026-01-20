import { useState } from "react";
import MoodInput from "../components/MoodInput";
import Playlist from "../components/Playlist";
import API from "../services/api";
import Loader from "../components/Loader";

function Home() {

  const [songs, setSongs] = useState([]);
  const [activeSongId, setActiveSongId] = useState(null);
  const [loading, setLoading] = useState(false);

  // NEW STATES
  const [isRemixing, setIsRemixing] = useState(false);
  const [progress, setProgress] = useState(0);

  // -----------------------
  // Fetch Songs
  // -----------------------

  const fetchSongs = async (mood) => {

    setLoading(true);

    try {
      const res = await API.post("/api/mood", { mood });
      setSongs(res.data.recommended_songs);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // -----------------------
  // Fake Progress Generator
  // -----------------------

  const startFakeProgress = () => {
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return prev;
        }
        return prev + Math.floor(Math.random() * 4) + 2;
      });
    }, 800);

    return interval;
  };

  // -----------------------
  // Remix Status Handlers
  // -----------------------

  const handleRemixStart = () => {
    setIsRemixing(true);
    return startFakeProgress();
  };

  const handleRemixEnd = (interval) => {
    clearInterval(interval);
    setProgress(100);

    setTimeout(() => {
      setIsRemixing(false);
      setProgress(0);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4">

      <h1 className="text-3xl font-bold text-center mb-2 text-cyan-400">
        AI Music Remix & Mood Generator 🎵
      </h1>

      <p className="text-center text-gray-400 mb-6 max-w-2xl mx-auto">
        Enter your mood to generate music playlists and create creative AI-powered remixes
        without any technical music skills. Explore different remix styles and express your creativity.
      </p>

      {/* Mood Input */}
      <MoodInput onSubmit={fetchSongs} />

      {/* Playlist Loader */}
      {loading && <Loader />}

      {/* AI Remix Status Message (Minimal UI Change) */}
      {isRemixing && (
        <div className="text-center my-3 text-green-400 font-semibold">
          🤖 AI Remixing in Progress... {progress}%
        </div>
      )}

      {/* Playlist */}
      <Playlist
        songs={songs}
        activeSongId={activeSongId}
        setActiveSongId={setActiveSongId}

        // NEW PROPS
        isRemixing={isRemixing}
        onRemixStart={handleRemixStart}
        onRemixEnd={handleRemixEnd}
      />

    </div>
  );
}

export default Home;
