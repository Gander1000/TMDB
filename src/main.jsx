import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { RootContextProvider } from "./Components/Context/RootContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
     <RootContextProvider>
        <App />
      </RootContextProvider>
  </StrictMode>
);

//npm install react react-dom react-router-dom axios classnames swiper react-icons formik yup styled-components sass
