import { useCallback, useEffect, useRef, useState } from 'react';

// Only create the synthesizer after an explicit tap on the sound control.
export default function useSound() {
  const audio = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => () => { audio.current?.close(); }, []);

  const play = useCallback((notes: number[], length: number) => {
    const context = audio.current;
    if (!context || context.state === 'closed') return;
    if (context.state === 'suspended') void context.resume();
    notes.forEach((hz, i) => {
      const start = context.currentTime + i * length * 0.75;
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.type = 'square';
      tone.frequency.value = hz;
      gain.gain.setValueAtTime(0.025, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
      tone.connect(gain).connect(context.destination);
      tone.start(start);
      tone.stop(start + length);
    });
  }, []);

  function toggle() {
    if (!enabled) {
      if (!window.AudioContext) return;
      audio.current ??= new AudioContext();
      play([523, 784], 0.1);
    }
    setEnabled(!enabled);
  }

  const click = useCallback(() => { if (enabled) play([250], 0.045); }, [enabled, play]);
  const chime = () => { if (enabled) play([392, 523, 659, 784, 1047], 0.13); };
  return { enabled, toggle, click, chime };
}
