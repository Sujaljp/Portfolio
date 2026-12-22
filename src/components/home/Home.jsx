import Social from './Social';
import Data from './Data';
import ScrollDown from './ScrollDown';
import { profile } from '../../data/portfolioData';
import './home.css';

const Home = () => {
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <div className="home__content grid">
          <Social />
          <div className="home__img-wrap">
            <img
              src={profile.avatar}
              alt={`${profile.name}`}
              className="home__img"
              width="300"
              height="300"
            />
          </div>
          <Data />
        </div>

        <ScrollDown />
      </div>
    </section>
  );
};

export default Home;
