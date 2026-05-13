// app/routes/news.tsx
import { json, LoaderFunction, MetaFunction, redirect } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import BlogSection from "components/NewBlog/BlogSection/BlogSection";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const searchParams = new URLSearchParams(location.search);
  const category = searchParams.get("category");
  const subcategory = searchParams.get("subcategory");
  let metaTitle = "Blog | Digital Marketing & Tech Insights | 10turtle";
  let metaDescription =
    "Stay updated with the latest digital marketing, AI, and tech insights from 10turtle. Learn and grow your business!";
  let canonicalUrl = `https://10turtle.com${pathname}${location.search}`;

  if (category && subcategory) {
    metaTitle = `${capitalize(category)} - ${capitalize(
      subcategory,
    )} | 10turtle Blog - Latest Insights and Trends`;
    metaDescription = `Read insightful articles and updates about ${capitalize(
      category,
    )} and ${capitalize(
      subcategory,
    )} on the 10turtle Blog. Stay informed with the latest trends and advancements in ${capitalize(
      category,
    )}.`;
  } else if (category) {
    metaTitle = `${capitalize(
      category,
    )} | 10turtle Blog - Digital Marketing & Tech`;
    metaDescription = `Read insightful articles and updates about ${capitalize(
      category,
    )} on the 10turtle Blog. Stay informed with the latest trends and advancements in ${capitalize(
      category,
    )}.`;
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
      href: `https://10turtle.com${pathname}${location.search}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en-AE",
      href: `https://10turtle.ae${pathname}${location.search}`,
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

export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url);
  const category = url.searchParams.get("category");
  const subcategory = url.searchParams.get("subcategory");

  // Redirect to new URL structure if both category and subcategory are present
  if (category && subcategory) {
    return redirect(`/article/${category}/${subcategory}`);
  }

  // Redirect /blog to /article
  if (!category && !subcategory) {
    return redirect("/article");
  }

  const domain = {
    url: url.toString(),
    domain: url.hostname,
    pathname: url.pathname,
  };
  return json({
    domain,
  });
};

export default function BlogPage() {
  return (
    <div>
      {/* <Header2 /> */}
      <h1 style={{ display: "none" }}>Blogs</h1>
      <div className="how-work-section">
        <BlogSection />
        <Footer1 />
      </div>
    </div>
  );
}
