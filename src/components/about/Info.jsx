import { about } from '../../data/portfolioData';

const Info = () => {
  return (
    <div className="about__info grid">
      {about.stats.map((stat) => (
        <div className="about__box" key={stat.title}>
          <i className={`${stat.icon} about__icon`} aria-hidden="true"></i>
          <h3 className="about__title">{stat.title}</h3>
          <span className="about__subtitle">{stat.subtitle}</span>
        </div>
      ))}
    </div>
  );
};

export default Info;
