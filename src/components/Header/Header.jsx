import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.scss';

const links = [
  { to: '/about', label: 'About' },
  { to: '/knowledge-hub', label: 'Knowledge hub' },
  { to: '/community', label: 'Community' },
  { to: '/impact', label: 'Impact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.component}>
      <a href="#main" className={styles.skip}>
        <span>Skip to main content</span>
      </a>

      <div className={styles.desktop}>
        <div className={styles.desktopContain}>
          <div className={styles.desktopLayout}>
            <Link to="/" className={styles.logo} aria-label="Home Page">
              <img src="/images/ADI-Logo.svg" alt="" />
            </Link>
            <nav aria-label="Main" className={styles.nav}>
              <ul className={styles.navList}>
                {links.map((l) => (
                  <li key={l.to} className={styles.navItem}>
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `${styles.navLink} ${isActive ? styles.active : ''}`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <div className={styles.mobileOuter}>
        <div className={styles.mobileContain}>
          <div className={styles.mobileLayout}>
            <Link to="/" className={styles.mobileLogo} aria-label="Home Page">
              <img src="/images/ADI-Logo.svg" alt="" />
            </Link>

            <div
              className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ''}`}
              onClick={() => setOpen(!open)}
              role="button"
              tabIndex={0}
              aria-label="Toggle menu"
              onKeyDown={(e) => { if (e.key === 'Enter') setOpen(!open); }}
            >
              <div className={styles.hamburgerInner}>
                <span className={`${styles.line} ${styles.line1}`} />
                <span className={`${styles.line} ${styles.line2}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav role="navigation" className={`${styles.mobileMenu} ${open ? styles.menuOpen : ''}`}>
        <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
        <div className={styles.mobileScroll}>
          <nav aria-label="Main">
            <ul className={styles.navList}>
              {links.map((l) => (
                <li key={l.to} className={styles.navItem}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.active : ''}`
                    }
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </nav>

      {open && <div className={styles.backdrop} onClick={() => setOpen(false)} />}
    </header>
  );
}
