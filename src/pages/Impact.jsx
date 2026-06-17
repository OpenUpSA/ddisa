import Button from '../components/Button/Button';
import Section from '../components/Section/Section';
import data from '../data/stories.json';
import styles from './Impact.module.scss';

const { pages } = data;
const { hero, lead, cards, implementorsLabel, implementors, faqSection } = pages.impact;

export default function Impact() {
  return (
    <>
      <Section variant="dark">
        <h1>{hero.title}</h1>
      </Section>

      <Section variant="light">
        <h2 style={{ '--num': lead.num }} className={styles.lead} dangerouslySetInnerHTML={{ __html: lead.content }} />

        <div className={styles.cardGrid}>
          {cards.map((card, i) => (
            <article key={i} className={styles.grantCard}>
              <div className={styles.cardContent}>
                <div className={styles.cardIcon}><img src={card.icon} alt="" /></div>
                <h3 className={styles.cardHeading}>{card.heading}</h3>
                <p className={styles.cardText}>{card.text}</p>
                <Button variant="secondary" href={card.buttonHref} target={card.buttonHref.startsWith('http') ? '_blank' : undefined}>
                  {card.buttonLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.logoGrid}>
          <p className={styles.logoLabel}>{implementorsLabel}</p>
          {implementors.map((img, i) => (
            <div key={i} className={styles.logoItem}><img src={img.src} alt={img.alt} /></div>
          ))}
        </div>
      </Section>

      <Section variant="dark">
        <h3 className={styles.faqTitle}>{faqSection.title}</h3>
        {faqSection.items.map((item, i) => (
          <div key={i} className={styles.faqItem}>
            <h3 className={styles.faqQuestion}>{item.question}</h3>
            <p className={styles.faqAnswer}>{item.answer}</p>
          </div>
        ))}
      </Section>
    </>
  );
}
