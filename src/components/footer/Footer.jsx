import { navItems, profile } from '../../data/portfolioData';
import XIcon from '../common/XIcon';
import footerSpaceBg from '../../assets/footer-space-bg.jpg';
import './footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <img
        src={footerSpaceBg}
        alt=""
        aria-hidden="true"
        className="footer__bg"
      />
      <div className="footer__overlay" aria-hidden="true"></div>

      <div className="footer__container container">
        <h2 className="footer__title">{profile.shortName}</h2>

        <ul className="footer__list">
          {navItems
            .filter((item) => item.id !== 'home')
            .map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="footer__link">
                  {item.label}
                </a>
              </li>
            ))}
        </ul>

        <div className="footer__social">
          {profile.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              className="footer__social-icon"
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
            >
              {social.customSvg ? (
                <XIcon size={16} />
              ) : (
                <i className={social.boxIcon} aria-hidden="true"></i>
              )}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="footer__social-icon"
            aria-label="Email"
            title={profile.email}
          >
            <i className="bx bx-envelope" aria-hidden="true"></i>
          </a>
        </div>

        <span className="footer__copy">
          &copy; {year} {profile.name}. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
