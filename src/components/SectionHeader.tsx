import type { ReactNode } from 'react';
import Reveal from './Reveal';
import styles from './Section.module.css';

interface SectionHeaderProps {
    index: number;
    label: string;
    title: ReactNode;
    id?: string;
}

export default function SectionHeader({ index, label, title, id }: SectionHeaderProps) {
    return (
        <Reveal className={styles.head}>
            <div className={styles.kicker}>
                <span className="nb-tag">
                    {String(index).padStart(2, '0')} / {label}
                </span>
            </div>
            <h2 id={id} className={styles.title}>{title}</h2>
        </Reveal>
    );
}
