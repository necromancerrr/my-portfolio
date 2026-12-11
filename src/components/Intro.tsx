import Link from 'next/link';
import { site } from '@/lib/site';
import Reveal from './Reveal';
import Landing from './landing/Landing';
import TypedName from './landing/TypedName';
import styles from './Intro.module.css';

export default function Intro() {
    return (
        <section className={styles.intro} aria-labelledby="intro-title">
            <div className={`container ${styles.inner}`}>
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
                        <span>CS @ University of Washington ’27</span>
                        <span className={styles.sep} aria-hidden="true">/</span>
                        <span>{site.location}</span>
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
                    </div>
                </Reveal>
            </div>

            <Landing />
        </section>
    );
}
