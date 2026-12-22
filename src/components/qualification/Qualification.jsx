import { education } from '../../data/portfolioData';
import './qualification.css';

const Qualification = () => {
  return (
    <section id="education" className="qualification section">
      <h2 className="section__title">Education</h2>
      <span className="section__subtitle">Academic background</span>

      <div className="qualification__container container">
        {education.map((edu) => (
          <div className="qualification__item" key={edu.id}>
            <div className="qualification__marker" aria-hidden="true">
              <span className="qualification__rounder"></span>
              <span className="qualification__line"></span>
            </div>

            <article className="qualification__card">
              {edu.image && (
                <div className="qualification__img-wrap">
                  <img
                    src={edu.image}
                    alt={edu.imageAlt || edu.institution}
                    className="qualification__img"
                  />
                </div>
              )}

              <div className="qualification__content-wrap">
                <div className="qualification__header">
                  <div>
                    <h3 className="qualification__title">
                      <i
                        className="uil uil-graduation-cap qualification__icon"
                        aria-hidden="true"
                      ></i>
                      {edu.degree}
                    </h3>
                    <span className="qualification__subtitle">{edu.institution}</span>
                  </div>
                  <div className="qualification__meta">
                    <span className="qualification__calendar">
                      <i className="uil uil-calendar-alt" aria-hidden="true"></i>
                      Graduated: {edu.period}
                    </span>
                    <span className="qualification__cgpa">CGPA: {edu.cgpa}</span>
                  </div>
                </div>

                <div className="qualification__courses">
                  <span className="qualification__courses-label">Relevant Coursework:</span>
                  <p className="qualification__courses-text">
                    {edu.coursework.join(' · ')}
                  </p>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Qualification;
