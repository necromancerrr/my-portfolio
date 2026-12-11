'use client';

import { useState } from 'react';
import styles from './Landing.module.css';

const rows = [
  ['Esc', ...'1234567890-=', 'Backspace'],
  ['Tab', ...'QWERTYUIOP[]', '\\'],
  ['Caps', ..."ASDFGHJKL;'", 'Enter'],
  ['Shift', ...'ZXCVBNM,./', 'Shift', '↑'],
  ['Help', 'Home', 'End', 'Space', 'Del', 'Clear', '←', '↓', '→'],
];

const labels: Record<string, string> = {
  Backspace: '⌫', Space: '', Enter: '↵', Shift: '⇧', Caps: '⇪', Tab: '⇥',
};

const keys: Record<string, string> = {
  Escape: 'Esc', ' ': 'Space', ArrowLeft: '←', ArrowDown: '↓', ArrowRight: '→', ArrowUp: '↑',
  CapsLock: 'Caps', Delete: 'Del',
};

const symbols = '1234567890-=[]\\;\',./';
const shifted = '!@#$%^&*()_+{}|:"<>?';

// Both real keystrokes and the typing animation use the same keycaps.
export function pressKey(dialog: HTMLDialogElement, value: string) {
  const plain = shifted.includes(value) ? symbols[shifted.indexOf(value)] : value;
  const label = keys[plain] ?? (plain.length === 1 ? plain.toUpperCase() : plain);
  const key = dialog.querySelector<HTMLElement>(`[data-key="${CSS.escape(label)}"]`);
  if (!key) return false;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    key.animate(
      [
        { background: 'var(--sun)', boxShadow: 'inset 0 .4cqw #b87416' },
        {},
      ],
      { duration: 185, easing: 'steps(3)' },
    );
  }
  return true;
}

export default function Keyboard({ onKey }: { onKey: (key: string) => void }) {
  const [shift, setShift] = useState(false);
  const [caps, setCaps] = useState(false);

  function press(key: string) {
    if (key === 'Shift') setShift(!shift);
    else if (key === 'Caps') setCaps(!caps);
    else {
      if (/^[A-Z]$/.test(key) && shift === caps) key = key.toLowerCase();
      if (shift && symbols.includes(key)) key = shifted[symbols.indexOf(key)];
      setShift(false);
    }
    onKey(key);
  }

  return (
    <div className={styles.keyboard} role="group" aria-label="On-screen keyboard">
      {rows.map((row, i) => (
        <div className={styles.row} key={i}>
          {row.map((key, j) => (
            <button
              key={j}
              className={styles.key}
              data-key={key}
              type="button"
              tabIndex={-1}
              aria-label={key}
              aria-pressed={key === 'Shift' ? shift : key === 'Caps' ? caps : undefined}
              onMouseDown={event => event.preventDefault()}
              onClick={() => press(key)}
            >
              {shift && symbols.includes(key) ? shifted[symbols.indexOf(key)] : labels[key] ?? key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
