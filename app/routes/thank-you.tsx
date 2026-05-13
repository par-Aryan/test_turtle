// app/routes/contact.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import ThankYou from "components/Contact/ThankYou";
import Footer1 from "components/Footer/Footer1";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  // const canonicalUrl = `https://10turtle.com${pathname}`;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Thank You | 10turtle" },
    {
      name: "description",
      content:
        "Reach out to 10turtle for inquiries or support. We're here to assist you!",
    },
    { property: "og:title", content: "Thank You | 10turtle" },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/thank-you.png",
    },
    {
      property: "og:description",
      content:
        "Reach out to 10turtle for inquiries or support. We're here to assist you!",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    { name: "twitter:title", content: "Thank You | 10turtle" },
    {
      name: "twitter:description",
      content:
        "Reach out to 10turtle for inquiries or support. We're here to assist you!",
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

export default function Thanks() {
  return (
    <>
      <div>
        {/* <Header2 /> */}
        <div className="how-work-section">
          <ThankYou />
          <Footer1 />
        </div>
      </div>
    </>
  );
}
