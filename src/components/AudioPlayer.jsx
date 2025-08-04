import React, { useRef, useEffect } from "react";

const AudioPlayer = ({ currentSong, isPlaying, onEnded, onTimeUpdate, onLoadedMetadata, volume }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentSong]);

  return (
    <audio
      ref={audioRef}
      src={currentSong?.url}
      onEnded={onEnded}
      onTimeUpdate={onTimeUpdate}
      onLoadedMetadata={onLoadedMetadata}
    />
  );
};

export default AudioPlayer;
