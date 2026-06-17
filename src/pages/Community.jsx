import Section from '../components/Section/Section';
import data from '../data/stories.json';
import styles from './Community.module.scss';

const { pages } = data;

export default function Community() {
  return (
    <>
      <Section variant="dark">
        <h1>{pages.community.hero.title}</h1>
      </Section>

      <Section variant="dark" backgroundGrad>
        <div className={styles.globeWrap}>
          <div className={styles.globePlaceholder}>
            <div className={styles.globeIcon}>
              <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3" />
                <ellipse cx="50" cy="50" rx="20" ry="45" stroke="currentColor" strokeWidth="0.3" fill="none" opacity="0.2" />
                <ellipse cx="50" cy="50" rx="45" ry="20" stroke="currentColor" strokeWidth="0.3" fill="none" opacity="0.2" />
                <circle cx="50" cy="50" r="3" fill="#12cf6d" opacity="0.6" />
                <circle cx="35" cy="30" r="2" fill="#12cf6d" opacity="0.4" />
                <circle cx="65" cy="40" r="2.5" fill="#12cf6d" opacity="0.5" />
                <circle cx="40" cy="65" r="1.5" fill="#12cf6d" opacity="0.3" />
                <circle cx="60" cy="60" r="2" fill="#12cf6d" opacity="0.4" />
                <circle cx="30" cy="50" r="1.8" fill="#12cf6d" opacity="0.35" />
                <circle cx="70" cy="55" r="1.2" fill="#12cf6d" opacity="0.3" />
              </svg>
            </div>
            <p className={styles.globeText}>Interactive map loading&hellip;</p>
          </div>
        </div>
      </Section>
    </>
  );
}
