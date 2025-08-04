import React from "react";
import { FaVolumeDown, FaVolumeUp } from "react-icons/fa";

const VolumeControl = ({ volume, onVolumeChange }) => {
  return (
    <div className="volume-slider">
      <FaVolumeDown />
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={onVolumeChange}
      />
      <FaVolumeUp />
    </div>
  );
};

export default VolumeControl;
