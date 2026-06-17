import { Link } from 'react-router-dom';
import styles from './Button.module.scss';

export default function Button({
  variant = 'primary',
  children,
  href,
  to,
  className = '',
  arrow = false,
  ...rest
}) {
  const cls = `${styles.btn} ${styles[`btn${variant.charAt(0).toUpperCase() + variant.slice(1)}`]} ${className}`.trim();

  const content = (
    <>
      {children}
      {arrow && (
        <svg xmlns="http://www.w3.org/2000/svg" width="33" height="26" viewBox="0 0 33 26" fill="none" aria-hidden="true" className={styles.arrowIcon}>
          <path d="M18 24.8437L31 12.8438L18 0.843749" className={styles.arrowPath} />
          <path d="M30.5 13L0 13" className={styles.arrowPath} />
        </svg>
      )}
    </>
  );

  if (to) {
    return <Link to={to} className={cls} {...rest}>{content}</Link>;
  }
  if (href) {
    return <a href={href} className={cls} {...rest}>{content}</a>;
  }
  return <button className={cls} {...rest}>{content}</button>;
}
