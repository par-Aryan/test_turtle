import { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json, useParams } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Work from "components/Work/Work";
import WorkHomeVideo from "components/Work/WorkHomeVideo/WorkHomeVideo";
import React from "react";

export const meta: MetaFunction = ({ location, params }: any) => {
  const pathname = location.pathname;
  const pageNumber = params.pageNumber;
  const canonicalUrl = `https://10turtle.com${pathname}${location.search}`;

  return [
    { title: `Our Work | 10turtle` },
    { name: "title", content: `Our Work | 10turtle` },
    {
      name: "description",
      content:
        "Explore 10turtle's portfolio of successful projects. See our digital transformations and creative solutions—get inspired today!",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: canonicalUrl,
    },
    { property: "og:image", content: "https://10turtle.com/ogimg/work.png" },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content: `Our Work | 10turtle`,
    },
    {
      property: "og:description",
      content:
        "Explore 10turtle's portfolio of successful projects. See our digital transformations and creative solutions—get inspired today!",
    },
    {
      name: "twitter:title",
      content: `Our Work | 10turtle`,
    },
    {
      name: "twitter:description",
      content:
        "Explore 10turtle's portfolio of successful projects. See our digital transformations and creative solutions—get inspired today!",
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: `https://10turtle.com/work/page/${pageNumber}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en-AE",
      href: `https://10turtle.ae/work/page/${pageNumber}`,
    },
  ];
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const url = new URL(request.url);
  const pageNumber = parseInt(params.pageNumber || "1", 10);

  // Validate page number
  if (isNaN(pageNumber) || pageNumber < 1) {
    throw new Response("Invalid page number", { status: 404 });
  }

  const domain = {
    url: url.toString(),
    domain: url.hostname,
    pathname: url.pathname,
    pageNumber,
  };

  return json({
    domain,
  });
};

export default function WorkPageNumber() {
  return (
    <>
      <WorkHomeVideo />
      <div className="how-work-section">
        <Work />
      </div>
    </>
  );
}
