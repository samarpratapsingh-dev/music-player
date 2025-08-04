import React from "react";
import placeholderImg from "../assets/placeholder.jpg";

const SongInfo = ({ currentSong }) => {
  if (!currentSong) {
    return (
      <div className="song-info">
        <p>No song selected</p>
      </div>
    );
  }

  return (
    <div className="song-info">
      <img
        src={currentSong.cover || placeholderImg}
        alt="Album Cover"
        className="album-art"
      />
      <div className="song-details">
        <h3>{currentSong.name}</h3>
        <p>{currentSong.artist || "Unknown Artist"}</p>
        <p>{currentSong.album || "Unknown Album"}</p>
      </div>
    </div>
  );
};

export default SongInfo;
