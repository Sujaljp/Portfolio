import Works from './Works';
import './work.css';

const Work = () => {
  return (
    <section className="work section" id="projects">
      <h2 className="section__title">Projects &amp; Hackathons</h2>
      <span className="section__subtitle">Selected builds and awards</span>

      <Works />
    </section>
  );
};

export default Work;
