import React from "react";
import { FaPlay, FaPause, FaVolumeUp } from "react-icons/fa";

const Controls = ({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange
}) => {
  // Format time (mm:ss)
  const formatTime = (time) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="controls">
      <div className="buttons">
        <button onClick={onPlayPause}>
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
      </div>

      <div className="seek-bar">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={onSeek}
        />
        <span>{formatTime(duration)}</span>
      </div>

      <div className="volume-control">
        <FaVolumeUp />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={onVolumeChange}
        />
      </div>
    </div>
  );
};

export default Controls;
