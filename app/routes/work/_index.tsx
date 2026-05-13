import { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json, useNavigate } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import Work from "components/Work/Work";
import WorkHomeVideo from "components/Work/WorkHomeVideo/WorkHomeVideo";
import React, { useEffect, useState } from "react";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  // const canonicalUrl = data?.domain?.domain
  //   ? `https://${data?.domain?.domain}${pathname}`
  //   : `https://10turtle.com${pathname}`;
  let canonicalUrl = `https://10turtle.com${pathname}${location.search}`;
  return [
    {
      title: "Our Work | Design, Development & Marketing Portfolio | 10turtle",
    },
    {
      name: "title",
      content:
        "Our Work | Design, Development & Marketing Portfolio | 10turtle",
    },
    {
      name: "description",
      content:
        "Explore 10turtle's portfolio of design, web development, AI and marketing projects. See what we've built for brands worldwide — browse our work today!",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: `https://10turtle.com${pathname}`,
    },
    { property: "og:image", content: "https://10turtle.com/ogimg/work.png" },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content:
        "Our Work | Design, Development & Marketing Portfolio | 10turtle",
    },
    {
      property: "og:description",
      content:
        "Explore 10turtle's portfolio of design, web development, AI and marketing projects. See what we've built for brands worldwide — browse our work today!",
    },
    {
      name: "twitter:title",
      content:
        "Our Work | Design, Development & Marketing Portfolio | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Explore 10turtle's portfolio of design, web development, AI and marketing projects. See what we've built for brands worldwide — browse our work today!",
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

export default function WorkIndex() {
  return (
    <>
      {/* <Header2 /> */}
      <WorkHomeVideo />
      <div className="how-work-section">
        {/* <ClientOnly> */}
        <Work />
        {/* </ClientOnly> */}
        {/* <Footer1 /> */}
      </div>
    </>
  );
}
