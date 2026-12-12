import Link from 'next/link';
import { site } from '@/lib/site';
import Icon from './Icon';
import Reveal from './Reveal';
import Landing from './landing/Landing';
import TypedName from './landing/TypedName';
import styles from './Intro.module.css';

function Wave() {
    return (
        <svg className={styles.wave} viewBox="0 0 36 34" aria-hidden="true" shapeRendering="crispEdges">
            <path fill="var(--teal)" d="M0 9h2v4H0zm2-4h2v4H2zm2-2h4v2H4zm29 19h2v4h-2zm-2 4h2v3h-2zm-4 3h4v2h-4z" />
            <g transform="rotate(-25 18 18)">
                <path fill="#072d45" d="M6 22V10h1V8h4V5h1V4h4V2h1V1h4v1h1v3h4v1h1v12h2v-2h4v1h1v6h-2v3h-2v3h-3v2H12v-2H9v-3H7v-4z" />
                <path fill="#ffbf22" d="M8 21V10h2v8h3V6h2v11h3V3h2v14h3V7h2v15h2v-2h2v-2h3v4h-2v3h-2v2h-2v2H13v-2h-2v-2H9v-4z" />
                <path fill="#fff1a6" d="M8 10h2v3H8zm5-4h2v3h-2zm5-3h2v3h-2zm5 4h2v3h-2z" />
                <path fill="#f38a14" d="M10 18h3v2h-3zm5-1h3v2h-3zm5 0h3v2h-3zm-2 4h7v2h-4v3h-2v-3h-1zm-5 6h13v2H13z" />
            </g>
        </svg>
    );
}

export default function Intro() {
    return (
        <section className={styles.intro} aria-labelledby="intro-title">
            <div className={`container ${styles.hero}`}>
                <div className={styles.inner}>
                    <Reveal onMount delay={0.05}>
                        <p className={`mono ${styles.greeting}`}><Wave /> Hey, I’m</p>
                        <h1 id="intro-title" tabIndex={-1} className={styles.title}>
                            <TypedName name={site.name} />
                        </h1>
                    </Reveal>

                    <Reveal onMount delay={0.16}>
                        <p className={styles.statement}>
                            I build <span>software</span> people actually use.
                        </p>
                    </Reveal>

                    <Reveal onMount delay={0.25}>
                        <ul className={styles.meta}>
                            <li>
                                <svg viewBox="0 0 24 18" fill="currentColor" aria-hidden="true">
                                    <path d="M10 0h4v2h4v2h4v1h2v3h-2v2h-4v2h-4v1h-4v-1H6v-2H2V8H0V5h2V4h4V2h4zM4 12h2v2h4v1h4v-1h4v-2h2v4h-4v2H8v-2H4zM22 10h2v6h-2z" />
                                </svg>
                                UW Computer Science ’27
                            </li>
                            <li>
                                <svg viewBox="0 0 22 18" fill="currentColor" aria-hidden="true">
                                    <path fillRule="evenodd" d="M6 0h10v4h4v2h2v5h-9V9H9v2H0V6h2V4h4zm2 2v2h6V2zM0 12h9v2h4v-2h9v4h-2v2H2v-2H0z"/>
                                </svg>
                                Former SWE intern at Google
                            </li>
                        </ul>
                    </Reveal>

                    <Reveal onMount delay={0.34}>
                        <div className={styles.ctas}>
                            <a href="#work" className="nb-btn nb-btn--sun">
                                See my work
                                <svg aria-hidden="true" className={styles.arrow} viewBox="0 0 14 16" fill="currentColor">
                                    <path d="M5 0h4v11h1V9h2V7h2v3h-2v2h-2v2H8v2H6v-2H4v-2H2v-2H0V7h2v2h2v2h1Z" />
                                </svg>
                            </a>
                            <Link href="/resume" className="nb-btn">
                                Resume
                                <svg aria-hidden="true" className={styles.arrow} viewBox="0 0 16 16" fill="currentColor">
                                    <path d="M3 1h12v12h-3V6h-2v2H8v2H6v2H4v2H1v-3h2V9h2V7h2V5h2V4H3z"/>
                                </svg>
                            </Link>
                            <div className={styles.socials}>
                                <a href={site.github} aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer">
                                    <Icon name="github" size={23} />
                                </a>
                                <a href={site.linkedin} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                                    <Icon name="linkedin" size={22} />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
                <Landing />
            </div>
        </section>
    );
}
