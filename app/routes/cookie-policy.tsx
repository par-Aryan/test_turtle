// app/routes/cookie-policy.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import CookiePolicy from "components/PrivacyPolicy/CookiePolicy";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Cookie Policy | 10turtle — How We Use Cookies" },
    { name: "title", content: "Cookie Policy | 10turtle — How We Use Cookies" },
    {
      name: "description",
      content:
        "Understand how 10turtle uses cookies to improve your browsing experience. Read our full cookie policy for details on data usage, preferences and your rights.",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content: "Cookie Policy | 10turtle — How We Use Cookies",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/cookie-policy.png",
    },
    {
      property: "og:description",
      content:
        "Understand how 10turtle uses cookies to improve your browsing experience. Read our full cookie policy for details on data usage, preferences and your rights.",
    },
    {
      name: "twitter:title",
      content: "Cookie Policy | 10turtle — How We Use Cookies",
    },
    {
      name: "twitter:description",
      content:
        "Understand how 10turtle uses cookies to improve your browsing experience. Read our full cookie policy for details on data usage, preferences and your rights.",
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
export default function CookiePolicyPage() {
  return (
    <>
      {/* <Header2 /> */}
      <CookiePolicy />
      <Footer1 />
    </>
  );
}

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in CookiePolicyPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
