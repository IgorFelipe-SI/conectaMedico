import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "../../_Css/_Home/header.css";
import "../../_Css/_Home/section1.css";
import "../../_Css/_Home/main.css";
import "../../_Css/_Home/footer.css";
import "../../_Css/_Animacoes/mediaQuery.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento raiz da aplicação não encontrado.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
