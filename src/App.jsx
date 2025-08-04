import React, { useState, useRef } from "react";
import Upload from "./components/Upload";
import Playlist from "./components/Playlist";
import SongInfo from "./components/SongInfo";
import Controls from "./components/Controls";
import AudioPlayer from "./components/AudioPlayer";

import useLocalStorage from "./hooks/useLocalStorage";
import formatTime from "./utils/formatTime";

import "./styles/App.css";
import "./styles/components.css";

const App = () => {
  const [playlist, setPlaylist] = useLocalStorage("playlist", []);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const audioRef = useRef(null);

  const handleUpload = (songs) => {
    const updatedList = [...playlist, ...songs];
    setPlaylist(updatedList);
    if (!currentSong && songs.length > 0) {
      setCurrentSong(songs[0]);
    }
  };

  const handleSelectSong = (song) => {
    setCurrentSong(song);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleDeleteSong = (id) => {
    const filtered = playlist.filter((song) => song.id !== id);
    setPlaylist(filtered);
    if (currentSong?.id === id) {
      setCurrentSong(filtered[0] || null);
      setIsPlaying(false);
      setCurrentTime(0);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleTimeUpdate = (e) => {
    setCurrentTime(e.target.currentTime);
  };

  const handleLoadedMetadata = (e) => {
    setDuration(e.target.duration);
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  return (
    <div className="App">
      <h1>MUSIC PLAYER 🎧</h1>

      <Upload onUpload={handleUpload} />
      <Playlist
        playlist={playlist}
        onSelect={handleSelectSong}
        onDelete={handleDeleteSong}
        currentSong={currentSong}
      />

      <SongInfo currentSong={currentSong} />

      <Controls
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        onVolumeChange={handleVolumeChange}
      />

      <AudioPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        volume={volume}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        ref={audioRef}
      />
    </div>
  );
};

export default App;
