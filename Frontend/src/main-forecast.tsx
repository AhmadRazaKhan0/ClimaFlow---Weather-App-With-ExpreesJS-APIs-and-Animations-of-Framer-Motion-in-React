import "./styles/global.scss";
import { mountForecast } from "./mount/forecast";
import { initBarba } from "./lib/barba";

const container = document.getElementById("root");
if (container) {
  mountForecast(container);
}

initBarba();
