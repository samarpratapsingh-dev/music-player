import React from "react";

const Upload = ({ onUpload }) => {
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const audioFiles = files.filter(file => file.type === "audio/mpeg");

    const uploadedSongs = audioFiles.map(file => ({
      id: Date.now() + Math.random(), // unique ID
      name: file.name.replace(".mp3", ""),
      artist: "Unknown Artist",
      album: "Local Upload",
      url: URL.createObjectURL(file)
    }));

    // Trigger parent state update
    onUpload(uploadedSongs);
  };

  return (
    <div className="upload-section">
      <input
        type="file"
        accept="audio/mp3"
        multiple
        onChange={handleFileChange}
      />
    </div>
  );
};

export default Upload;
