import { createRoot, type Root } from "react-dom/client";
import ForecastPage from "../pages/Forecast/Forecast";

let root: Root | null = null;

export function mountForecast(container: Element): void {
  root = createRoot(container);
  root.render(<ForecastPage />);
}

export function unmountForecast(): void {
  root?.unmount();
  root = null;
}
