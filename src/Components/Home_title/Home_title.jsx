import scss from "./Home_title.module.scss";
import icons from "../../assets/50.png";

function Home_title() {
  return (
    <section className={scss.Home_title}>
      <div className={scss.menu_title}>
        <h3>
          Обзор <img src={icons} width={12} alt="" />
        </h3>
        <div className={scss.menubar}>
          <a href="">Альтернативные названия</a>
          <a href="">Актёры и команда</a>
          <a href="">Группы эпизодов</a>
          <a href="">Сезоны</a>
          <a href="">Переводы</a>
          <a className={scss.foter_a} href="">Правки</a>
        </div>
      </div>
      <div className={scss.menu_title}>
        <h3>
          Медиа <img src={icons} width={12} alt="" />
        </h3>
        <div className={scss.menubar}>
          <a href="">Альтернативные названия</a>
          <a href="">Актёры и команда</a>
          <a href="">Группы эпизодов</a>
          <a href="">Сезоны</a>
          <a href="">Переводы</a>
        </div>
      </div>
      <div className={scss.menu_title}>
        <h3>
          Фандом <img src={icons} width={12} alt="" />
        </h3>
        <div className={scss.menubar}>
          <a href="">Альтернативные названия</a>
          <a href="">Актёры и команда</a>
          <a href="">Группы эпизодов</a>
          <a href="">Сезоны</a>
          <a href="">Переводы</a>
        </div>
      </div>
      <div className={scss.menu_title}>
        <h3>
          Поделиться <img src={icons} width={12} alt="" />
        </h3>
        <div className={scss.menubar}>
          <a href="">Альтернативные названия</a>
          <a href="">Актёры и команда</a>
          <a href="">Группы эпизодов</a>
          <a href="">Сезоны</a>
          <a href="">Переводы</a>
        </div>
      </div>
    </section>
  );
}

export default Home_title;
