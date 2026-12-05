import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AppRoutes } from "../src/App";
import { getDocumentSeo } from "../src/content/seo";
import {
  blogSitemapEntries,
  listPrerenderPaths,
  SITEMAP_PAGES,
  workSitemapEntries,
} from "../src/content/siteRoutes";

export function renderPath(pathname) {
  const seo = getDocumentSeo(pathname);
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={pathname}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );
  return { html, seo };
}

export { blogSitemapEntries, getDocumentSeo, listPrerenderPaths, SITEMAP_PAGES, workSitemapEntries };
