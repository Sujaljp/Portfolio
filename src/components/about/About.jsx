import { about, profile } from '../../data/portfolioData';
import Info from './Info';
import './about.css';

const About = () => {
  return (
    <section id="about" className="about section">
      <h2 className="section__title">About Me</h2>
      <span className="section__subtitle">My introduction</span>

      <div className="about__container grid container">
        <div className="about__img-wrap">
          <img
            src={about.image}
            alt={about.imageAlt}
            className="about__img"
          />
        </div>

        <div className="about__data">
          <Info />

          <p className="about__description">{about.description}</p>

          <a
            href={profile.resumeUrl}
            download={profile.resumeFilename}
            className="button button--flex"
          >
            Download Resume
            <i className="uil uil-file-download-alt button__icon" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
