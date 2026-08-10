import { createRoot, type Root } from "react-dom/client";
import App from "../pages/Home/Home";

let root: Root | null = null;

export function mountHome(container: Element): void {
  root = createRoot(container);
  root.render(<App />);
}

export function unmountHome(): void {
  root?.unmount();
  root = null;
}
