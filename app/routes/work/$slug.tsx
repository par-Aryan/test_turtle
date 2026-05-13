import { useLoaderData, useSearchParams } from "@remix-run/react";
import axios from "axios";
import Header2 from "components/Header/Header2";
import {
  json,
  LoaderFunctionArgs,
  MetaFunction,
  redirect,
} from "@remix-run/node";
import HomeCase from "components/WorkCaseStudy/HomeCase/HomeCase";
import OverView from "components/WorkCaseStudy/Overview/OverViewCase";
import ProSolCase from "components/WorkCaseStudy/ProblemSolutionCase/ProSolCase";
import ClientDesign from "components/WorkCaseStudy/ClientDesignCase/ClientDesignCase";
import UserFlowCase from "components/WorkCaseStudy/UserFlowCase/UserFlowCase";
import LogoCase from "components/WorkCaseStudy/LogoCase/LogoCase";
import Typographycase2 from "components/WorkCaseStudy/TypographyCase/TypographyCase2/TypographyCase2";
import ColorpaletteCase2 from "components/WorkCaseStudy/ColorpaletteCase/ColorpaletteCase2/ColorpaletteCase2";
import WireFrameCase from "components/WorkCaseStudy/WireFrameCase/WireFrameCase";
import SlidingSingleCase from "components/WorkCaseStudy/SlidingDesignCase/SlidingSingleCase";
import SliderDiv from "components/WorkCaseStudy/SliderDiv/SliderDiv";
import LetsConnect from "components/WorkCaseStudy/LetsConnect/LetsConnect";
import NextCaseStudy from "components/WorkCaseStudy/NextCaseStudy/NextCaseStudy";
import ServiceFooterSec from "components/WorkCaseStudy/ServiceFooterSec/ServiceFooterSec";
import { useEffect, useState } from "react";
import data from "../../../data/work_old_url.json";
import redirectConfig from "../../../data/redirect.json";
import Revenue from "components/WorkCaseStudy/Revenue/Revenue";
import NewcaseStudies from "components/WorkCaseStudy/NewcaseStudies/NewcaseStudies";
// import { useScreenshotPrevention } from "components/Usescreenshotprevention/Usescreenshotprevention";

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const id = url.searchParams.get("id");

  console.log("=== WORK REDIRECT DEBUG ===");
  console.log("Request URL:", request.url);
  console.log("Pathname:", pathname);

  // Check if the current pathname exists in the redirect mapping (with or without query params)
  const redirectUrl = redirectConfig[pathname as keyof typeof redirectConfig];

  if (redirectUrl) {
    console.log("✅ REDIRECT FOUND IN WORK:", pathname, "->", redirectUrl);
    return redirect(redirectUrl, {
      status: 301,
      headers: {
        "Cache-Control": "public, max-age=31536000",
      },
    });
  }

  const { slug } = params;
  // console.log("Case Study ID:", slug);
  const detailKey = `${slug}?id=${id}` as keyof typeof data;
  const expectedUrl = data[detailKey];

  if (!slug) {
    return redirect("/404");
  }
  // Only redirect if URL needs correction
  if (expectedUrl && expectedUrl !== slug) {
    return redirect(`/work/${expectedUrl}`, {
      status: 301, // Permanent redirect
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  }

  // ✅ Check if slug starts with "v2_"
  // const isV2 = slug.startsWith("v2-");

  // 👉 Decide endpoint based on slug
  // const endpoint = isV2
  //   ? `${process.env.VITE_BASE_URL}/caseStudyV2/getById/${slug}`
  //   : `${process.env.VITE_BASE_URL}/caseStudy/getById/${slug}`;

  const endpoint = `${process.env.VITE_BASE_URL}/caseStudy/getById/${slug}`;

  try {
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };
    const response = await axios.get(endpoint);

    const data = response.data;

    const isV2 = response.data?.version;
    return json({ data, domain, isV2 }); // Return data wrapped in json
  } catch (error) {
    console.error("Error fetching case study data:", error);
    return redirect("/404"); // Return an error response
  }
};

export const meta: MetaFunction<typeof loader> = ({ data, location }: any) => {
  // console.log("Meta Data:", location);
  // Fallback values if data is missing
  const defaultTitle =
    "Website Design & Development Company UAE | Graphic Design & Mobile App Development | Wix, Webflow & Shopify Developer";
  const defaultDescription =
    "10turtle offers expert website design, graphic design, and app development services in the UAE. Specialized in Wix, Webflow, and Shopify solutions.";

  // Use data from the loader to set dynamic meta tags
  const title =
    data?.data?.bannerMetaTitle || data?.data?.subtitle || defaultTitle;
  const description = data?.data?.description || defaultDescription;
  const keywords =
    data?.data?.keywords ||
    "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts";
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  const img =
    `${process.env.PUBLIC_IMAGE_URL}/${data?.data?.bannerImage}` ||
    "https://10turtle.com/ogimg.png";
  return [
    { title },
    { name: "title", content: title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:title",
      content: title,
    },
    {
      property: "og:description",
      content: description,
    },
    { property: "og:image", content: img },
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

export default function Postid() {
  // useScreenshotPrevention();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const { data, error, isV2 } = useLoaderData<{
    data: any;
    error?: string;
    isV2: any;
  }>(); // Access loader data
  // console.log("Case Study ID:", id);
  console.log("Case Study Data:", data);

  useEffect(() => {
    const html = document.documentElement;

    if (isV2) {
      html.classList.add("hide-curved-scroll");
    } else {
      html.classList.remove("hide-curved-scroll");
    }

    return () => {
      html.classList.remove("hide-curved-scroll");
    };
  }, [isV2]);

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      {/* <Header2 /> */}

      {isV2 === "V2" ? (
        <>
          <div
            className="workSec"
            style={{ background: "#000000", paddingTop: "120px" }}
          >
            <NewcaseStudies data={data} />
            <NextCaseStudy data={data} isv2={isV2} />
          </div>
        </>
      ) : (
        <>
          <div className="workSec">
            {/* <ServiceFooterSec /> */}
            <HomeCase data={data} />
            <OverView data={data} />
            <ProSolCase data={data} />
            <Revenue data={data} />
            <ClientDesign data={data} />
            <UserFlowCase data={data} />
            <LogoCase data={data} />
            <Typographycase2 data={data} />
            <ColorpaletteCase2 data={data} />
            <WireFrameCase data={data} />
            <SlidingSingleCase data={data} />
            <ClientOnly>
              <SliderDiv data={data} />
            </ClientOnly>
            <LetsConnect data={data} />
            <NextCaseStudy data={data} isv2={isV2} />
            {/* <Footer1 /> */}
          </div>
        </>
      )}
    </>
  );
}
