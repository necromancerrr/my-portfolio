'use client';

import { useEffect, useRef } from 'react';
import styles from './Landing.module.css';

const rows = [
  ['Esc', ...'1234567890-=', 'Backspace'],
  ['Tab', ...'QWERTYUIOP[]', '\\'],
  ['Caps', ..."ASDFGHJKL;'", 'Enter'],
  ['Shift', ...'ZXCVBNM,./', 'Shift', '↑'],
  ['Ctrl', 'Fn', 'Alt', 'Space', 'Alt', 'Ctrl', '←', '↓', '→'],
];

const labels: Record<string, string> = {
  Backspace: '←', Space: '', Enter: '↵', Shift: '⇧', Caps: '⇪', Tab: '⇥',
};

const keys: Record<string, string> = {
  Escape: 'Esc', ' ': 'Space', ArrowLeft: '←', ArrowDown: '↓', ArrowRight: '→', ArrowUp: '↑',
  CapsLock: 'Caps', Control: 'Ctrl',
};

type Props = {
  onEnter: () => void;
  onPress: () => void;
  onSkip: () => void;
};

// The keycaps are an illustration. Enter duplicates the main Explore action.
export default function Keyboard({ onEnter, onPress, onSkip }: Props) {
  const board = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = board.current!;
    const dialog = el.closest('dialog')!;
    const press = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const label = keys[event.key] ?? (event.key.length === 1 ? event.key.toUpperCase() : event.key);
      const key = el.querySelector<HTMLElement>(`[data-key="${CSS.escape(label)}"]`);
      if (!key) return;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        key.animate(
          [{ transform: 'translateY(25%)' }, { transform: 'translateY(0)' }],
          { duration: 170, easing: 'steps(3)' },
        );
      }
      if (label !== 'Enter') onPress();
    };

    dialog.addEventListener('keydown', press);
    return () => dialog.removeEventListener('keydown', press);
  }, [onPress]);

  return (
    <div ref={board} className={styles.keyboard} aria-hidden="true">
      {rows.map((row, i) => (
        <div className={styles.row} key={i}>
          {row.map((key, j) => (
            <span
              key={j}
              className={styles.key}
              data-key={key}
              onPointerDown={key === 'Enter' ? undefined : onPress}
              onClick={key === 'Enter' ? onEnter : key === 'Esc' ? onSkip : undefined}
            >
              {labels[key] ?? key}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
