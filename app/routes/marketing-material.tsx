import type { MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import MarketingMaterial from "components/MarketingMaterial/MarketingMaterial";

export const meta: MetaFunction = () => {
  return [
    {
      title:
        "Marketing Material Design | Brochures, Catalogs & Presentations | 10turtle",
    },
    {
      name: "description",
      content:
        "10turtle designs professional marketing materials — brochures, catalogs, presentations, flyers & more. Make your brand stand out — get a free quote today!",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://10turtle.com/marketing-material",
    },
    {
      name: "keywords",
      content:
        "Marketing Material Design, Brochure Design, Catalog Design, Presentation Design, Flyer Design, Print Design, Graphic Design, 10turtle",
    },
    // Open Graph
    {
      property: "og:title",
      content:
        "Marketing Material Design | Brochures, Catalogs & Presentations | 10turtle",
    },
    {
      property: "og:description",
      content:
        "10turtle designs professional marketing materials — brochures, catalogs, presentations, flyers & more. Make your brand stand out — get a free quote today!",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/marketing-material" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content:
        "Marketing Material Design | Brochures, Catalogs & Presentations | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "10turtle designs professional marketing materials — brochures, catalogs, presentations, flyers & more. Make your brand stand out — get a free quote today!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function MarketingMaterialPage() {
  return (
    <>
      <MarketingMaterial />
      <Footer1 />
    </>
  );
}
