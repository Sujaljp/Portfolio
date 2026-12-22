import { experience } from '../../data/portfolioData';
import './experience.css';

const Experience = () => {
  return (
    <section className="experience section" id="experience">
      <h2 className="section__title">Experience</h2>
      <span className="section__subtitle">Where I have worked</span>

      <div className="experience__container container">
        {experience.map((item) => (
          <div className="experience__item" key={item.id}>
            <div className="experience__marker" aria-hidden="true">
              <span className="experience__rounder"></span>
              <span className="experience__line"></span>
            </div>

            <article className="experience__card">
              <div className="experience__header">
                <div>
                  <h3 className="experience__role">{item.role}</h3>
                  <span className="experience__company">
                    {item.company} &middot; {item.location}
                  </span>
                </div>
                <span className="experience__period">
                  <i className="uil uil-calendar-alt" aria-hidden="true"></i>
                  {item.period}
                </span>
              </div>

              <ul className="experience__list">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
