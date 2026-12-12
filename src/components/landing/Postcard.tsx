'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import CodingCat from './CodingCat';
import Scene from './Scene';
import styles from './Landing.module.css';

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit',
});

function SeattleTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    let timer: number;
    function tick() {
      setTime(clock.format(new Date()));
      timer = window.setTimeout(tick, 60000 - Date.now() % 60000);
    }
    tick();
    return () => clearTimeout(timer);
  }, []);

  return <span>{time}</span>;
}

export default function Postcard({ onReplay }: { onReplay: () => void }) {
  return (
    <div className={styles.postcard}>
      <div className={styles.photo}>
        <div className={styles.view} aria-hidden="true">
          <Scene />
          <CodingCat />
        </div>
        <div className={`mono ${styles.caption}`}>
          <svg viewBox="0 0 16 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M4 0h8v2h2v2h2v7h-2v3h-2v2h-2v2H9v2H7v-2H6v-2H4v-2H2v-3H0V4h2V2h2zM6 5h4v1h1v4h-1v1H6v-1H5V6h1z" />
          </svg>
          {site.location}
          <SeattleTime />
        </div>
      </div>
      <button type="button" className={`mono ${styles.replay}`} onClick={onReplay}>
        <svg aria-hidden="true" viewBox="0 0 18 18" fill="currentColor">
          <path d="M7 1h6v2h2v2h2v8h-2v2h-2v2H5v-2H3v-2H1v-2h3v1h2v2h6v-2h2V6h-2V4H7v2h2v3H1V1h3v3h1V3h2z" />
        </svg>
        Replay intro
      </button>
    </div>
  );
}
