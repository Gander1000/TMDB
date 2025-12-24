import scss from "./Cart_triler.module.scss";
import axios from "axios";
import { useState, useEffect } from "react";
import { API } from "../../API";
import { Link } from "react-router-dom";

function Cart_triler() {
  const [pro, setPro] = useState([]);
  const [active, setActive] = useState("today");
  const [index, setIndex] = useState(0);
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images]);

  async function getAweit() {
    let res = await axios(API);
    setPro(res.data.results);

    const imgs = res.data.results
      .filter((el) => el.backdrop_path)
      .map((el) => `https://image.tmdb.org/t/p/original${el.backdrop_path}`);

    setImages(imgs);
  }

  useEffect(() => {
    getAweit();
  }, []);

  return (
    <section
      className={scss.Cart_triler}
      style={{
        backgroundImage: images.length ? `url(${images[index]})` : "none",
      }}
    >
      <div className={scss.top_title}>
        <h2>Последние трейлеры</h2>
        <div className={scss.contai_button}>
          <button
            className={active === "today" ? scss.active : ""}
            onClick={() => setActive("today")}
          >
            Pomular
          </button>
          <button
            className={active === "week" ? scss.active : ""}
            onClick={() => setActive("week")}
          >
            В кинотеатрах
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
                <Link to="">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${el.backdrop_path}`}
                    alt={el.title}
                  />
                </Link>
                <div className={scss.Bottom_title}>
                  <Link to="">{el.title}</Link>
                </div>
              </div>
            </div>
          );
        })}
        <div className={scss.pading}></div>
      </div>
    </section>
  );
}

export default Cart_triler;
