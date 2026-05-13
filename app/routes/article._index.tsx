// app/routes/article._index.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import BlogSection from "components/NewBlog/BlogSection/BlogSection";

export const meta: MetaFunction = ({ location }: any) => {
  const pathname = location.pathname;
  let metaTitle =
    "Blog | Design, AI, SEO & Digital Marketing Insights | 10turtle";
  let metaDescription =
    "Explore 10turtle's blog for expert insights on web design, AI, SEO & digital marketing strategy. Stay ahead of the curve — read our latest articles today!";
  let canonicalUrl = `https://10turtle.com${pathname}`;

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
        "Digital marketing articles, AI development, tech insights, business growth, 10turtle, marketing articles, tech updates, business innovation, latest tech trends",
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
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
  ];
};

export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url);
  const domain = {
    url: url.toString(),
    domain: url.hostname,
    pathname: url.pathname,
  };
  return json({
    domain,
  });
};

export default function ArticleIndexPage() {
  return (
    <div>
      {/* <Header2 /> */}
      <h1 style={{ display: "none" }}>
        Expert Insights on Design, AI & Digital Marketing
      </h1>
      <div className='how-work-section'>
        <BlogSection />
        <Footer1 />
      </div>
    </div>
  );
}
