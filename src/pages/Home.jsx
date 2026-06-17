import Button from '../components/Button/Button';
import Section from '../components/Section/Section';
import Card from '../components/Card/Card';
import data from '../data/stories.json';
import styles from './Home.module.scss';

const { stories, pages } = data;
const featured = stories.filter((s) => s.featured);
const { hero, featuredSection, offerSection, newsletter } = pages.home;

export default function Home() {
  return (
    <>
      <Section variant="dark" backgroundGrad className={styles.heroSection} containerClass={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle} style={{ '--num': hero.numTitle }}>
            {hero.title}
          </h1>
          <p className={styles.heroText} style={{ '--num': hero.numContent }} dangerouslySetInnerHTML={{ __html: hero.content }} />
          <div className={styles.buttonRow}>
            <Button variant="primary" href="/about">About our network</Button>
            <Button variant="secondary" href="/#what-we-offer">What we offer</Button>
            <Button variant="secondary" href="https://ddisafund.org/" target="_blank" rel="noreferrer">Our fund</Button>
          </div>
        </div>

        <div className={styles.spacerMain} />

        <div className={styles.featuredSection}>
          <h3 className={styles.featuredTitle} style={{ '--num': featuredSection.numTitle }}>
            {featuredSection.title}
          </h3>
          <div className={styles.blogGrid}>
            {featured.map((s) => (
              <Card key={s.id} variant="blog" tags={s.tags} heading={s.title} text={s.date} href={s.href} />
            ))}
          </div>
          <div className={styles.featuredBtnWrap}>
            <Button variant="secondary" to="/knowledge-hub" arrow>All stories</Button>
          </div>
        </div>
      </Section>

      <Section variant="light" id="what-we-offer">
        <h2 className={styles.sectionTitle} style={{ '--num': offerSection.numTitle }}>
          {offerSection.title}
        </h2>
        <div className={styles.offerGrid}>
          {offerSection.cards.map((card, i) => (
            <Card key={i} variant="offer" icon={card.icon} heading={card.heading} text={card.text} buttonLabel={card.buttonLabel} buttonTo={card.buttonTo} />
          ))}
        </div>
      </Section>

      <Section variant="dark" id="capacity-building">
        <div className={styles.newsletterGrid}>
          <img src="/images/newsletter.svg" alt="" className={styles.newsletterIcon} />
          <div className={styles.newsletterContent}>
            <h2 className={styles.sectionTitle} style={{ '--num': newsletter.numTitle }}>
              {newsletter.title}
            </h2>
            <p className={styles.fadedText} style={{ '--num': newsletter.numContent }} dangerouslySetInnerHTML={{ __html: newsletter.content }} />
            <Button variant="primary" href={newsletter.buttonHref} target="_blank" rel="noreferrer">
              {newsletter.buttonLabel}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
