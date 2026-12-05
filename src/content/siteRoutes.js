import { blogPosts } from "./blogPosts";
import { LEGAL_UPDATED } from "./legal";
import { workProjects } from "./workProjects";

/**
 * Real, indexable URLs. The prerender step and the sitemap both use this list.
 * Keep it aligned with the <Route> entries in src/App.js. /blackjack is a demo
 * and is omitted on purpose (robots.txt disallows it).
 */
export const SITEMAP_PAGES = [
  {
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    sources: [
      "src/pages/LandingPage.jsx",
      "src/content/siteContent.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/services",
    changefreq: "monthly",
    priority: "0.9",
    sources: [
      "src/pages/ServicesPage.jsx",
      "src/content/siteContent.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/packages",
    changefreq: "monthly",
    priority: "0.9",
    sources: [
      "src/pages/PackagesPage.jsx",
      "src/content/siteContent.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/clients",
    changefreq: "monthly",
    priority: "0.9",
    sources: [
      "src/pages/ClientsPage.jsx",
      "src/content/siteContent.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/about",
    changefreq: "monthly",
    priority: "0.85",
    sources: [
      "src/pages/AboutPage.jsx",
      "src/content/siteContent.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/faq",
    changefreq: "monthly",
    priority: "0.85",
    sources: [
      "src/pages/FaqPage.jsx",
      "src/content/siteContent.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/contact",
    changefreq: "monthly",
    priority: "0.8",
    sources: [
      "src/pages/ContactPage.jsx",
      "src/content/siteContent.js",
      "src/components/contact/ContactFormFields.jsx",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/blog",
    changefreq: "weekly",
    priority: "0.8",
    sources: [
      "src/pages/BlogPage.jsx",
      "src/content/blogPosts.js",
      "src/content/laterBlogPosts.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/work",
    changefreq: "monthly",
    priority: "0.7",
    sources: [
      "src/pages/WorkPage.jsx",
      "src/content/workProjects.js",
      "src/components/footer/SiteFooter.jsx",
    ],
  },
  {
    path: "/privacy",
    changefreq: "yearly",
    priority: "0.3",
    lastmod: LEGAL_UPDATED,
    sources: ["src/pages/LegalPage.jsx", "src/content/legal.js"],
  },
  {
    path: "/terms",
    changefreq: "yearly",
    priority: "0.3",
    lastmod: LEGAL_UPDATED,
    sources: ["src/pages/LegalPage.jsx", "src/content/legal.js"],
  },
];

export function blogSitemapEntries() {
  return blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    changefreq: "monthly",
    priority: "0.8",
    lastmod: String(post.updated || post.date).slice(0, 10),
  }));
}

export function workSitemapEntries() {
  return workProjects.map((project) => ({
    path: `/work/${project.slug}`,
    changefreq: "yearly",
    priority: "0.6",
    sources: [
      "src/content/workProjects.js",
      "src/pages/WorkPage.jsx",
      "src/components/footer/SiteFooter.jsx",
    ],
  }));
}

export function listPrerenderPaths() {
  return [
    ...SITEMAP_PAGES.map((page) => page.path),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...workProjects.map((project) => `/work/${project.slug}`),
  ];
}
