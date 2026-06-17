import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

const linkGroups = [
  {
    title: 'On this page',
    links: [
      { to: '/#about', label: 'About' },
      { to: '/#primary-grants', label: 'Primary grants' },
      { to: '/#support-funds', label: 'Support funds' },
      { to: '/#capacity-building', label: 'Capacity building' },
      { to: '/#faq', label: 'FAQs' },
    ],
  },
  {
    title: 'Knowledge Hub',
    links: [
      { to: '/knowledge-hub?tab-id=hub-opportunities', label: 'Opportunities' },
      { to: '/knowledge-hub?tab-id=hub-learning', label: 'Learning' },
      { to: '/knowledge-hub?tab-id=hub-research', label: 'Research' },
      { to: '/knowledge-hub?tab-id=hub-news', label: 'News' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { to: 'mailto:queries@ddisafund.org', label: 'queries@ddisafund.org', external: true },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.wrap}>
      <h2 className="sr-only">Footer</h2>

      <div className={`container ${styles.contain}`}>
        <div className={styles.layout}>
          <div className={styles.content}>
            <Link to="/" className={styles.logoWrap} aria-label="Go to the homepage">
              <img src="/images/ADI-Logo.svg" alt="" />
            </Link>
          </div>

          <div className={styles.gridNav}>
            <div className={styles.gridInner}>
              {linkGroups.map((g) => (
                <section key={g.title} className={styles.group}>
                  <h3 className={styles.groupTitle}>{g.title}</h3>
                  <ul className={styles.groupList}>
                    {g.links.map((l) => (
                      <li key={l.label} className={styles.groupItem}>
                        {l.external ? (
                          <a href={l.to} className={styles.link}>
                            {l.label}
                          </a>
                        ) : (
                          <Link to={l.to} className={styles.link}>
                            {l.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomOuter}>
        <div className={`container ${styles.bottomContain}`}>
          <div className={styles.bottomLayout}>
            <p className={styles.bottomText}>&copy; {year} Copyright. All Rights Reserved.</p>
            <ul className={styles.bottomList}>
              <li className={styles.bottomItem}>
                <Link to="/privacy" className={styles.bottomLink}>
                  Privacy Policy
                </Link>
              </li>
              <li className={styles.bottomItem}>
                <Link to="/terms" className={styles.bottomLink}>
                  Terms &amp; Conditions
                </Link>
              </li>
              <li className={styles.bottomItem}>
                <Link to="/sitemap" className={styles.bottomLink}>
                  Site Map
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
