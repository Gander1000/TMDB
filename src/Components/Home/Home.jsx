import scss from "./Home.module.scss";
import lupa from "../../assets/лупа.png";
import { API } from "../../API";
import axios from "axios";
import { useState, useEffect } from "react";
import { useFetcher } from "react-router-dom";
import { Link } from "react-router-dom";
import strelka from "../../assets/strelka-zigzag.png";

function Home() {
  const [pro, setPro] = useState([]);
  const [input, setInput] = useState("");

  async function getAweit() {
    let res = await axios(API);

    const populAtit = res.data.results.filter((el) => el.popularity >= 210);

    const poisk = res.data.results.filter(
      (el) =>
        el.title?.toLowerCase().includes(input.toLowerCase()) ||
        el.original_title?.toLowerCase().includes(input.toLowerCase()) ||
        el.name?.toLowerCase().includes(input.toLowerCase())
    );
    setPro(input ? poisk : populAtit);
  }

  useEffect(() => {
    getAweit();
  }, [input]);

  return (
    <section className={scss.Home}>
      <div className={scss.container}>
        <div className={scss.contai_input}>
          <img className={scss.lupa} src={lupa} alt="lupa" width={18} />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Найти фильм, сериал, персону..."
          />
          <div className={scss.menu_popul}>
            <h1 style={{ background: "f5f5f5" }}>
              <img src={strelka} width={20} alt="стрелка верх" />
              Известные
            </h1>
            {pro.length === 0 ? (
              <h3 className={scss.notFound}>Нет похожих результатов</h3>
            ) : (
              pro.map((el) => (
                <div className={scss.contai_link} key={el.id}>
                  <Link to={`/movie/${el.id}`}>
                    <img src={lupa} width={14} alt="" />
                    {el.title || el.name}, ({el.original_title})
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
