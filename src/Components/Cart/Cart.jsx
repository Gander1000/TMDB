import axios from "axios";
import scss from "./Cart.module.scss";
import { useState, useEffect } from "react";
import { API } from "../../API";
import { Link } from "react-router-dom";

function Cart() {
  const [pro, setPro] = useState([]);
  const [active, setActive] = useState("today");

  async function getAweit() {
    let res = await axios(API);
    console.log(res.data.results);
    setPro(res.data.results);
  }

  useEffect(() => {
    getAweit();
  }, []);

  const hrArray = Array(118).fill(null);

  return (
    <section className={scss.Cart}>
      <div className={scss.top_title}>
        <h2>В тренде</h2>
        <div className={scss.contai_button}>
          <button
            className={active === "today" ? scss.active : ""}
            onClick={() => setActive("today")}
          >
            Сегодня
          </button>
          <button
            className={active === "week" ? scss.active : ""}
            onClick={() => setActive("week")}
          >
            На этой неделе
          </button>
          <div
            className={scss.button_slider}
            style={{
              transform:
                active === "today" ? "translateX(0%)" : "translateX(100%)",
            }}
          ></div>
        </div>
      </div>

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
        <div className={scss.pading}></div>
      </div>

      <div className={scss.fon_hr}>
        {hrArray.map((_, index) => {
          const classes = [
            scss.hr_1,
            scss.hr_2,
            scss.hr_3,
            scss.hr_2,
            scss.hr_1,
          ];
          return <hr key={index} className={classes[index % 5]} />;
        })}
      </div>
    </section>
  );
}

export default Cart;
