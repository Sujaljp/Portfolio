import { useEffect, useState } from 'react';
import { navItems, profile } from '../../data/portfolioData';
import './header.css';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
};

const Header = () => {
  const [toggleNav, setToggleNav] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveNav(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setActiveNav(id);
    setToggleNav(false);
  };

  return (
    <header className={scrolled ? 'header scroll-header' : 'header'}>
      <nav className="nav container" aria-label="Primary navigation">
        <a
          href="#home"
          className="nav__logo"
          onClick={() => handleNavClick('home')}
          aria-label={`${profile.name} home`}
        >
          <span>{profile.shortName}</span>
          <span className="nav__logo-dot" aria-hidden="true">.</span>
        </a>

        <div className={toggleNav ? 'nav__menu show-menu' : 'nav__menu'}>
          <ul className="nav__list">
            {navItems
              .filter((item) => item.id !== 'case-studies')
              .map((item) => (
              <li className="nav__item" key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={
                    activeNav === item.id ? 'nav__link active_link' : 'nav__link'
                  }
                >
                  <i className={`${item.icon} nav__icon`} aria-hidden="true"></i>
                  {item.label}
                </a>
              </li>
              ))}
          </ul>
          <button
            type="button"
            className="nav__close"
            onClick={() => setToggleNav(false)}
            aria-label="Close navigation menu"
          >
            <i className="uil uil-times" aria-hidden="true"></i>
          </button>
        </div>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__theme-btn"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <i
              className={theme === 'dark' ? 'uil uil-sun' : 'uil uil-moon'}
              aria-hidden="true"
            ></i>
          </button>

          <button
            type="button"
            className="nav__toggle"
            onClick={() => setToggleNav((prev) => !prev)}
            aria-label="Open navigation menu"
            aria-expanded={toggleNav}
          >
            <i className="uil uil-apps" aria-hidden="true"></i>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
