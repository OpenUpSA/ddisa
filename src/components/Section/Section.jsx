import styles from './Section.module.scss';

export default function Section({
  variant = 'light',
  backgroundGrad = false,
  className = '',
  containerClass = '',
  id,
  children,
}) {
  const cls = [
    styles.section,
    variant === 'dark' ? styles.dark : styles.light,
    className,
  ].filter(Boolean).join(' ');

  return (
    <section className={cls} id={id} style={{ containerType: 'inline-size' }}>
      {variant === 'dark' && backgroundGrad && (
        <div className={styles.bgSlot}>
          <div className={styles.bgGradWrap}>
            <div className={styles.bgGrad} />
            <div className={`${styles.bgGrad} ${styles.bgGrad2}`} />
            <div className={`${styles.bgGrad} ${styles.bgGrad3}`} />
          </div>
        </div>
      )}
      <div className={styles.spacerMain} />
      <div className={`container ${containerClass}`}>
        {children}
      </div>
      <div className={styles.spacerMain} />
    </section>
  );
}
