import React from "react";

const Playlist = ({ playlist, onSelect, onDelete, currentSong }) => {
  return (
    <div className="playlist">
      <h3>Your Playlist</h3>
      {playlist.length === 0 ? (
        <p>No songs added yet.</p>
      ) : (
        <ul>
          {playlist.map((song) => (
            <li
              key={song.id}
              className={currentSong?.id === song.id ? "active" : ""}
            >
              <span onClick={() => onSelect(song)}>🎵 {song.name}</span>
              <button className="delete-button" onClick={() => onDelete(song.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Playlist;
