import { profile } from '../../data/portfolioData';
import XIcon from '../common/XIcon';

const Social = () => {
  return (
    <div className="home__social" aria-label="Social links">
      {profile.socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          className="home__social-icon"
          target="_blank"
          rel="noreferrer"
          aria-label={social.name}
          title={social.name}
        >
          {social.customSvg ? (
            <XIcon size={17} />
          ) : (
            <i className={social.icon} aria-hidden="true"></i>
          )}
        </a>
      ))}
      <a
        href={`mailto:${profile.email}`}
        className="home__social-icon"
        aria-label="Email"
        title={profile.email}
      >
        <i className="uil uil-envelope-alt" aria-hidden="true"></i>
      </a>
    </div>
  );
};

export default Social;
