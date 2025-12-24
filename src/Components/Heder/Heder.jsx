import scss from "./Heder.module.scss";
import Logo from "../../assets/TMDB_LOGO.svg";
import { Link } from "react-router-dom";
import xbox from "../../assets/xbox.png";
import { useState, useEffect } from "react";
import LinkComponents from "./Hederdata";
import React, { useContext } from "react";
import { MdNightlightRound, MdWbSunny } from "react-icons/md";
import { DarkContext } from "../Context/RootContext";
import { useSearchParams } from "react-router-dom";

const Heder = () => {
  const { dark, setDark } = useContext(DarkContext);
  return (
    <section className={scss.Heder}>
      <div className={scss.container}>
        <Link to="/" href="logo">
          <img src={Logo} alt="TMDB" width={154} />
        </Link>
        <div className={scss.contai_a_logo}>
          <Link to="" href="Фильмы">
            Фильмы
            <div className={scss.menu}>
              <Link to="Contai_Filter_Componets">Популярные</Link>
              <Link to="Contai_Filter_Componets">Смотрят сейчас</Link>
              <Link to="Contai_Filter_Componets">Ожидаемые</Link>
              <Link to="Contai_Filter_Componets">Лучшие</Link>
            </div>
          </Link>
          <Link to="" href="Сериалы">
            Сериалы
            <div className={scss.menu}>
              <Link to="Contai_Filter_Componets">Популярные</Link>
              <Link to="Contai_Filter_Componets">В эфире сегодня</Link>
              <Link to="Contai_Filter_Componets">По телевидению</Link>
              <Link to="Contai_Filter_Componets">Лучшие</Link>
            </div>
          </Link>
          <Link to="" href="Люди">
            Люди
            <div className={scss.menu}>
              <Link to="Contai_Filter_Componets">Популярные</Link>
            </div>
          </Link>
          <Link to="" href="Ешё">
            Ешё
            <div className={scss.menu}>
              <Link to="Contai_Filter_Componets">Опсуждения</Link>
              <Link to="Contai_Filter_Componets">Доска почёта</Link>
              <Link to="Contai_Filter_Componets">Поддержка</Link>
              <Link to="Contai_Filter_Componets">API Documentation</Link>
              <Link to="Contai_Filter_Componets">API for Bussines</Link>
            </div>
          </Link>
        </div>
      </div>
      <div className={scss.contai_dop}>
        <img src={xbox} width={18} alt="+" />
        <h4>RU</h4>
        <Link to="" href="Войти">
          Войти
        </Link>
        <Link>Присоединиться к TMDB</Link>
        <div>
          <img
            className={scss.lupa_logo}
            src="https://www.themoviedb.org/assets/2/v4/glyphicons/basic/glyphicons-basic-28-search-blue-177462d06db81ff2a02aa022c1c0be5ba4200d7bd3f51091ed9298980e3a26a1.svg"
            alt="лупа"
            width={29.11}
          />
        </div>
        <div>
          <Link
            className={scss.White_Dark}
            to="/"
            onClick={() => setDark(!dark)}
          >
            {dark ? (
              <MdWbSunny size={25} />
            ) : (
              <MdNightlightRound color="black" size={25} />
            )}
          </Link>
        </div>
      </div>
    </section>
  );
};

//RGB(10, 87, 117)

export default Heder;
