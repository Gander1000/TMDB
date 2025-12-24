import scss from "./Honor_Board.module.scss";
import { Ava } from "./Honor_date";

function Honor_Board() {
  return (
    <section className={scss.Honor_Board}>
      <div className={scss.contai_top}>
        <h1>Доска почёта</h1>
        <div>
          <p className={scss.gr}>
            <div></div>Правки за всё время
          </p>
          <p className={scss.red}>
            <div></div>Правки за неделю
          </p>
        </div>
      </div>
      <div className={scss.container}>
        {Ava.map((item, index) => (
            <div key={index} className={scss.profil}>
                <img src={item.logo} alt="" />
                <div>
                    <span>{item.span}</span>
                    <p className={scss.gr}><div></div>{item.gr}</p>
                    <p className={scss.red}><div></div>{item.red}</p>
                </div>
            </div>
        ))}
      </div>
    </section>
  );
}

export default Honor_Board;
