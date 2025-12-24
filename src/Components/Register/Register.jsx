import scss from "./Register.module.scss";
import { Link } from "react-router-dom";

function Register() {
  return (
    <section className={scss.Register}>
      <h1>Присоединяйтесь сегодня</h1>
      <div className={scss.container}>
        <div className={scss.contai_title_top}>
          <p>
            Get access to maintain your own{" "}
            <span>custom personal lists, track what you've seen </span>
            and search <br /> and filter for <span>what to watch next</span>
            —regardless if it's in theatres or on TV.
          </p>
          <Link>
            <button>Зарегистрироваться</button>
          </Link>
        </div>
        <div className={scss.contai_title_bottom}>
          <p>
            <div></div>Enjoy TMDB ad free
          </p>
          <p>
            <div></div>Maintain a personal watchlist
          </p>
          <p>
            <div></div>Filter by your subscribed streaming services and find
            something to watch
          </p>
          <p>
            <div></div>Log the movies and TV shows you've seen
          </p>
          <p>
            <div></div>Build custom lists
          </p>
          <p>
            <div></div>Contribute to and improve our database
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;
