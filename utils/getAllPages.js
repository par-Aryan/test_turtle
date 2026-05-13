// utils/getAllPages.js

export const getAllPages = async () => {
  const currentDate = new Date().toISOString();

  // Static pages from your routes
  const staticPages = [
    { url: "", lastModified: currentDate, priority: 1.0 },
    { url: "/about", lastModified: currentDate, priority: 1.0 },
    { url: "/ai-automation", lastModified: currentDate, priority: 1.0 },
    { url: "/ai-chatbot-expert", lastModified: currentDate, priority: 1.0 },
    { url: "/article", lastModified: currentDate, priority: 1.0 },
    { url: "/contact", lastModified: currentDate, priority: 1.0 },
    { url: "/career", lastModified: currentDate, priority: 1.0 },
    { url: "/service", lastModified: currentDate, priority: 1.0 },
    { url: "/work", lastModified: currentDate, priority: 1.0 },
    { url: "/pricing", lastModified: currentDate, priority: 1.0 },
    { url: "/shopify-expert", lastModified: currentDate, priority: 1.0 },
    { url: "/wordpress-expert", lastModified: currentDate, priority: 1.0 },
    { url: "/privacy-policy", lastModified: currentDate, priority: 1.0 },
    { url: "/marketing-material", lastModified: currentDate, priority: 1.0 },
    { url: "/whyturtle", lastModified: currentDate, priority: 1.0 },
    { url: "/search", lastModified: currentDate, priority: 1.0 },
    { url: "/schedulecall", lastModified: currentDate, priority: 1.0 },
    { url: "/terms-and-conditions", lastModified: currentDate, priority: 1.0 },
    { url: "/growthpartner", lastModified: currentDate, priority: 1.0 },
    { url: "/cookie-policy", lastModified: currentDate, priority: 1.0 },
    { url: "/sitemap", lastModified: currentDate, priority: 1.0 },
    { url: "/trust-security", lastModified: currentDate, priority: 1.0 },
  ];

  try {
    // Try to fetch dynamic pages (blog posts, articles, etc.) from your API
    // Replace with your actual API endpoint
    const API_URL = process.env.VITE_BASE_URL || "https://api.10turtle.com";

    let dynamicPages = [];
    try {
      const response = await fetch(`${API_URL}/seo`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();

        // Combine all categorized pages into a single array
        dynamicPages = [
          ...(data.serviceMainCategory || []),
          ...(data.serviceSubcategory || []),
          ...(data.serviceGig || []),
          ...(data.workCasestudy || []),
          ...(data.blogCategory || []),
          ...(data.blogDetail || []),
        ];
      }
    } catch (apiError) {
      console.log(
        "Could not fetch dynamic pages, using static pages only:",
        apiError.message,
      );
    }
    // console.log([...dynamicPages, ...staticPages]);

    const allPages = [...staticPages, ...dynamicPages];
    console.log(`Generated ${allPages.length} pages for sitemap`);

    return allPages;
  } catch (error) {
    console.error("Error in getAllPages:", error);
    // Return at least static pages if there's an error
    return staticPages;
  }
};
