// app/routes/search.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Search from "components/Search/Search";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Search | Find Design, AI, Web & SEO Services | 10turtle" },
    {
      name: "title",
      content: "Search | Find Design, AI, Web & SEO Services | 10turtle",
    },
    {
      name: "description",
      content:
        "Search 10turtle's complete range of design, AI, web development & digital marketing services. Find the right solution and get started on your project today!",
    },
    {
      name: "keywords",
      content:
        "search, 10turtle, search results, find services, design services, graphic design, branding, creative solutions, 10turtle website search",
    },
    {
      property: "og:title",
      content: "Search | Find Design, AI, Web & SEO Services | 10turtle",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/search.png" },
    {
      property: "og:description",
      content:
        "Search 10turtle's complete range of design, AI, web development & digital marketing services. Find the right solution and get started on your project today!",
    },
    {
      name: "twitter:title",
      content: "Search | Find Design, AI, Web & SEO Services | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Search 10turtle's complete range of design, AI, web development & digital marketing services. Find the right solution and get started on your project today!",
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

export default function SearchPage() {
  return (
    <>
      <Search />
      <Footer1 />
    </>
  );
}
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

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in SearchPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
