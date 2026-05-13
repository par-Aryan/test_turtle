import { MetaFunction } from "@remix-run/node";
import {
  json,
  Link,
  redirect,
  useLoaderData,
  useLocation,
  useParams,
} from "@remix-run/react";
import axios from "axios";
import Footer1 from "components/Footer/Footer1";
import ServiceDetails from "components/Services/ServiceDetail/ServiceDetails";
// import { useLenisScroll } from "hooks/useLenisScroll.ts";
import { useEffect, useState } from "react";
import { getTokenFromRequest, handleGuestLoginServer } from "utils/authUtils";
import data from "../../../../../data/titleUrls.json";
import redirectConfig from "../../../../../data/redirect.json";

export const meta: MetaFunction = ({ data, location }: any) => {
  // console.log("Meta Data:", data.data);
  const pathname = location.pathname;
  const pathnameae = `https://10turtle.ae/service/${data?.responseData?.ae_dupe?.subCategoryId?.mainCategoryId?.titleUrl}/${data?.responseData?.ae_dupe?.subCategoryId?.titleUrl}/${data?.responseData?.ae_dupe?.serviceId?.titleUrl}`;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  const title =
    data?.responseData?.serviceId?.metaTag || "Latest Services | 10turtle";
  const description =
    data?.responseData?.serviceId?.metaDescription ||
    "Stay updated with the latest Services and announcements from 10turtle.";
  const img =
    `${process.env.PUBLIC_IMAGE_URL}/${data?.responseData?.serviceId?.bannerImage}` ||
    "https://10turtle.com/ogimg.png";
  const keywords =
    data?.responseData?.serviceId?.keyWord ||
    "graphic design, branding, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts";

  const faqSchema = data?.responseData?.faq[0]?.questionList?.map(
    (faq: any) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    }),
  );

  const faqSchemaScript: any = faqSchema?.length
    ? {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqSchema,
        },
      }
    : null;
  return [
    { title: title },
    {
      name: "description",
      content: description,
    },
    { property: "og:title", content: title },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: img },
    {
      property: "og:description",
      content: description,
    },
    {
      name: "keywords",
      content: keywords,
    },
    { name: "twitter:title", content: title },
    {
      name: "twitter:description",
      content: description,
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
      href: `${pathnameae}`,
    },
    faqSchemaScript,
  ];
};

export async function loader({ request, params }: any) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  console.log("=== SERVICE DETAIL REDIRECT DEBUG ===");
  console.log("Request URL:", request.url);
  console.log("Pathname:", pathname);

  // Check if the current pathname exists in the redirect mapping
  const redirectUrl = redirectConfig[pathname as keyof typeof redirectConfig];

  if (redirectUrl) {
    console.log(
      "✅ REDIRECT FOUND IN SERVICE DETAIL:",
      pathname,
      "->",
      redirectUrl,
    );
    return redirect(redirectUrl, {
      status: 301,
      headers: {
        "Cache-Control": "public, max-age=31536000",
      },
    });
  }

  const { mainserviceId, subserviceId, detailId } = params;

  console.log("Service detail params:", {
    mainserviceId,
    subserviceId,
    detailId,
  });

  const detailKey = detailId as keyof typeof data;
  const expectedUrl = data[detailKey];

  // Only redirect if URL needs correction
  if (expectedUrl && expectedUrl !== detailId) {
    console.log(
      "🔄 Redirecting due to URL correction:",
      detailId,
      "->",
      expectedUrl,
    );
    return redirect(
      `/service/${mainserviceId}/${subserviceId}/${expectedUrl}`,
      {
        status: 301, // Permanent redirect
        headers: {
          "Cache-Control": "no-cache, no-store, must-revalidate",
          Pragma: "no-cache",
          Expires: "0",
        },
      },
    );
  }

  try {
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };

    // Try to fetch the data first
    // Get token from request cookies
    let token = getTokenFromRequest(request);

    // If no token, you might return a specific response or handle it differently
    if (!token) {
      token = await handleGuestLoginServer();
    }

    const config = {
      headers: {
        Authorization: `${token || ""}`, // Use token if available
        "Content-Type": "application/json",
      },
    };

    const response = await axios.get(
      `${process.env.VITE_BASE_URL}/gig/?title=${detailId}`,
      config,
    );
    const responseData = response.data;
    if (response.data) {
      const { titleUrl: mainTitleUrl } =
        responseData.subCategoryId.mainCategoryId; // Main service titleUrl
      const subService = responseData.subCategoryId;
      // console.log(
      //   "2222222222222222",
      //   mainTitleUrl !== mainserviceId && subService.titleUrl !== subserviceId
      // );

      // Check if main service titleUrl matches mainserviceId
      if (
        mainTitleUrl !== mainserviceId ||
        subService.titleUrl !== subserviceId
      ) {
        console.log(
          "Main service titleUrl mismatch:",
          mainTitleUrl,
          "vs",
          mainserviceId,
        );
        return redirect("/404");
      }

      // Check if subservice titleUrl matches subserviceId

      // If both match, return the data
      console.log("URL validation successful");
      return json({ responseData, domain });
    } else {
      console.log("Invalid response structure");
      return redirect("/404");
    }
    // return json(response.data);
  } catch (error) {
    console.error("Error fetching gig data:", error);

    // If API call fails, this might be an old URL that needs redirecting
    // The redirect check at the top should have caught it, but let's double-check
    console.log("API call failed, pathname was:", pathname);

    // Check again if this URL should be redirected (maybe we missed it)
    const fallbackRedirectUrl =
      redirectConfig[pathname as keyof typeof redirectConfig];
    if (fallbackRedirectUrl) {
      console.log(
        "🔄 Fallback redirect found:",
        pathname,
        "->",
        fallbackRedirectUrl,
      );
      return redirect(fallbackRedirectUrl, {
        status: 301,
        headers: {
          "Cache-Control": "public, max-age=31536000",
        },
      });
    }

    return redirect("/404");
  }
}

function ClientOnly({ children, fallback = null }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? children : fallback;
}

export default function SubGigDetailPage() {
  //   const { mainserviceId, subserviceId, detailId } = useParams();

  const gigDataDetail: any = useLoaderData();
  console.log("gigDataDetail:", gigDataDetail.responseData);

  // const { scrollTo } = useLenisScroll({
  //   duration: 1.5,
  //   easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
  //   wheelMultiplier: 0.8,
  // });

  return (
    <>
      {/* <div style={{ marginTop: "180px" }}> */}
      {/* <h1>Detail Page: {detailId}</h1>
      <p>For Sub Service: {subserviceId}</p>
      <p>Part of Main Service: {mainserviceId}</p> */}
      {/* Your detail page content */}

      {/* <Link to="/service/graphics-design/logo-design">
        <button style={{ marginLeft: "20px" }}>Back</button>
      </Link> */}
      {/* </div> */}

      {/* <ClientOnly> */}
      <ServiceDetails gigDataDetail={gigDataDetail.responseData} />
      {/* </ClientOnly> */}
      <ClientOnly>
        <Footer1 />
      </ClientOnly>
    </>
  );
}

// export const links = () => [
//   {
//     rel: "stylesheet",
//     href:
//       "data:text/css;charset=utf-8," +
//       encodeURIComponent(`
//       html {
//         scroll-behavior: auto !important;
//       }

//       body {
//         overflow-x: hidden;
//       }

//       .lenis.lenis-smooth {
//         scroll-behavior: auto !important;
//       }

//       .lenis.lenis-smooth [data-lenis-prevent] {
//         overscroll-behavior: contain;
//       }
//     `),
//   },
// ];
