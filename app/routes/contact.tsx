// app/routes/contact.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import ContactUs1 from "components/Contact/ContactUs1";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  // const canonicalUrl = `https://10turtle.com${pathname}`;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "Contact 10turtle | Get Expert Design, AI & Web Support" },
    {
      name: "description",
      content:
        "Have a project in mind? Contact 10turtle's expert team in design, AI, development & digital marketing. Let's build something amazing — reach out today!",
    },
    {
      property: "og:title",
      content: "Contact 10turtle | Get Expert Design, AI & Web Support",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/contact.png" },
    {
      property: "og:description",
      content:
        "Have a project in mind? Contact 10turtle's expert team in design, AI, development & digital marketing. Let's build something amazing — reach out today!",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      name: "twitter:title",
      content: "Contact 10turtle | Get Expert Design, AI & Web Support",
    },
    {
      name: "twitter:description",
      content:
        "Have a project in mind? Contact 10turtle's expert team in design, AI, development & digital marketing. Let's build something amazing — reach out today!",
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

export default function Contact() {
  return (
    <>
      <div>
        {/* <Header2 /> */}
        <div className="how-work-section">
          <ContactUs1 />
          <Footer1 />
        </div>
      </div>
    </>
  );
}
