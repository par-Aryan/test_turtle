// app/routes/contact.tsx
import { json, LoaderFunction, MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import GrowthPartnerForm from "components/HomePageNew/GrowthPartner/GrowthPartnerForm";
import GrowthPartnerPage from "components/HomePageNew/GrowthPartner/GrowthPartnerPage";
import { useEffect, useState } from "react";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    {
      title:
        "Growth Partner Program | Partner With 10turtle & Scale Your Business",
    },
    {
      name: "description",
      content:
        "Join 10turtle's Growth Partner Program. Unlock exclusive resources, referral benefits & co-growth opportunities for agencies and freelancers — apply now!",
    },
    {
      property: "og:title",
      content:
        "Growth Partner Program | Partner With 10turtle & Scale Your Business",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    // { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/growthpartner.png",
    },
    {
      property: "og:description",
      content:
        "Join 10turtle's Growth Partner Program. Unlock exclusive resources, referral benefits & co-growth opportunities for agencies and freelancers — apply now!",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      name: "twitter:title",
      content:
        "Growth Partner Program | Partner With 10turtle & Scale Your Business",
    },
    {
      name: "twitter:description",
      content:
        "Join 10turtle's Growth Partner Program. Unlock exclusive resources, referral benefits & co-growth opportunities for agencies and freelancers — apply now!",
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
export default function Growthpartner() {
  return (
    <>
      <div>
        {/* <Header2 /> */}
        <div className="how-work-section">
          <GrowthPartnerPage />
          <ClientOnly>
            <GrowthPartnerForm />
          </ClientOnly>
          <Footer1 />
        </div>
      </div>
    </>
  );
}
