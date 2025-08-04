import { useState, useEffect } from "react";

/**
 * useLocalStorage - Custom React hook for syncing state with localStorage
 *
 * @param {string} key - The key used to store/retrieve data from localStorage
 * @param {*} initialValue - Default value if no localStorage item exists
 * @returns [value, setValue] - The stored state and setter function
 */
const useLocalStorage = (key, initialValue) => {
  // Get from localStorage or fallback to initialValue
  const getSavedValue = () => {
    const saved = localStorage.getItem(key);
    if (saved !== null) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error("Error parsing localStorage value:", err);
      }
    }
    return initialValue;
  };

  const [value, setValue] = useState(getSavedValue);

  // Update localStorage when value changes
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};

export default useLocalStorage;
