import { caseStudies } from '../../data/portfolioData';
import './caseStudies.css';

const CaseStudies = () => {
  return (
    <section className="case-studies section" id="case-studies">
      <h2 className="section__title">Engineering Case Studies</h2>
      <span className="section__subtitle">
        Enterprise architecture work &mdash; proprietary systems
      </span>

      <div className="case-studies__container container grid">
        {caseStudies.map((study) => (
          <article className="case-card" key={study.id}>
            <div className="case-card__top">
              <span className="case-card__category">{study.category}</span>
              {study.proprietary && (
                <span className="case-card__proprietary">
                  <i className="uil uil-lock" aria-hidden="true"></i>
                  Proprietary
                </span>
              )}
            </div>

            <h3 className="case-card__title">{study.title}</h3>

            <div className="case-card__stack">
              {study.techStack.map((tech) => (
                <span className="case-card__tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="case-card__sections">
              <div className="case-block">
                <span className="case-badge case-badge--problem">Problem</span>
                <p className="case-block__text">{study.problem}</p>
              </div>

              <div className="case-block">
                <span className="case-badge case-badge--arch">Architecture</span>
                <p className="case-block__text">{study.architecture}</p>
              </div>

              <div className="case-block">
                <span className="case-badge case-badge--impact">Impact</span>
                <ul className="case-impact__list">
                  {study.impact.map((entry, idx) => (
                    <li key={idx}>
                      <strong>{entry.metric}</strong> {entry.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
