import Home from "../Home/Home"
import Logo_input from "../Logo_input/Logo_input";
import Cart from "../Cart/Cart";
import Cart_2 from "../Cart_2/Cart_2";
import Cart_triler from "../Cart_triler/Cart_triler";
import Register from "../Register/Register";
import Honor_Board from "../Honor_Board/Honor_Board";

function HomeComponets() {
  return (
    <>
      <Home/>
      <Logo_input />
      <Cart />
      <Cart_triler />
      <Cart_2 />
      <Register/>
      <Honor_Board/>
    </>
  );
}

export default HomeComponets;
