import scss from "./Logo_input.module.scss";
import foon from "../../assets/Foon.webp";
import { Link } from "react-router-dom";

function Logo_input() {
  return (
    <section className={scss.Logo_input}>
      <div className={scss.contai_input_foter}>
        <div className={scss.title}>
          <h1>Добро пожаловать.</h1>
          <h3>Миллионы фильмов, сериалов и людей. Исследуйте сейчас.</h3>
        </div>
        <div className={scss.contai_btn_inp}>
          <input placeholder="Найти фильм, сериал, персону......" type="text" />
          <Link to="Contai_Filter_Componets">
            <button>Поиск</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Logo_input;
