import { LoaderFunction } from "@remix-run/node";
import { getAllPages } from "../../utils/getAllPages";

export let loader: LoaderFunction = async () => {
  try {
    // Fetch all your dynamic routes, this could be your blog posts, product pages, etc.
    const pages = await getAllPages();
    const currentDate = new Date().toISOString();
    // Get BASE_URL from environment or use default
    const baseUrl = process.env.BASE_URL || "https://10turtle.com";

    // Function to escape XML special characters
    const escapeXml = (str: string) => {
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
    };

    // Construct the sitemap content
    const urlSet = pages
      .map((page: any) => {
        const escapedUrl = escapeXml(page.url);
        return `
      <url>
        <loc>${baseUrl}${escapedUrl}</loc>
        <lastmod>${new Date(currentDate).toISOString()}</lastmod>
        <priority>${page.priority || 0.8}</priority>
      </url>
    `;
      })
      .join("");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
      ${urlSet}
    </urlset>`;
    console.log(`Generated sitemap with ${pages.length} pages`);

    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        // "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Error generating sitemap:", error);

    // Return a minimal sitemap in case of error
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>${process.env.BASE_URL || "https://10turtle.com"}/</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
      </url>
    </urlset>`;

    return new Response(fallbackSitemap, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  }
};
