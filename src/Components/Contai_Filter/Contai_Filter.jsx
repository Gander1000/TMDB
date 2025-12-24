import scss from "./Contai_Filter.module.scss";
import { useState, useEffect, useRef } from "react";
import { API } from "../../API";
import { Link } from "react-router-dom";
import axios from "axios";

function Contai_Filter() {
  const [pro, setPro] = useState([]);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [active, setActive] = useState(false);
  const menuRef = useRef(null);

  async function getAweit() {
    let res = await axios(API);
    console.log(res.data.results);
    setPro(res.data.results);
  }

  useEffect(() => {
    getAweit();
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActive(false);
      }
    }

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <section className={scss.Contai_Filter}>
      <div className={scss.contai_title}>
        <h1>Популярные фильмы</h1>

        <div
          ref={menuRef}
          className={`${scss.contai_button_menu} ${active ? scss.active : ""}`}
        >
          <button onClick={() => setActive((prev) => !prev)}>
            Сортировать
            <img
              className={active ? scss.open : ""}
              src="https://www.themoviedb.org/assets/2/v4/glyphicons/basic/glyphicons-basic-224-chevron-right-d1f88a6c15e68190c3b47e1ee4f39fe47f4b69f4966ca7c250c2e14cfa689a04.svg"
              alt=""
              width={20}
            />
          </button>

          {active && (
            <div className={scss.menubar}>
              <span>Сортировать результаты по</span>

              <button>
                Популярности (убывание)
                <img
                  src="https://img.icons8.com/?size=100&id=37319&format=png&color=000000"
                  alt=""
                  width={12}
                />
              </button>
            </div>
          )}
        </div>

        <button onClick={() => setFilterOpen(!filterOpen)}>
          Фильтры
          <img
            className={filterOpen ? scss.open : ""}
            src="https://www.themoviedb.org/assets/2/v4/glyphicons/basic/glyphicons-basic-224-chevron-right-d1f88a6c15e68190c3b47e1ee4f39fe47f4b69f4966ca7c250c2e14cfa689a04.svg"
            alt=""
            width={20}
          />
        </button>

        <p>Поиск</p>
      </div>
      <div>
        <div className={scss.container_Cart}>
          {pro.slice(0, 20).map((el) => {
            const percent = Math.round(el.vote_average * 10);

            let color = "#db2360";
            if (percent >= 70) color = "#21d07a";
            else if (percent >= 40) color = "#d2d531";

            return (
              <div key={el.id}>
                <div className={scss.blok}>
                  <div className={scss.mnu}>
                    <p>
                      <div></div>
                      <div></div>
                      <div></div>
                    </p>
                  </div>
                  <Link to={`/movie/${el.id}`}>
                    <img
                      src={`https://image.tmdb.org/t/p/w500${el.poster_path}`}
                      alt={el.title}
                    />
                  </Link>
                  <div
                    className={scss.progress}
                    style={{
                      "--value": `${percent}%`,
                      "--color": color,
                    }}
                  >
                    <span>
                      {percent} <span className={scss.pr}>%</span>{" "}
                    </span>
                  </div>
                  <div className={scss.Bottom_title}>
                    <Link to={`/movie/${el.id}`}>{el.title}</Link>
                    <Link>
                      <span>{el.release_date}</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <button className={scss.foter_button}>Загрузить ещё</button>
      </div>
    </section>
  );
}

export default Contai_Filter;
