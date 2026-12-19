import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const ROUTES = [
  "/",
  "/docs",
  "/docs/mint-v1-rtx3060-technical-report",
  "/docs/vpu2-hyperion-architecture",
  "/docs/getting-started-mint-windows",
  "/pricing",
  "/download",
  "/privacy",
  "/terms",
  "/refunds",
];

function readSiteMeta() {
  const configPath = path.resolve(process.cwd(), "src/data/siteConfig.js");
  const text = fs.readFileSync(configPath, "utf-8");

  const urlMatch = text.match(/export const SITE_URL[\s\S]*?"(https?:\/\/[^"]+)"/);
  const versionMatch = text.match(/version:\s*"([^"]+)"/);
  const priceMatch = text.match(/proMonthlyUsd:\s*([0-9.]+)/);
  const releasedMatch = text.match(/releasedAt:\s*"([^"]+)"/);

  const siteUrl = (process.env.VITE_SITE_URL || (urlMatch && urlMatch[1]) || "https://yourdomain.com").replace(/\/+$/, "");
  const version = (versionMatch && versionMatch[1]) || "1.0.0";
  const proPrice = (priceMatch && priceMatch[1]) || "9";
  const releasedAt = (releasedMatch && releasedMatch[1]) || "2026-12-19";

  return { siteUrl, version, proPrice, releasedAt };
}

function mintSeoPlugin() {
  const meta = readSiteMeta();

  return {
    name: "mint-seo-meta",
    buildStart() {
      const publicDir = path.resolve(process.cwd(), "public");
      fs.mkdirSync(publicDir, { recursive: true });

      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${meta.siteUrl}/sitemap.xml\n`;
      fs.writeFileSync(path.join(publicDir, "robots.txt"), robots, "utf-8");

      const urlEntries = ROUTES.map((route) => {
        const loc = route === "/" ? `${meta.siteUrl}/` : `${meta.siteUrl}${route}`;
        const priority =
          route === "/"
            ? "1.0"
            : route === "/docs" || route === "/pricing" || route === "/download"
            ? "0.9"
            : route.startsWith("/docs/")
            ? "0.7"
            : "0.4";
        return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${meta.releasedAt}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
      }).join("\n");

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
      fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap, "utf-8");
    },
    transformIndexHtml(html) {
      return html
        .replaceAll("%SITE_URL%", meta.siteUrl)
        .replaceAll("%VERSION%", meta.version)
        .replaceAll("%PRO_PRICE%", meta.proPrice);
    },
  };
}

export default defineConfig({
  plugins: [react(), mintSeoPlugin()],
  server: {
    port: 5175,
  },
});
