// app/routes/privacy-policy.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import PrivacyPolicy from "components/PrivacyPolicy/PrivacyPolicy";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Privacy Policy | 10turtle — How We Protect Your Data" },
    {
      name: "title",
      content: "Privacy Policy | 10turtle — How We Protect Your Data",
    },
    {
      name: "description",
      content:
        "Learn how 10turtle collects, uses and protects your personal data. Read our full privacy policy to understand your rights and how your information is handled.",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content: "Privacy Policy | 10turtle — How We Protect Your Data",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/privacy-policy.png",
    },
    {
      property: "og:description",
      content:
        "Learn how 10turtle collects, uses and protects your personal data. Read our full privacy policy to understand your rights and how your information is handled.",
    },
    {
      name: "twitter:title",
      content: "Privacy Policy | 10turtle — How We Protect Your Data",
    },
    {
      name: "twitter:description",
      content:
        "Learn how 10turtle collects, uses and protects your personal data. Read our full privacy policy to understand your rights and how your information is handled.",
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

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* <Header2 /> */}
      <PrivacyPolicy />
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
  console.error("Error in PrivacyPolicyPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
