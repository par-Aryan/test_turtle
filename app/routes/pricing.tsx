// app/routes/pricing.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import Pricing from "components/Pricing/Pricing";
import PricingHome from "components/PricingNew/PricingHome/PricingHome";
import { useEffect, useState } from "react";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    {
      title:
        "Pricing & Packages | Transparent Plans for Every Business | 10turtle",
    },
    {
      name: "description",
      content:
        "Explore 10turtle's transparent pricing for design, AI, development & SEO services. Find the right plan for your business goals — view our packages today!",
    },
    {
      property: "og:title",
      content:
        "Pricing & Packages | Transparent Plans for Every Business | 10turtle",
    },
    {
      property: "og:description",
      content:
        "Explore 10turtle's transparent pricing for design, AI, development & SEO services. Find the right plan for your business goals — view our packages today!",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/pricing.png" },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      name: "twitter:title",
      content:
        "Pricing & Packages | Transparent Plans for Every Business | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Explore 10turtle's transparent pricing for design, AI, development & SEO services. Find the right plan for your business goals — view our packages today!",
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
// function ClientOnly({ children, fallback = null }: any) {
//   const [isClient, setIsClient] = useState(false);

//   useEffect(() => {
//     setIsClient(true);
//   }, []);

//   return isClient ? children : fallback;
// }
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
export default function PricingPage() {
  return (
    <>
      {/* <Header2 /> */}
      {/* <ClientOnly> */}
      <Pricing />
      {/* </ClientOnly> */}
      {/* <PricingHome /> */}
      <Footer1 />
    </>
  );
}
