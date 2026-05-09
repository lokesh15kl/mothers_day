import { useEffect, useRef, useState } from 'react';

const NOTE_FREQUENCIES = {
  C2: 65.41,
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
};

const SERENADE = [
  { melody: 'E4', chord: ['C3', 'E3', 'G3'] },
  { melody: 'G4', chord: ['C3', 'E3', 'G3'] },
  { melody: 'A4', chord: ['A2', 'C3', 'E3'] },
  { melody: 'G4', chord: ['A2', 'C3', 'E3'] },
  { melody: 'E4', chord: ['F2', 'A2', 'C3'] },
  { melody: 'D4', chord: ['F2', 'A2', 'C3'] },
  { melody: 'C4', chord: ['G2', 'B2', 'D3'] },
  { melody: 'D4', chord: ['G2', 'B2', 'D3'] },
  { melody: 'E4', chord: ['C3', 'E3', 'G3'] },
  { melody: 'G4', chord: ['C3', 'E3', 'G3'] },
  { melody: 'A4', chord: ['A2', 'C3', 'E3'] },
  { melody: 'B4', chord: ['A2', 'C3', 'E3'] },
  { melody: 'A4', chord: ['F2', 'A2', 'C3'] },
  { melody: 'G4', chord: ['F2', 'A2', 'C3'] },
  { melody: 'E4', chord: ['C3', 'E3', 'G3'] },
  { melody: 'C4', chord: ['C3', 'E3', 'G3'] },
];

const STEP_SECONDS = 0.5;
const LOOP_SECONDS = SERENADE.length * STEP_SECONDS;

function createTone(context, destination, frequency, startTime, duration, volume, type) {
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  const filter = context.createBiquadFilter();

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1400, startTime);

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gainNode.gain.setValueAtTime(0.0001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(volume, startTime + 0.05);
  gainNode.gain.exponentialRampToValueAtTime(volume * 0.6, startTime + duration * 0.75);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

export function useBackgroundMusic() {
  const audioContextRef = useRef(null);
  const audioElementRef = useRef(null);
  const usingFileRef = useRef(false);
  const loopTimerRef = useRef(null);
  const stopFlagRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      stopFlagRef.current = true;
      if (loopTimerRef.current) {
        window.clearTimeout(loopTimerRef.current);
      }
      audioContextRef.current?.close?.();
      if (audioElementRef.current) {
        try {
          audioElementRef.current.pause();
          audioElementRef.current.src = '';
        } catch {}
        audioElementRef.current = null;
      }
    };
  }, []);

  const scheduleLoop = (context) => {
    if (stopFlagRef.current) {
      return;
    }

    const masterGain = context.createGain();
    masterGain.gain.value = 0.45;
    masterGain.connect(context.destination);

    const startTime = context.currentTime + 0.05;
    SERENADE.forEach((step, index) => {
      const stepStart = startTime + index * STEP_SECONDS;
      const melodyFrequency = NOTE_FREQUENCIES[step.melody];
      const chordDur = STEP_SECONDS * 0.95;

      step.chord.forEach((note, chordIndex) => {
        createTone(
          context,
          masterGain,
          NOTE_FREQUENCIES[note],
          stepStart,
          chordDur,
          chordIndex === 0 ? 0.07 : 0.04,
          'triangle'
        );
      });

      createTone(context, masterGain, melodyFrequency, stepStart, STEP_SECONDS * 0.9, 0.12, 'sine');
    });

    loopTimerRef.current = window.setTimeout(() => scheduleLoop(context), LOOP_SECONDS * 1000);
  };

  const toggleMusic = async () => {
    try {
      if (isPlaying) {
        // stop file playback if used
        if (usingFileRef.current && audioElementRef.current) {
          audioElementRef.current.pause();
          audioElementRef.current.currentTime = 0;
          audioElementRef.current = null;
          usingFileRef.current = false;
        }

        // stop synth fallback
        stopFlagRef.current = true;
        if (loopTimerRef.current) {
          window.clearTimeout(loopTimerRef.current);
          loopTimerRef.current = null;
        }
        await audioContextRef.current?.close?.();
        audioContextRef.current = null;
        setIsPlaying(false);
        return;
      }

      // Try audio file in public/ first
      try {
        const audio = new Audio('/chandaniya.mp3');
        audio.loop = true;
        audio.volume = 0.6;
        audio.playsInline = true;
        audio.crossOrigin = 'anonymous';
        // attempt to play; this may reject due to autoplay policy
        await audio.play();
        audioElementRef.current = audio;
        usingFileRef.current = true;
        setIsPlaying(true);
        return;
      } catch (fileErr) {
        // failed to play file (likely autoplay); fall back to synth
      }

      stopFlagRef.current = false;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return;
      }

      const context = new AudioContextClass();
      audioContextRef.current = context;
      if (context.state === 'suspended') {
        await context.resume();
      }

      scheduleLoop(context);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return {
    isPlaying,
    toggleMusic,
  };
}
