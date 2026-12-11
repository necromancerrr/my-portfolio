'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { pressKey } from './Keyboard';
import styles from './TypedName.module.css';

type Props = {
  name: string;
  onType?: () => void;
};

// Each glyph keeps its own width. The full name stays in the accessibility tree.
export default function TypedName({ name, onType }: Props) {
  const [pass, setPass] = useState(0);
  const running = useRef(false);

  function retype() {
    if (running.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    running.current = true;
    setPass(n => n + 1);
  }

  return (
    <span
      className={styles.name}
      onPointerEnter={event => { if (event.pointerType === 'mouse') retype(); }}
      onPointerDown={event => { if (event.pointerType !== 'mouse') retype(); }}
    >
      <span className="sr-only">{name}</span>
      <span key={pass} aria-hidden="true" className={pass ? styles.repeat : undefined}>
        {Array.from(name).map((char, i, letters) => (
          <span
            className={styles.letter}
            style={{ '--index': i } as CSSProperties}
            key={i}
            onAnimationStart={event => {
              if (event.nativeEvent.pseudoElement) return;
              running.current = true;
              const dialog = event.currentTarget.closest('dialog');
              if (dialog && !dialog.dataset.launch) {
                pressKey(dialog, char);
                onType?.();
              }
            }}
            onAnimationEnd={event => {
              if (!event.nativeEvent.pseudoElement && i === letters.length - 1) running.current = false;
            }}
          >{char}</span>
        ))}
      </span>
    </span>
  );
}
