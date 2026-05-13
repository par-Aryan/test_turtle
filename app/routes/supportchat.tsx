import React, { useEffect, useState } from "react";
import axios from "axios";
import Header2 from "components/Header/Header2";
import ChatMain from "components/Chat/ChatMain/ChatMain";
import { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    {
      title:
        "10turtle | AI-Powered Design, Web Development, SEO & Software Agency",
    },
    {
      name: "title",
      content:
        "10turtle | AI-Powered Design, Web Development, SEO & Software Agency",
    },
    {
      name: "robots",
      content: "noindex, nofollow",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/terms-and-conditions.png",
    },
    {
      name: "description",
      content:
        "Chat with 10turtle's support team for help with design, AI, web development, SEO and software services. We respond within 30 minutes — reach out today!",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      property: "og:title",
      content:
        "10turtle | AI-Powered Design, Web Development, SEO & Software Agency",
    },
    {
      property: "og:description",
      content:
        "Chat with 10turtle's support team for help with design, AI, web development, SEO and software services. We respond within 30 minutes — reach out today!",
    },
    {
      name: "twitter:title",
      content:
        "10turtle | AI-Powered Design, Web Development, SEO & Software Agency",
    },
    {
      name: "twitter:description",
      content:
        "Chat with 10turtle's support team for help with design, AI, web development, SEO and software services. We respond within 30 minutes — reach out today!",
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

export default function Supportchat() {
  return (
    <>
      <div className="containerAnimationMain">
        {/* <Header2 /> */}
        <ClientOnly>
          <ChatMain />
        </ClientOnly>
      </div>
    </>
  );
}
