import { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import {
  json,
  Link,
  redirect,
  useLoaderData,
  useParams,
} from "@remix-run/react";
import axios from "axios";
import Footer1 from "components/Footer/Footer1";
import Servicecategory from "components/Services/Servicecategory";
// import { useLenisScroll } from "hooks/useLenisScroll.ts";
import { getTokenFromRequest, handleGuestLoginServer } from "utils/authUtils";
// import convertFromUrl from "utils/convertFromUrl";
import redirectConfig from "../../../../../data/redirect.json";
import extractFaqFromHtml from "utils/extractFaq1";
import cleanAnswerText from "utils/extractFaqAnswer";

export const meta: MetaFunction = ({ data, location }: any) => {
  // console.log("Meta Data:", data.data);
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  const title =
    data?.responseData?.subCategoryId?.metaTag || "Latest Services | 10turtle";
  const description =
    data?.responseData?.subCategoryId?.metaDescription ||
    "Stay updated with the latest Services and announcements from 10turtle.";
  const img =
    `${process.env.PUBLIC_IMAGE_URL}/${data?.responseData?.subCategoryId?.bannerImage}` ||
    "https://10turtle.com/ogimg.png";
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
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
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
      href: `https://10turtle.ae${pathname}`,
    },
  ];
};

export async function loader({ request, params }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  console.log("=== SUB SERVICE REDIRECT DEBUG ===");
  console.log("Request URL:", request.url);
  console.log("Pathname:", pathname);

  // Check if the current pathname exists in the redirect mapping
  const redirectUrl = redirectConfig[pathname as keyof typeof redirectConfig];

  if (redirectUrl) {
    console.log(
      "✅ REDIRECT FOUND IN SUB SERVICE:",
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

  const { mainserviceId, subserviceId } = params;
  // console.log("Loader Params:", mainserviceId, subserviceId);

  try {
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };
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
      `${process.env.VITE_BASE_URL}/service?title=${subserviceId}`,
      config,
    );

    const responseData = response.data;
    // console.log("API Response:", responseData);

    // return json(responseData);
    if (response.data) {
      const { titleUrl: mainTitleUrl } =
        responseData.subCategoryId.mainCategoryId; // Main service titleUrl
      const subService = responseData.subcategoryId;

      // Check if main service titleUrl matches mainserviceId
      if (mainTitleUrl !== mainserviceId) {
        console.log(
          "Main service titleUrl mismatch:",
          mainTitleUrl,
          "vs",
          mainserviceId,
        );
        return redirect("/404");
      }

      // Check if subservice titleUrl matches subserviceId
      if (subService && subService.titleUrl !== subserviceId) {
        console.log(
          "Sub service titleUrl mismatch:",
          subService.titleUrl,
          "vs",
          subserviceId,
        );
        return redirect("/404");
      }

      // If both match, return the data
      console.log("URL validation successful");
      return json({ responseData, domain });
    } else {
      console.log("Invalid response structure");
      return redirect("/404");
    }
  } catch (error) {
    console.error("Error fetching categories:", error);

    // If API call fails, this might be an old URL that needs redirecting
    console.log("Sub-service API call failed, pathname was:", pathname);

    // Check again if this URL should be redirected
    const fallbackRedirectUrl =
      redirectConfig[pathname as keyof typeof redirectConfig];
    if (fallbackRedirectUrl) {
      console.log(
        "🔄 Sub-service fallback redirect found:",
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

export default function SubServicePage() {
  const gigData: any = useLoaderData();
  console.log("Loader Data2222:", gigData);
  const { mainserviceId, subserviceId } = useParams();
  // const { scrollTo } = useLenisScroll({
  //   duration: 1.5,
  //   easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
  //   wheelMultiplier: 0.8,
  // });

  const contentHtml = gigData?.responseData?.subCategoryId?.content || "";
  const faqs = contentHtml ? extractFaqFromHtml(contentHtml) : [];
  // console.log("FAQs:", faqs, gigData?.responseData?.subCategoryId?.content);
  // console.log("FAQs:", faqs, loaderData?.data?.data?.mainCategory?.content);

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: {
              "@type": "Answer",
              text: cleanAnswerText(q, a),
            },
          })),
        }
      : null;

  return (
    <>
      {/* <div style={{ marginTop: "180px" }}>
      <h1>Sub Service: {subserviceId}</h1>
      <p>Part of Main Service: {mainserviceId}</p>
      <Link to="/service/graphics-design/logo-design/minimalist-logo-service">
        <button>Go to Minimalist logo service</button>
      </Link>
      <Link to="/service/graphics-design">
        <button style={{ marginLeft: "20px" }}>Back</button>
      </Link>
    </div> */}
      {faqSchema ? (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <Servicecategory gigData={gigData.responseData} />
      <Footer1 />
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
