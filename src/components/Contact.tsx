import Link from 'next/link';
import { site } from '@/lib/site';
import CopyEmail from './CopyEmail';
import Icon from './Icon';
import Reveal from './Reveal';
import styles from './Contact.module.css';

function AirMail() {
    return (
        <svg className={styles.airmail} aria-hidden="true" viewBox="0 0 280 148" fill="none">
            <path d="M2 135C89 133 129 49 84 56C42 62 64 128 171 61"
                stroke="#164e6d" strokeWidth="2.5" strokeDasharray="6 7" />
            <g className={styles.letter}>
                <path fill="#023047" d="M160 25H256V30H261V90H256V95H160V90H155V30H160Z"/>
                <path fill="#fffae6" d="M160 30H256V86H160Z"/>
                <path fill="#efc28b" d="M160 37H170V44H180V51H190V58H200V65H216V58H226V51H236V44H246V37H256V45H246V52H236V59H226V66H217V73H199V66H190V59H180V52H170V45H160Z"/>
                <path stroke="#023047" strokeWidth="4" d="M158 35H169V42H179V49H189V56H199V63H217V56H227V49H237V42H247V35H258M158 82H169V75H179V68H189V61H197M258 82H247V75H237V68H227V61H219"/>
                <path fill="#ff735d" stroke="#023047" strokeWidth="3" d="M194 53H198V49H204V52H212V49H219V53H223V62H219V66H215V70H211V74H206V70H202V66H198V62H194Z"/>
                <path stroke="#023047" strokeWidth="4" d="M142 39H119M144 52H105M143 65H127"/>
            </g>
        </svg>
    );
}

export default function Contact() {
    return (
        <Reveal className={`nb-card fill-sky ${styles.block}`}>
            <AirMail />
            <span className="nb-tag">04 / Contact</span>
            <h2 id="contact-title" className={styles.title}>Let’s build something.</h2>
            <p className={styles.sub}>
                Open to internships, collaborations, and good conversations about software worth shipping.
            </p>

            <div className={styles.emailRow}>
                <a href={`mailto:${site.email}`} className={`nb-btn nb-btn--sun ${styles.email}`}>
                    {site.email} <span aria-hidden="true">↗</span>
                </a>
                <CopyEmail email={site.email} />
            </div>

            <div className={styles.socials}>
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Icon name="github" size={20} />
                </a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Icon name="linkedin" size={20} />
                </a>
                <Link href="/resume">
                    Resume <span aria-hidden="true">↗</span>
                </Link>
            </div>
        </Reveal>
    );
}
