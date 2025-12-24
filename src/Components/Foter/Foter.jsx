import scss from "./Foter.module.scss";
import { Title } from "./FoterDate";

function Foter() {
  return (
    <section className={scss.Foter}>
      <div className={scss.left}>
        <img
          src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"
          alt="TMDB"
          width={130}
        />
        <button>Вступить в сообщество</button>
      </div>

      <div className={scss.right}>
        {Title.map((item, index) => (
          <div key={index} className={scss.column}>
            <h3>{item.title}</h3>
            <div>
              {item.links.map((link, i) => (
                <a key={i}>
                  {link}
                  <br />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Foter;
