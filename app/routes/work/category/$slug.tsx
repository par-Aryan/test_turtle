// app/routes/work/category.$url.tsx
import type { MetaFunction } from "@remix-run/node";
import { useNavigate, useParams } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import Work from "components/Work/Work";
import Work2 from "components/Work/Work2";
import WorkHomeVideo from "components/Work/WorkHomeVideo/WorkHomeVideo";
import { useEffect } from "react";

export const meta: MetaFunction = ({ params, location }) => {
  const pathname = location.pathname;
  const canonicalUrl = `https://10turtle.com${pathname}`;
  const url = params.slug;
  const title =
    url === "application"
      ? "Application Development Portfolio - 10turtle | Global Brand Agency"
      : url === "graphics"
      ? "Graphic Design Portfolio - 10turtle | Expert Brand Visuals"
      : "Website Design Portfolio - 10turtle | Leading Digital Solutions";
  const baseDescription =
    "Explore our innovative solutions and exceptional designs that empower global brands.";
  const description =
    url === "application"
      ? `Discover how 10turtle transforms ideas into robust applications. ${baseDescription}`
      : url === "graphics"
      ? `View 10turtle's creative graphic designs that captivate and communicate effectively. ${baseDescription}`
      : `See how 10turtle's bespoke website designs enhance user experience and brand presence. ${baseDescription}`;

  return [
    { title },
    { name: "title", content: title },
    { property: "og:title", content: title },
    { name: "description", content: description },
    { property: "og:description", content: description },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function WorkCategoryPage() {
  const { slug } = useParams();
  //   console.log("URL param:", slug);
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/work", { replace: true });
  }, []);

  return (
    <>
      {/* <Header2 /> */}
      <WorkHomeVideo />
      <div className="how-work-section">
        <Work2 />
        <Footer1 />
      </div>
    </>
  );
}

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in WorkCategoryPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
