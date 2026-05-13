import { MetaFunction } from "@remix-run/node";
import { useNavigate } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import Work from "components/Work/Work";
import WorkHomeVideo from "components/Work/WorkHomeVideo/WorkHomeVideo";
import React, { useEffect } from "react";

export const meta: MetaFunction = ({ location }) => {
  const pathname = location.pathname;
  const canonicalUrl = `https://10turtle.com${pathname}`;
  return [
    { title: "Our Work | 10turtle" },
    { name: "title", content: "Our Work | 10turtle" },
    {
      name: "description",
      content:
        "Explore the impactful work we've done at 10turtle, showcasing our success stories.",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    { property: "og:title", content: "Our Work | 10turtle" },
    {
      property: "og:description",
      content:
        "Explore the impactful work we've done at 10turtle, showcasing our success stories.",
    },
    { name: "twitter:title", content: "Our Work | 10turtle" },
    {
      name: "twitter:description",
      content:
        "Explore the impactful work we've done at 10turtle, showcasing our success stories.",
    },
  ];
};

export default function CatIndex() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/work", { replace: true });
  }, []);
  return (
    <>
      {/* <Header2 /> */}
      <WorkHomeVideo />
      <div className="how-work-section">
        <Work />
        <Footer1 />
      </div>
    </>
  );
}
