import { LoaderFunction } from "@remix-run/node";
import { json, MetaFunction } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import ManageShedule from "components/WhyTurtleCom/ManageShedule";
import Ondemand from "components/WhyTurtleCom/Ondemand";
import TestimonialMarquee from "components/WhyTurtleCom/TestimonialMarquee";
import TopHomeBanner from "components/WhyTurtleCom/TopHomeBanner";
import { useEffect, useState } from "react";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;

  // Update title and description to match the "Why 10turtle" page
  const pageTitle =
    "Why Choose 10turtle | 50% Repeat Buyers, 5-Star Rated Digital Agency";
  const pageDescription =
    "10turtle is a 5-star rated digital agency with a 30-min response time, unlimited revisions and 30-day money-back guarantee. Discover why clients return!";

  return [
    { title: `${pageTitle} | 10turtle` },
    {
      name: "description",
      content: pageDescription,
    },
    { property: "og:title", content: `${pageTitle} | 10turtle` },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/whyturtle.png",
    },
    {
      property: "og:description",
      content: pageDescription,
    },
    {
      name: "keywords",
      content:
        "Why choose 10turtle, graphic design agency, branding services, innovative design agency, creative design solutions, logo design, professional graphic designers, visual design experts, custom branding",
    },
    { name: "twitter:title", content: `${pageTitle} | 10turtle` },
    {
      name: "twitter:description",
      content: pageDescription,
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

function ClientOnly({ children, fallback = null }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? children : fallback;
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

export default function Whyturtle() {
  return (
    <>
      {/* <Header2 /> */}
      <TopHomeBanner />
      <ClientOnly>
        <TestimonialMarquee />
      </ClientOnly>
      {/* <Ondemand /> */}
      <ManageShedule />

      <Footer1 />
    </>
  );
}
