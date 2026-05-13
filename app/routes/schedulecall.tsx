// app/routes/sitemap.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import SchedualCall from "components/SchedualCall/SchedualCall";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Book a Free Consultation | Schedule a Call With 10turtle" },
    {
      name: "title",
      content: "Book a Free Consultation | Schedule a Call With 10turtle",
    },
    {
      name: "description",
      content:
        "Ready to start your project? Schedule a free consultation call with 10turtle's expert team in design, AI, development & SEO. Book your free slot today!",
    },
    {
      name: "keywords",
      content:
        "Schedule Call, 10turtle, website structure, navigation, web pages, design services, creative design solutions, 10turtle Schedule Call",
    },
    {
      property: "og:title",
      content: "Book a Free Consultation | Schedule a Call With 10turtle",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/schedulecall.png",
    },
    {
      property: "og:description",
      content:
        "Ready to start your project? Schedule a free consultation call with 10turtle's expert team in design, AI, development & SEO. Book your free slot today!",
    },
    {
      name: "twitter:title",
      content: "Book a Free Consultation | Schedule a Call With 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Ready to start your project? Schedule a free consultation call with 10turtle's expert team in design, AI, development & SEO. Book your free slot today!",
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

export default function Schedulecall() {
  return (
    <>
      {/* <Header2 /> */}
      <SchedualCall />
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
  console.error("Error in SitemapPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
