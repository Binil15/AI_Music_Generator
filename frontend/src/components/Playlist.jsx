import SongCard from "./SongCard";

function Playlist({
  songs,
  activeSongId,
  setActiveSongId,

  // NEW PROPS
  isRemixing,
  onRemixStart,
  onRemixEnd
}) {

  return (
    <div className="grid md:grid-cols-2 gap-4">

      {songs.map((song, index) => (
        <SongCard
          key={index}
          song={song}
          index={index}
          activeSongId={activeSongId}
          setActiveSongId={setActiveSongId}

          // PASS DOWN TO SONG CARD
          isRemixing={isRemixing}
          onRemixStart={onRemixStart}
          onRemixEnd={onRemixEnd}
        />
      ))}

    </div>
  );
}

export default Playlist;
