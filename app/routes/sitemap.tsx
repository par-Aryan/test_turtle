// app/routes/sitemap.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import SitemapCom from "components/SitemapCom/SitemapCom";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Sitemap | All Pages at 10turtle" },
    { name: "title", content: "Sitemap | All Pages at 10turtle" },
    {
      name: "description",
      content:
        "Browse 10turtle's full sitemap — find every service, article, and resource page quickly. Design, AI, web development, SEO and more — explore everything today!",
    },
    {
      name: "keywords",
      content:
        "sitemap, 10turtle, website structure, navigation, web pages, design services, creative design solutions, 10turtle sitemap",
    },
    { property: "og:title", content: "Sitemap | All Pages at 10turtle" },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/sitemap.png" },
    {
      property: "og:description",
      content:
        "Browse 10turtle's full sitemap — find every service, article, and resource page quickly. Design, AI, web development, SEO and more — explore everything today!",
    },
    { name: "twitter:title", content: "Sitemap | All Pages at 10turtle" },
    {
      name: "twitter:description",
      content:
        "Browse 10turtle's full sitemap — find every service, article, and resource page quickly. Design, AI, web development, SEO and more — explore everything today!",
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

export default function SitemapPage() {
  return (
    <>
      {/* <Header2 /> */}
      <SitemapCom />
      <Footer1 />
    </>
  );
}

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in SitemapPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
