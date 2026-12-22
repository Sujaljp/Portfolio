/* eslint-disable react/prop-types */

const WorkItem = ({ item }) => {
  return (
    <article
      className={item.featured ? 'work__card work__card--featured' : 'work__card'}
    >
      {item.image && (
        <div className="work__img-wrap">
          <img
            src={item.image}
            alt={item.imageAlt || item.title}
            className="work__img"
            style={
              item.imagePosition ? { objectPosition: item.imagePosition } : undefined
            }
          />
        </div>
      )}

      <div className="work__body">
        <div className="work__top">
          <span
            className={
              item.featured ? 'work__badge work__badge--winner' : 'work__badge'
            }
          >
            {item.featured && <i className="bx bx-trophy" aria-hidden="true"></i>}
            {item.badge}
          </span>
        </div>

        <h3 className="work__title">{item.title}</h3>
        <p className="work__subtitle">{item.subtitle}</p>

        <ul className="work__highlights">
          {item.highlights.map((text, idx) => (
            <li key={idx}>{text}</li>
          ))}
        </ul>

        <div className="work__footer">
          <div className="work__tags">
            {item.techStack.map((tech) => (
              <span className="work__tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>

          {item.githubUrl && (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="work__button"
            >
              GitHub
              <i className="bx bx-right-arrow-alt work__button-icon" aria-hidden="true"></i>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default WorkItem;
