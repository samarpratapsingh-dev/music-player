/**
 * Converts time in seconds to mm:ss format
 * @param {number} timeInSeconds
 * @returns {string} formatted time
 */
const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds)) return "00:00";

  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return `${formattedMinutes}:${formattedSeconds}`;
};

export default formatTime;
