import "./App.css";
import Heder from "./Components/Heder/Heder";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { DarkContext } from "./Components/Context/RootContext";
import HomeComponets from "./Components/Home/HomeComponents";
import Foter from "./Components/Foter/Foter";
import Cart_title_components from "./Components/Cart_title/Cart_tile_components";
import Cart_title from "./Components/Cart_title/Cart_title";
import Contai_Flter_Components from "./Components/Contai_Filter/Contai_Filter_Components";

function App() {
  const { dark } = useContext(DarkContext);
  return (
    <div
      style={{
        background: dark ? "white" : "black",
        color: dark ? "black" : "white",
        minHeight: "100vw",
        transition: "0.2s",
      }}
    >
      <BrowserRouter>
        <Heder />
        <Routes>
          <Route path="/" element={<HomeComponets />} />
          <Route path="/movie/:id" element={<Cart_title_components />} />
          <Route
            path="/Contai_Filter_Componets"
            element={<Contai_Flter_Components />}
          />
        </Routes>
        <Foter />
      </BrowserRouter>
    </div>
  );
}

export default App;
