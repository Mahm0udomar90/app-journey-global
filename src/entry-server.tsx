import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.tsx";

export { headTags, langsOf, pagePath, PAGES, sitemap } from "@/lib/seo";

export const render = (path: string, basename: string) =>
  renderToString(
    <StaticRouter basename={basename} location={basename.replace(/\/$/, "") + path}>
      <App />
    </StaticRouter>,
  );
