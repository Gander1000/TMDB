import scss from "./Cart_title.module.scss";
import axios from "axios";
import { API_KEY, BASE_URL } from "../../API"; 
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"; 

function Cart_title() {
  const { id } = useParams(); 
  const [pro, setPro] = useState([]);

  async function getAweit() {
    try {
      const res = await axios(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ru-RU`
      );
      
      setPro([res.data]);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getAweit();
  }, [id]);

  return (
    <section className={scss.Cart_title}>
      <div className={scss.container}>
        {pro.slice(0, 1).map((el) => {
          const persent = Math.round(el.vote_average * 10);

          let color = "#db2360";
          if (persent >= 70) color = "#21d07a";
          else if (persent >= 40) color = "#d2d531";

          return (
            <div
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(https://image.tmdb.org/t/p/w500${el.backdrop_path})`,
              }}
              className={scss.bloc}
              key={el.id}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${el.poster_path}`}
                alt=""
                width={300}
              />
              <div className={scss.contai_title}>
                <div className={scss.top_title}>
                  <h1>
                    {el.title}
                    <h2>{`(${
                      el.release_date.length > 4
                        ? el.release_date.slice(0, 4) + ""
                        : el.release_date
                    })`}</h2>
                  </h1>
                  <p>
                    {el.release_date} <div></div> <span>фантастика,</span>
                    <span>приключения,</span>
                    and
                    <span>фэнтези</span>
                  </p>
                </div>
                <div className={scss.contai_center}>
                  <div
                    className={scss.progress}
                    style={{
                      "--value": `${persent}%`,
                      "--color": color,
                    }}
                  >
                    <span>
                      {persent} <span className={scss.pr}>%</span>
                    </span>
                  </div>
                  <span className={scss.span}>Рейтинг</span>
                  <img
                    src="https://www.themoviedb.org/assets/2/v8/1f60d-f12478ffe50d98da9d6cafbf29ef1777b8d1d2bb123224c978ca9ba4e6e6159b.svg"
                    alt=""
                    width={30}
                  />
                  <button>
                    What's your <span>Vibe? </span>
                    <p className={scss.i}>
                      i{" "}
                      <h4 className={scss.menu}>
                        Login to use TMDB's new rating system.
                      </h4>
                    </p>
                  </button>
                </div>
                <div className={scss.conyai_button}>
                  <button>
                    <img
                      src="https://www.themoviedb.org/assets/2/v4/glyphicons/basic/glyphicons-basic-159-thumbnails-list-white-c260ea972eebf812289fd3c41d0d2c1dff33ecbcd62be13fba8eeaf9de173789.svg"
                      alt=""
                    />
                  </button>
                  <button>
                    <img
                      src="https://www.themoviedb.org/assets/2/v4/glyphicons/basic/glyphicons-basic-13-heart-white-28d2cc2d6418c5047efcfd2438bfc5d109192671263c270993c05f130cc4584e.svg"
                      alt=""
                    />
                  </button>
                  <button>
                    <img
                      src="https://www.themoviedb.org/assets/2/v4/glyphicons/basic/glyphicons-basic-73-bookmark-white-432e98d550b7e4c80b06272c49475b0db85a60f6fae450420713004b3c9d3ffd.svg"
                      alt=""
                    />
                  </button>
                  <Link to="">
                    <img
                      src="https://img.icons8.com/?size=100&id=9978&format=png&color=000000"
                      alt=""
                    />
                    Воспроизвести трейлер
                  </Link>
                </div>
                <h3>{`<< ${el.title} >>`}</h3>
                <div className={scss.contai_bottom}>
                  <div>
                    <h1>Обзор</h1>
                    <span>{el.overview}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Cart_title;
