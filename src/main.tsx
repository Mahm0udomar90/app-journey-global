import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
);

// Built pages arrive with their content already in the HTML; the dev server's page is empty.
// 404.html is served for any unknown address, so its content is drawn fresh.
if (root.firstElementChild && !root.hasAttribute("data-fresh")) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
