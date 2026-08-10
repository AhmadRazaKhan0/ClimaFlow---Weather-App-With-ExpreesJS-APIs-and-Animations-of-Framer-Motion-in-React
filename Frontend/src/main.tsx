import "./styles/global.scss";
import { mountHome } from "./mount/home";
import { initBarba } from "./lib/barba";

const container = document.getElementById("root");
if (container) {
  mountHome(container);
}

initBarba();
