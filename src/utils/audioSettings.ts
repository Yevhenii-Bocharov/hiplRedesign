import { useState, useEffect } from "react";

const MUTE_KEY = "hipl-sound-muted";

export const getIsMuted = (): boolean => {
  return localStorage.getItem(MUTE_KEY) === "true";
};

export const setIsMuted = (muted: boolean) => {
  localStorage.setItem(MUTE_KEY, String(muted));
  // Dispatch custom event so all mounted components update instantly
  window.dispatchEvent(new Event("hipl-sound-change"));
};

export const useAudioSettings = () => {
  const [isMuted, setMuted] = useState<boolean>(getIsMuted);

  useEffect(() => {
    const handleStorageChange = () => {
      setMuted(getIsMuted());
    };

    window.addEventListener("hipl-sound-change", handleStorageChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("hipl-sound-change", handleStorageChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return { isMuted, toggleSound: () => setIsMuted(!isMuted) };
};
