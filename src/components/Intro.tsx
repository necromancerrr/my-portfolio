import Link from 'next/link';
import { site } from '@/lib/site';
import Icon from './Icon';
import Reveal from './Reveal';
import Landing from './landing/Landing';
import TypedName from './landing/TypedName';
import styles from './Intro.module.css';

export default function Intro() {
    return (
        <section className={styles.intro} aria-labelledby="intro-title">
            <div className={`container ${styles.hero}`}>
                <div className={styles.inner}>
                    <Reveal onMount delay={0.05}>
                        <span className="nb-sticker">Prev. SWE Intern @ Google</span>
                    </Reveal>

                    <Reveal onMount delay={0.15}>
                        <h1 id="intro-title" tabIndex={-1} className={styles.title}>
                            Hey, I’m <TypedName name={site.name.split(' ')[0]} /> <span className={styles.wave} aria-hidden="true">👋</span>
                            <br />
                            I like <span className={styles.boxed}>building</span> things people actually use.
                        </h1>
                    </Reveal>

                    <Reveal onMount delay={0.28}>
                        <p className={`mono ${styles.meta}`}>
                            <svg viewBox="0 0 24 18" fill="currentColor" aria-hidden="true">
                                <path d="M10 0h4v2h4v2h4v1h2v3h-2v2h-4v2h-4v1h-4v-1H6v-2H2V8H0V5h2V4h4V2h4zM4 12h2v2h4v1h4v-1h4v-2h2v4h-4v2H8v-2H4zM22 10h2v6h-2z" />
                            </svg>
                            CS @ University of Washington ’27
                        </p>
                    </Reveal>

                    <Reveal onMount delay={0.38}>
                        <div className={styles.ctas}>
                            <a href="#work" className="nb-btn nb-btn--sky">
                                See my work
                                <svg aria-hidden="true" className={styles.arrow} viewBox="0 0 14 16" fill="currentColor">
                                    <path d="M5 0h4v11h1V9h2V7h2v3h-2v2h-2v2H8v2H6v-2H4v-2H2v-2H0V7h2v2h2v2h1Z" />
                                </svg>
                            </a>
                            <Link href="/resume" className="nb-btn">
                                Resume <span aria-hidden="true">↗</span>
                            </Link>
                            <a href={site.github} className="nb-btn nb-btn--icon" aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer">
                                <Icon name="github" size={22} />
                            </a>
                            <a href={site.linkedin} className="nb-btn nb-btn--icon" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                                <Icon name="linkedin" size={21} />
                            </a>
                        </div>
                    </Reveal>
                </div>
                <Landing />
            </div>
        </section>
    );
}
