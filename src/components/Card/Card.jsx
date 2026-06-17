import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import styles from './Card.module.scss';

export default function Card({
  variant = 'offer',
  icon,
  heading,
  text,
  buttonLabel,
  buttonTo,
  buttonHref,
  buttonVariant = 'secondary',
  tag,
  tags,
  image,
  to,
  href,
  className = '',
}) {
  const tagList = tags || (tag ? [tag] : []);
  if (variant === 'offer') {
    return (
      <article className={`${styles.offerCard} ${className}`}>
        <div className={styles.offerContent}>
          {icon && <img src={icon} alt="" className={styles.offerIcon} />}
          <h3 className={styles.offerHeading}>{heading}</h3>
          <p className={styles.offerText}>{text}</p>
          {buttonLabel && (buttonTo || buttonHref) && (
            <Button variant={buttonVariant} to={buttonTo} href={buttonHref} arrow>
              {buttonLabel}
            </Button>
          )}
        </div>
      </article>
    );
  }

  if (variant === 'blog') {
    const Wrapper = to ? Link : href ? 'a' : 'div';
    const wrapperProps = to
      ? { to, className: styles.blogCardLink }
      : href
        ? { href, target: '_blank', rel: 'noreferrer', className: styles.blogCardLink }
        : { className: styles.blogCardLink };

    return (
      <article className={`${styles.blogCard} ${className}`}>
        <Wrapper {...wrapperProps}>
          {tagList.map((t, i) => (
            <span key={i} className={styles.blogTag}>{t}</span>
          ))}
          {image ? (
            <div className={styles.blogImage}>
              <img src={image} alt="" className={styles.blogImg} />
            </div>
          ) : (
            <div className={styles.blogImage} />
          )}
          <h4 className={styles.blogTitle}>{heading}</h4>
          {text && <p className={styles.blogDate}>{text}</p>}
        </Wrapper>
      </article>
    );
  }

  return null;
}
