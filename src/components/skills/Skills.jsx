import { skillGroups } from '../../data/portfolioData';
import './skills.css';

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <h2 className="section__title">Skills</h2>
      <span className="section__subtitle">My technical stack</span>

      <div className="skills__container container grid">
        {skillGroups.map((group) => (
          <div className="skills__content" key={group.id}>
            <h3 className="skills__title">{group.title}</h3>
            <div className="skills__box">
              <div className="skills__group">
                {group.skills.map((skill) => (
                  <div className="skills__data" key={skill}>
                    <i className="bx bx-badge-check" aria-hidden="true"></i>
                    <span className="skills__name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
