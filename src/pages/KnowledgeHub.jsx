import { useState, useMemo } from 'react';
import Section from '../components/Section/Section';
import Card from '../components/Card/Card';
import data from '../data/stories.json';
import styles from './KnowledgeHub.module.scss';

const { stories, pages } = data;
const { tabs } = pages.knowledgeHub;

export default function KnowledgeHub() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = useMemo(() => {
    if (activeTab === 'all') return stories;
    return stories.filter((s) =>
      s.tags.some((t) => t.toLowerCase() === activeTab)
    );
  }, [activeTab]);

  return (
    <>
      <Section variant="dark" backgroundGrad>
        <h1>{pages.knowledgeHub.hero.title}</h1>
      </Section>

      <Section variant="light">
        <div className={styles.tabsWrap}>
          <div className={styles.tabButtons} role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.blogGrid}>
          {filtered.map((s) => (
            <Card key={s.id} variant="blog" tags={s.tags} heading={s.title} text={s.date} href={s.href} />
          ))}
        </div>
      </Section>
    </>
  );
}
