// app/routes/terms-and-conditions.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import TrustSec from "components/TrustSec/TrustSec";
import TurtleDemo from "components/TrustSec/TurtleDemo";
import { useEffect, useState } from "react";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Trust & Security | How 10turtle Protects Your Data & Projects" },
    {
      name: "title",
      content: "Trust & Security | How 10turtle Protects Your Data & Projects",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/trust-security.png",
    },
    {
      name: "description",
      content:
        "10turtle is ISO 27001, SOC 2, GDPR and CCPA compliant. Learn how we protect your data, intellectual property and project information — read our policy today.",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content: "Trust & Security | How 10turtle Protects Your Data & Projects",
    },
    {
      property: "og:description",
      content:
        "10turtle is ISO 27001, SOC 2, GDPR and CCPA compliant. Learn how we protect your data, intellectual property and project information — read our policy today.",
    },
    {
      name: "twitter:title",
      content: "Trust & Security | How 10turtle Protects Your Data & Projects",
    },
    {
      name: "twitter:description",
      content:
        "10turtle is ISO 27001, SOC 2, GDPR and CCPA compliant. Learn how we protect your data, intellectual property and project information — read our policy today.",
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

export default function TrustSecurity() {
  return (
    <>
      <ClientOnly>
        <TrustSec />
      </ClientOnly>
      <TurtleDemo />
      <Footer1 />
    </>
  );
}

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in TrustSecurity:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
