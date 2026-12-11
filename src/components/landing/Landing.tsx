'use client';

import { Jersey_10 } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';
import ThemeToggle from '../ThemeToggle';
import CodingCat from './CodingCat';
import TypedName from './TypedName';
import Keyboard from './Keyboard';
import Scene from './Scene';
import useSound from './useSound';
import usePrompt, { pages, type Destination } from './usePrompt';
import Postcard from './Postcard';
import styles from './Landing.module.css';

const pixel = Jersey_10({ subsets: ['latin'], weight: '400', display: 'swap' });

function openComputer(el: HTMLDialogElement) {
  document.documentElement.setAttribute('data-intro', '');
  el.showModal();
  el.querySelector('h2')?.focus({ preventScroll: true });
}

function closeComputer(el: HTMLDialogElement) {
  el.getAnimations().forEach(animation => animation.cancel());
  delete el.dataset.launch;
  el.close();
  document.documentElement.removeAttribute('data-intro');
}

export default function Landing() {
  const dialog = useRef<HTMLDialogElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const firstVisit = useRef<boolean | null>(null);
  const [replayCount, setReplayCount] = useState(0);
  const sound = useSound();
  const router = useRouter();
  const prompt = usePrompt(enter, finish, sound.click);

  useLayoutEffect(() => {
    const el = dialog.current!;
    const root = document.documentElement;
    // Set before first paint in layout.tsx. Native modality handles focus and inertness.
    firstVisit.current ??= root.hasAttribute('data-intro');
    if (firstVisit.current && !location.hash) openComputer(el);
    else root.removeAttribute('data-intro');

    const followLink = () => {
      if (el.open && location.hash) closeComputer(el);
    };
    window.addEventListener('hashchange', followLink);
    return () => {
      window.removeEventListener('hashchange', followLink);
      closeComputer(el);
    };
  }, []);

  function replay() {
    prompt.clear();
    setReplayCount(count => count + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
    openComputer(dialog.current!);
  }

  function finish(to: Destination = 'home') {
    const el = dialog.current;
    if (!el?.open) return;
    firstVisit.current = false;
    closeComputer(el);
    try {
      sessionStorage.setItem('portfolio-entered', '1');
    } catch { /* Storage may be blocked. */ }
    if (to === 'resume') {
      router.push('/resume');
    } else if (to === 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('intro-title')?.focus({ preventScroll: true });
    } else {
      const section = document.getElementById(to);
      window.history.pushState(null, '', '#' + to);
      section?.scrollIntoView({ behavior: 'instant' });
      section?.focus({ preventScroll: true });
    }
  }

  function enter(to: Destination) {
    const el = dialog.current!;
    if (el.dataset.launch || !el.open) return;
    prompt.input.current?.blur();
    sound.chime();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !el.animate) {
      finish(to);
      return;
    }

    // Position the destination before the screen opens so there is no second jump.
    if (to !== 'home' && to !== 'resume') {
      document.getElementById(to)?.scrollIntoView({ behavior: 'instant' });
    }

    // Aim the camera through the actual glass, including in portrait and landscape.
    const glass = screen.current!.getBoundingClientRect();
    const center = glass.top + glass.height / 2;
    const zoom = 1.14 * Math.max(el.clientWidth / glass.width, el.clientHeight / glass.height);
    el.style.setProperty('--center', `${center}px`);
    el.style.setProperty('--offset', `${el.clientHeight / 2 - center}px`);
    el.style.setProperty('--zoom', String(zoom));
    el.dataset.launch = 'true';

    // Punch a widening hole through the CRT, revealing the live page behind it.
    const aperture = (x: number, y: number) =>
      `polygon(evenodd, 0 0,100% 0,100% 100%,0 100%,0 0,
        ${x}% ${y}%,${100-x}% ${y}%,${100-x}% ${100-y}%,${x}% ${100-y}%,${x}% ${y}%)`;
    const wipe = el.animate([
      { clipPath: aperture(50, 50), offset: 0.53 },
      { clipPath: aperture(4, 49.7), offset: 0.64, easing: 'cubic-bezier(.65,0,.2,1)' },
      { clipPath: aperture(-1, -1) },
    ], { duration: 1120, fill: 'both' });
    wipe.onfinish = () => finish(to);
  }

  return (
    <>
      <dialog
        ref={dialog}
        className={styles.landing}
        aria-labelledby="landing-title"
        aria-describedby="landing-role"
        onCancel={(event) => {
          event.preventDefault();
          if (event.currentTarget.dataset.launch) finish();
          else prompt.escape();
        }}
        onKeyDown={prompt.hardware}
      >
        <div className={styles.world}>
          <Scene />
          <div className={styles.machine}>
            <div className={styles.monitor}>
              <div className={styles.light} aria-hidden="true" />
              <div className={styles.screen} ref={screen}>
                <div className={styles.display}>
                  <div className={styles.identity} data-menu={prompt.menu ? '' : undefined}>
                    <div className={styles.mascot} aria-hidden="true">
                      <span className={styles.code}><i /><i /><i /></span>
                      <CodingCat />
                      <span className={styles.code}><i /><i /><i /></span>
                    </div>
                    <h2 tabIndex={-1} id="landing-title" className={pixel.className}>
                      <TypedName name={site.name} onType={sound.click} />
                    </h2>
                    <p id="landing-role" className="mono">Software Engineer</p>
                  </div>
                  {prompt.menu && (
                    <div className={styles.choices}>
                      <strong className="mono" role="status">{prompt.menu}</strong>
                      <div>
                        {pages.map(page => (
                          <button key={page} type="button" onClick={() => enter(page)}>{page}</button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className={styles.console}>
                    <label className={styles.prompt}>
                      <span aria-hidden="true">&gt;</span>
                      <input
                        ref={prompt.input}
                        type="text"
                        maxLength={64}
                        aria-label="Portfolio command"
                        placeholder="Type help"
                        onInput={prompt.update}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        enterKeyHint="go"
                      />
                    </label>
                    <button type="button" className={styles.explore} onClick={() => prompt.submit()} aria-keyshortcuts="Enter">
                      {prompt.filled ? 'Run' : 'Explore'}
                      <svg viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
                        <path d="M7 0h3v2h2v2h2v2h2v2h-2v2h-2v2h-2v2H7v-2h2v-2h2V9H0V5h11V4H9V2H7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <Keyboard key={replayCount} onKey={prompt.virtual} />
          </div>
        </div>
        <div className={styles.corners}>
          <div className={`mono ${styles.location}`}>
            <svg viewBox="0 0 16 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M4 0h8v2h2v2h2v7h-2v3h-2v2h-2v2H9v2H7v-2H6v-2H4v-2H2v-3H0V4h2V2h2zM6 5h4v1h1v4h-1v1H6v-1H5V6h1z" />
            </svg>
            {site.location}
          </div>
          <button
            type="button"
            aria-label="Sound effects"
            aria-pressed={sound.enabled}
            onClick={sound.toggle}
            className={styles.control}
            title={sound.enabled ? 'Mute sound' : 'Enable sound'}
          >
            <svg viewBox="0 0 22 20" fill="currentColor" aria-hidden="true">
              <path d="M0 7h4V5h2V3h2V1h3v18H8v-2H6v-2H4v-2H0z" />
              {sound.enabled
                ? <path d="M13 5h2v2h2v6h-2v2h-2v-3h2V8h-2zM17 1h2v3h2v2h1v8h-1v2h-2v3h-2v-3h1v-3h2V7h-2V4h-1z" />
                : <path d="M13 6h3v2h2V6h3v3h-2v2h2v3h-3v-2h-2v2h-3v-3h2V9h-2z" />}
            </svg>
          </button>
          <ThemeToggle className={styles.control} />
        </div>
      </dialog>

      <Postcard onReplay={replay} />
    </>
  );
}
