import { useState } from "react";

function MoodInput({ onSubmit }) {

  const [mood, setMood] = useState("");

  const handleClick = () => {
    if (!mood) return;
    onSubmit(mood);
  };

  return (
    <div className="flex justify-center gap-2 mb-6">

      <input
        className="px-4 py-2 rounded bg-slate-800 text-white outline-none w-64"
        placeholder="Enter your mood..."
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      />

      <button
        onClick={handleClick}
        className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded font-semibold"
      >
        Generate
      </button>

    </div>
  );
}

export default MoodInput;
