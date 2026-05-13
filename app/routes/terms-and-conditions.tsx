// app/routes/terms-and-conditions.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import TermsService from "components/PrivacyPolicy/TermsService";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Terms and Conditions | 10turtle's Service Agreement" },
    {
      name: "title",
      content: "Terms and Conditions | 10turtle's Service Agreement",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/terms-and-conditions.png",
    },
    {
      name: "description",
      content:
        "Read 10turtle's full terms and conditions — your rights, obligations and service agreement details. Transparency and trust at every step — read our terms today.",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content: "Terms and Conditions | 10turtle's Service Agreement",
    },
    {
      property: "og:description",
      content:
        "Read 10turtle's full terms and conditions — your rights, obligations and service agreement details. Transparency and trust at every step — read our terms today.",
    },
    {
      name: "twitter:title",
      content: "Terms and Conditions | 10turtle's Service Agreement",
    },
    {
      name: "twitter:description",
      content:
        "Read 10turtle's full terms and conditions — your rights, obligations and service agreement details. Transparency and trust at every step — read our terms today.",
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

export default function TermsAndConditionsPage() {
  return (
    <>
      {/* <Header2 /> */}
      <TermsService />
      <Footer1 />
    </>
  );
}

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in TermsAndConditionsPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
