import clickSound from "../../click_sound.mp3"; // Adjust relative path if needed

// Preload the base audio element
const audioBuffer = new Audio(clickSound);

export function playClickSound() {
  // Clone the audio node so rapid, repeated clicks overlap cleanly
  // without getting cut off mid-playback
  const sound = audioBuffer.cloneNode() as HTMLAudioElement;
  sound.volume = 0.05;

  sound.play().catch(() => {
    // Gracefully ignore if blocked by browser autoplay policies
  });
}
