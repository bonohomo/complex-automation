import "./styles/base.css";
import "./styles/ui.css";
import "./styles/stats.css";
import "./styles/sections.css";
import "./styles/portfolio.css";
import "./styles/pages.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("Не найден контейнер приложения");

createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
