// app/routes/about.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import About from "components/About/About";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import { useEffect, useState } from "react";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "About 10turtle | Award-Winning Design, AI & Web Agency" },
    {
      name: "description",
      content:
        "Learn about 10turtle's mission, values & the expert team delivering innovative design, AI & digital solutions worldwide. Discover who we are — get in touch!",
    },
    {
      property: "og:title",
      content: "About 10turtle | Award-Winning Design, AI & Web Agency",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/about.png" },
    {
      property: "og:description",
      content:
        "Learn about 10turtle's mission, values & the expert team delivering innovative design, AI & digital solutions worldwide. Discover who we are — get in touch!",
    },
    {
      name: "keywords",
      content:
        "About 10turtle, graphic design agency, creative agency, innovative design, branding experts, design solutions, professional graphic designers, digital marketing, custom branding",
    },
    {
      name: "twitter:title",
      content: "About 10turtle | Award-Winning Design, AI & Web Agency",
    },
    {
      name: "twitter:description",
      content:
        "Learn about 10turtle's mission, values & the expert team delivering innovative design, AI & digital solutions worldwide. Discover who we are — get in touch!",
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

function ClientOnly({ children, fallback = null }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? children : fallback;
}

export default function AboutPage() {
  return (
    <>
      <div>
        {/* <Header2 /> */}
        <h1 style={{ display: "none" }}>About 10turtle — Who We Are</h1>
        <div className="how-work-section">
          <ClientOnly>
            <About />
          </ClientOnly>
          <Footer1 />
        </div>
      </div>
    </>
  );
}
