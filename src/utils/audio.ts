/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  // Try to resume if suspended (standard browser safety rule)
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a simple pitch/note with optional oscillator type and envelope.
 */
function playTone(freq: number, type: OscillatorType, duration: number, delay = 0, volumeMultiplier = 1) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);

  // Soft envelope to avoid heavy pops
  gainNode.gain.setValueAtTime(0.001, t);
  gainNode.gain.linearRampToValueAtTime(0.15 * volumeMultiplier, t + 0.03);
  gainNode.gain.exponentialRampToValueAtTime(0.001, t + duration);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + duration);
}

export const playClick = () => {
  // Simple crisp pluck tone
  playTone(600, "triangle", 0.08, 0, 0.8);
};

export const playSuccess = () => {
  // Rising happy major arpeggio
  const notes = [392.00, 523.25, 659.25, 783.99]; // G4, C5, E5, G5
  notes.forEach((freq, i) => {
    playTone(freq, "sine", 0.2, i * 0.08, 1.0);
  });
};

export const playFail = () => {
  // Descending disappointed buzz
  playTone(220, "sawtooth", 0.15, 0, 0.4);
  playTone(180, "sawtooth", 0.25, 0.1, 0.4);
};

export const playBadgeUnlock = () => {
  // Grand, magical celebration cadence
  const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
  notes.forEach((freq, i) => {
    playTone(freq, "sine", 0.4, i * 0.1, 1.2);
  });
};

export const playAnimalChirp = () => {
  // Whimsical high slide
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(440, t);
  osc.frequency.exponentialRampToValueAtTime(880, t + 0.25);

  gainNode.gain.setValueAtTime(0.001, t);
  gainNode.gain.linearRampToValueAtTime(0.1, t + 0.04);
  gainNode.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + 0.25);
};

export const getMutedState = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("narration_is_muted") === "true";
};

export const setMutedState = (muted: boolean) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("narration_is_muted", String(muted));
  if (muted && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
};

export const getPausedState = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("narration_is_paused") === "true";
};

export const setPausedState = (paused: boolean) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("narration_is_paused", String(paused));
  if ("speechSynthesis" in window) {
    if (paused) {
      window.speechSynthesis.pause();
    } else {
      window.speechSynthesis.resume();
    }
  }
};

// Text to speech narration helper for young kids who are still learning to read
export const speakText = (text: string) => {
  if (getMutedState()) return;

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    // Cancel any running speech
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    // Find a friendly voice if available
    const voices = window.speechSynthesis.getVoices();
    const friendlyVoice = voices.find(v => v.lang.startsWith("en") && v.name.includes("Google") || v.name.includes("Natural"));
    if (friendlyVoice) utterance.voice = friendlyVoice;
    utterance.rate = 0.95; // slightly slower for young kids
    utterance.pitch = 1.1; // friendly child tone
    window.speechSynthesis.speak(utterance);

    // If global state is paused, pause immediately
    if (getPausedState()) {
      window.speechSynthesis.pause();
    }
  }
};

export const stopSpeech = () => {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
};
