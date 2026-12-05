import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const require = createRequire(import.meta.url);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = path.join(root, "build");
const templatePath = path.join(buildDir, "index.html");

const cssStub = {
  name: "css-stub",
  setup(build) {
    build.onResolve({ filter: /\.css$/ }, (args) => ({
      path: args.path,
      namespace: "css-stub",
    }));
    build.onLoad({ filter: /.*/, namespace: "css-stub" }, () => ({
      contents: "export default {};",
      loader: "js",
    }));
  },
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceMeta(html, keyAttr, key, content) {
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${keyAttr}=(["'])${key}\\1)[^>]*>`,
    "i"
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing meta ${keyAttr}="${key}" in build/index.html`);
  }
  return html.replace(pattern, (tag) =>
    tag.replace(/\bcontent=(["'])[\s\S]*?\1/, `content="${escapeHtml(content)}"`)
  );
}

function replaceCanonical(html, href) {
  const pattern = /<link\b[^>]*\brel=(["'])canonical\1[^>]*>/i;
  if (!href) return html.replace(pattern, "");
  return html.replace(pattern, `<link rel="canonical" href="${escapeHtml(href)}"/>`);
}

function applyDocument(template, body, seo) {
  if (!body || !body.startsWith("<")) {
    throw new Error("Prerender produced empty markup");
  }
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`);
  html = replaceMeta(html, "name", "description", seo.description);
  html = replaceMeta(html, "name", "robots", seo.robots || "index, follow, max-image-preview:large");
  const googlebot = String(seo.robots || "").includes("noindex") ? "noindex, follow" : "index, follow";
  html = replaceMeta(html, "name", "googlebot", googlebot);
  html = replaceCanonical(html, seo.canonical);
  html = replaceMeta(html, "property", "og:title", seo.title);
  html = replaceMeta(html, "property", "og:description", seo.description);
  html = replaceMeta(html, "property", "og:type", seo.ogType || "business.business");
  if (seo.canonical) {
    html = replaceMeta(html, "property", "og:url", seo.canonical);
  } else {
    html = html.replace(/<meta\b(?=[^>]*\bproperty=(["'])og:url\1)[^>]*>/i, "");
  }
  html = replaceMeta(html, "name", "twitter:title", seo.title);
  html = replaceMeta(html, "name", "twitter:description", seo.description);
  if (seo.published) {
    const modified = seo.modified || seo.published;
    const tags =
      `<meta property="article:published_time" content="${escapeHtml(seo.published)}"/>` +
      `<meta property="article:modified_time" content="${escapeHtml(modified)}"/>`;
    html = html.replace("</head>", `${tags}</head>`);
  }
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>${escapeHtml(seo.description)}</noscript>`
  );
  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) {
    throw new Error("Could not find empty #root in build/index.html");
  }
  return html.replace(marker, `<div id="root">${body}</div>`);
}

function outputFile(pathname) {
  if (pathname === "/") return path.join(buildDir, "index.html");
  // path.html, not path/index.html. Cloudflare Pages redirects a directory
  // index to a trailing slash (/about/index.html → /about/), which fights
  // the slash-free canonicals. Pages serves /about.html at /about.
  // Workers drop-trailing-slash does the same.
  return `${path.join(buildDir, ...pathname.replace(/^\//, "").split("/"))}.html`;
}

function trailingSlashRedirects(paths) {
  const lines = [
    "# Slash-free URLs are canonical. Pages would otherwise 308 a directory",
    "# index to a trailing slash. These send /about/ back to /about.",
    "# /blackjack/ is the static demo and is not listed.",
  ];
  const exact = [];
  const dynamic = new Set();
  for (const pathname of paths) {
    if (pathname === "/") continue;
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 1) exact.push(pathname);
    else if (parts.length === 2) dynamic.add(`/${parts[0]}/:slug/ /${parts[0]}/:slug 308`);
    else exact.push(pathname);
  }
  for (const pathname of exact) lines.push(`${pathname}/ ${pathname} 308`);
  for (const rule of dynamic) lines.push(rule);
  lines.push("");
  return lines.join("\n");
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function gitDate(file) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function isDirty(file) {
  try {
    const out = execFileSync("git", ["status", "--porcelain", "--", file], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return out.trim().length > 0;
  } catch {
    return false;
  }
}

function sourceLastmod(sources, explicit) {
  const today = todayIso();
  let best = explicit && explicit <= today ? explicit : null;
  for (const file of sources || []) {
    if (isDirty(file)) return today;
    const date = gitDate(file);
    if (date && date <= today && (!best || date > best)) best = date;
  }
  if (explicit && explicit <= today && (!best || explicit > best)) best = explicit;
  return best || today;
}

function sitemapXml(entries) {
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>https://www.atpconsultingservices.com${entry.path === "/" ? "/" : entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error("build/index.html is missing. Run react-scripts build first.");
  }
  const template = fs.readFileSync(templatePath, "utf8");
  const outfile = path.join(buildDir, ".prerender-bundle.cjs");

  await esbuild.build({
    absWorkingDir: root,
    entryPoints: ["scripts/prerender-entry.jsx"],
    bundle: true,
    platform: "node",
    format: "cjs",
    packages: "external",
    outfile,
    jsx: "automatic",
    loader: { ".js": "jsx" },
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.PUBLIC_URL": '""',
    },
    plugins: [cssStub],
    logLevel: "warning",
  });

  const prerender = require(outfile);
  try {
  const paths = prerender.listPrerenderPaths();
  const titles = new Map();

  for (const pathname of paths) {
    const { html, seo } = prerender.renderPath(pathname);
    if (/^\s*<(title|meta|link)\b/.test(html)) {
      throw new Error(`Prerender for ${pathname} hoisted document tags into the app markup`);
    }
    if (!html.startsWith("<")) {
      throw new Error(`Unexpected prerender output for ${pathname}`);
    }
    if (seo.title.includes("not found") || seo.robots?.includes("noindex")) {
      throw new Error(`Refusing to prerender a non-indexable route: ${pathname}`);
    }
    const file = outputFile(pathname);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, applyDocument(template, html, seo));
    titles.set(pathname, seo.title);
  }

  const notFoundSeo = prerender.getDocumentSeo("/this-page-does-not-exist");
  const notFound = prerender.renderPath("/this-page-does-not-exist");
  fs.writeFileSync(
    path.join(buildDir, "404.html"),
    applyDocument(template, notFound.html, {
      ...notFoundSeo,
      canonical: null,
    })
  );

  const blogEntries = prerender.blogSitemapEntries();
  const newestPost = blogEntries.reduce(
    (latest, entry) => (entry.lastmod > latest ? entry.lastmod : latest),
    "1970-01-01"
  );
  const pageEntries = prerender.SITEMAP_PAGES.map((page) => ({
    path: page.path,
    changefreq: page.changefreq,
    priority: page.priority,
    lastmod:
      page.path === "/blog"
        ? sourceLastmod(page.sources, newestPost)
        : sourceLastmod(page.sources, page.lastmod),
  }));
  const workEntries = prerender.workSitemapEntries().map((entry) => ({
    ...entry,
    lastmod: sourceLastmod(entry.sources),
  }));
  const sitemapEntries = [...pageEntries, ...blogEntries, ...workEntries];
  const xml = sitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(buildDir, "sitemap.xml"), xml);
  fs.writeFileSync(path.join(root, "public", "sitemap.xml"), xml);
  const redirects = trailingSlashRedirects(paths);
  fs.writeFileSync(path.join(buildDir, "_redirects"), redirects);
  fs.writeFileSync(path.join(root, "public", "_redirects"), redirects);

  const mainJs = fs
    .readdirSync(path.join(buildDir, "static", "js"))
    .find((name) => name.startsWith("main.") && name.endsWith(".js"));
  const mainPath = path.join(buildDir, "static", "js", mainJs);
  const bundle = fs.readFileSync(mainPath, "utf8");
  if (bundle.includes("late-summer-hours-2020-08-03")) {
    throw new Error("Generated archive posts are still in the JS bundle");
  }
  if (!bundle.includes("core-web-vitals-for-a-local-service-business")) {
    throw new Error("Handwritten blog posts are missing from the JS bundle");
  }

  const seenTitles = new Set();
  for (const [pathname, title] of titles) {
    const file = outputFile(pathname);
    const contents = fs.readFileSync(file, "utf8");
    const titleMatch = contents.match(/<title>([^<]*)<\/title>/);
    if (!titleMatch || titleMatch[1] !== escapeHtml(title)) {
      throw new Error(`Title mismatch for ${pathname}`);
    }
    if (pathname !== "/" && seenTitles.has(title)) {
      throw new Error(`Duplicate title "${title}" on ${pathname}`);
    }
    seenTitles.add(title);
    const canonical = prerender.getDocumentSeo(pathname).canonical;
    if (!contents.includes(`rel="canonical" href="${escapeHtml(canonical)}"`)) {
      throw new Error(`Canonical missing for ${pathname}`);
    }
    if (!contents.includes("application/ld+json")) {
      throw new Error(`JSON-LD missing for ${pathname}`);
    }
  }

  const notFoundHtml = fs.readFileSync(path.join(buildDir, "404.html"), "utf8");
  if (!notFoundHtml.includes("noindex")) {
    throw new Error("404.html is missing noindex");
  }
  if (notFoundHtml.includes('rel="canonical" href="https://www.atpconsultingservices.com/"')) {
    throw new Error("404.html still canonicalizes to the homepage");
  }
  if (fs.existsSync(path.join(buildDir, "blackjack", "index.html"))) {
    const game = fs.readFileSync(path.join(buildDir, "blackjack", "index.html"), "utf8");
    if (!game.includes("ATP Blackjack")) {
      throw new Error("Prerender overwrote the blackjack demo");
    }
  }

  const bytes = fs.statSync(mainPath).size;
  console.log(
    `Prerendered ${paths.length} routes plus 404.html. Sitemap URLs: ${sitemapEntries.length}. Main JS: ${bytes} bytes.`
  );
  } finally {
    fs.rmSync(outfile, { force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
