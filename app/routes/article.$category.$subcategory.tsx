// app/routes/article.$category.$subcategory.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import BlogSection from "components/NewBlog/BlogSection/BlogSection";
import articleSeoData from "../../data/articleurl.json";

type ArticleSeoEntry = {
  urlpath: string;
  suggested_meta_title: string;
  suggested_meta_des: string;
  suggested_h1: string;
};

const articleSeoEntries = articleSeoData as ArticleSeoEntry[];

function normalizePath(path: string): string {
  const sanitizedPath = path?.trim() || "";
  if (!sanitizedPath) return "/";
  return sanitizedPath.replace(/\/+$/, "") || "/";
}

function getSeoEntryByPath(pathname: string): ArticleSeoEntry | undefined {
  const normalizedPathname = normalizePath(pathname);
  return articleSeoEntries.find(
    (entry) => normalizePath(entry.urlpath) === normalizedPathname,
  );
}

export const meta: MetaFunction = ({ params, location }: any) => {
  const { category, subcategory } = params;
  const pathname = location.pathname;
  const seoEntry = getSeoEntryByPath(pathname);

  let metaTitle = "Blog | Digital Marketing & Tech Insights | 10turtle";
  let metaDescription =
    "Stay updated with the latest digital marketing, AI, and tech insights from 10turtle. Learn and grow your business!";
  let canonicalUrl = `https://10turtle.com${pathname}`;

  if (category && subcategory) {
    metaTitle = `${capitalize(category)} - ${capitalize(
      subcategory,
    )} | 10turtle Blog - Latest Trends`;
    metaDescription = `Read insightful articles and updates about ${capitalize(
      category,
    )} and ${capitalize(subcategory)} on the 10turtle Blog.`;
  } else if (category) {
    metaTitle = `${capitalize(
      category,
    )} | 10turtle Blog - Digital Marketing & Tech`;
    metaDescription = `Read insightful articles and updates about ${capitalize(
      category,
    )} on the 10turtle Blog.`;
  }

  if (seoEntry) {
    metaTitle = seoEntry.suggested_meta_title;
    metaDescription = seoEntry.suggested_meta_des;
  }

  return [
    { title: metaTitle },
    {
      name: "description",
      content: metaDescription,
    },
    {
      property: "og:title",
      content: metaTitle,
    },
    {
      property: "og:description",
      content: metaDescription,
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/blog.png" },
    {
      name: "keywords",
      content:
        "Digital marketing blog, AI development, tech insights, business growth, 10turtle, marketing blog, tech updates, business innovation, latest tech trends",
    },
    {
      name: "twitter:title",
      content: metaTitle,
    },
    {
      name: "twitter:description",
      content: metaDescription,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: `https://10turtle.com${pathname}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en-AE",
      href: `https://10turtle.ae${pathname}`,
    },
    // Adding robots meta tag to control indexing and crawling
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
  ];
};

function capitalize(str: string): string {
  if (!str) return "";
  return str
    .split("-")
    .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export const loader: LoaderFunction = async ({ request, params }) => {
  const { category, subcategory } = params;
  const url = new URL(request.url);
  const seoEntry = getSeoEntryByPath(url.pathname);
  const domain = {
    url: url.toString(),
    domain: url.hostname,
    pathname: url.pathname,
  };
  return json({
    domain,
    category,
    subcategory,
    seoEntry,
  });
};

export default function ArticlePage() {
  const { seoEntry, category, subcategory } = useLoaderData<typeof loader>();
  const fallbackH1 = `${capitalize(category || "")} ${capitalize(
    subcategory || "",
  )} Articles`
    .replace(/\s+/g, " ")
    .trim();

  return (
    <div>
      {/* <Header2 /> */}
      <h1 style={{ display: "none" }}>
        {seoEntry?.suggested_h1 || fallbackH1}
      </h1>
      <div className="how-work-section">
        <BlogSection />
        <Footer1 />
      </div>
    </div>
  );
}
