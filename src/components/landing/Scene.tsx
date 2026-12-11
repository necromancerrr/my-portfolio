import styles from './Landing.module.css';

export default function Scene() {
  return (
    <div aria-hidden="true" className={styles.scenery}>
      <div className={styles.sky}>
        <div className={styles.clouds}><i /><i /><i /><i /></div>
        <div className={styles.glints}><i /><i /><i /><i /><i /><i /></div>
        <svg className={styles.birds} viewBox="0 0 60 28" fill="currentColor" shapeRendering="crispEdges">
          <path d="M0 8h4v2h3v2h2v-2h3V8h4v2h-3v2h-3v2H6v-2H3v-2H0zM23 0h3v1h2v2h2V1h2V0h3v2h-3v2h-2v1h-2V4h-2V2h-3zM37 20h4v2h3v2h2v-2h3v-2h4v2h-3v2h-3v2h-4v-2h-3v-2h-3z" />
        </svg>
        <div className={styles.city} />
      </div>
      <div className={styles.desk} />
      <div className={styles.plant} />
      <div className={styles.cup}>
        <i /><i /><i />
      </div>
      <div className={styles.mouse} />
    </div>
  );
}
