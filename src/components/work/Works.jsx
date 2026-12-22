import { projects } from '../../data/portfolioData';
import WorkItem from './WorkItem';

const Works = () => {
  return (
    <div className="work__container container grid">
      {projects.map((item) => (
        <WorkItem item={item} key={item.id} />
      ))}
    </div>
  );
};

export default Works;
