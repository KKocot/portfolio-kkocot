import type { APIRoute } from "astro";

const PAGES = ["/", "/pl/"] as const;

const ALTERNATES = [
  { hreflang: "en", path: "/" },
  { hreflang: "pl", path: "/pl/" },
  { hreflang: "x-default", path: "/" },
] as const;

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error(
      "sitemap.xml: `site` is not configured in astro.config.mjs",
    );
  }

  const alternates = ALTERNATES.map(
    ({ hreflang, path }) =>
      `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${new URL(path, site).href}"/>`,
  ).join("\n");

  const urls = PAGES.map(
    (path) =>
      `  <url>\n    <loc>${new URL(path, site).href}</loc>\n${alternates}\n  </url>`,
  ).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
