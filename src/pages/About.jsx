import Button from '../components/Button/Button';
import Section from '../components/Section/Section';
import Card from '../components/Card/Card';
import data from '../data/stories.json';
import styles from './About.module.scss';

const { stories, pages } = data;
const featured = stories.filter((s) => s.featured);
const { hero, whoWeAre, aboutDDI, featuredSection, growingCommunity } = pages.about;

export default function About() {
  return (
    <>
      <Section variant="dark" backgroundGrad>
        <h1>{hero.title}</h1>
      </Section>

      <Section variant="light">
        <div className={styles.stickyLayout}>
          <div className={styles.stickyLeft}>
            <h2 style={{ '--num': whoWeAre.numTitle }} className={styles.headingMax}>{whoWeAre.title}</h2>
          </div>
          <div className={styles.stickyRight}>
            <div className={styles.faded} dangerouslySetInnerHTML={{ __html: whoWeAre.content }} />
          </div>
        </div>

        <div className={styles.logoGrid}>
          <h3 className={styles.logoLabel}>{whoWeAre.implementorsLabel}</h3>
          {whoWeAre.implementors.map((img, i) => (
            <div key={i} className={styles.logoItem}><img src={img.src} alt={img.alt} /></div>
          ))}
        </div>
      </Section>

      <Section variant="light" className={styles.backgroundAlt}>
        <div className={styles.columnsLayout}>
          <div className={styles.columnsLeft}>
            <h2 style={{ '--num': aboutDDI.numTitle }} className={styles.headingMax}>{aboutDDI.title}</h2>
          </div>
          <div className={styles.columnsRight}>
            <div className={styles.faded} dangerouslySetInnerHTML={{ __html: aboutDDI.content }} />
          </div>
        </div>

        <div className={styles.logoGrid}>
          <h3 className={styles.logoLabel}>{aboutDDI.fundersLabel}</h3>
          {aboutDDI.funders.map((img, i) => (
            <div key={i} className={styles.logoItem}><img src={img.src} alt={img.alt} /></div>
          ))}
        </div>
      </Section>

      <Section variant="dark" backgroundGrad>
        <div className={styles.featuredSection}>
          <h3 className={styles.featuredTitle}>{featuredSection.title}</h3>
          <div className={styles.blogGrid}>
            {featured.map((s) => (
              <Card key={s.id} variant="blog" tags={s.tags} heading={s.title} text={s.date} href={s.href} />
            ))}
          </div>
          <div className={styles.featuredBtnWrap}>
            <Button variant="secondary" to="/news" arrow>See all news</Button>
          </div>
        </div>
      </Section>

      <Section variant="light">
        <div className={styles.columnsLayout}>
          <div className={styles.columnsLeft}>
            <h2 style={{ '--num': growingCommunity.numTitle }} className={styles.headingMax}>{growingCommunity.title}</h2>
            <p className={`${styles.faded} ${styles.communityText}`} dangerouslySetInnerHTML={{ __html: growingCommunity.content }} />
            <Button variant="primary" href="/community">{growingCommunity.joinLabel}</Button>
          </div>
          <div className={styles.columnsRight}>
            {growingCommunity.faq.map((item, i) => (
              <div key={i} className={styles.accordionItem}>
                <h3 className={styles.accordionTitle}>{item.question}</h3>
                <p className={styles.faded}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
