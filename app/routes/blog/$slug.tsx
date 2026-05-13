// app/routes/blog/$slug.tsx
import {
  LoaderFunction,
  LoaderFunctionArgs,
  MetaFunction,
  json,
} from "@remix-run/node";
import { redirect, useLoaderData } from "@remix-run/react";
import axios from "axios";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import BlogSecUnder from "components/NewBlog/BlogSection/BlogSecUnder";
import Blogdetails from "components/News/Blogdetails";
import extractFaqFromHtml from "utils/extractFaq";
import cleanAnswerText from "utils/extractFaqAnswer";
import workRedirects from "../../../data/redirect.json";

export const meta: MetaFunction<typeof loader> = ({ data, location }: any) => {
  // console.log("Meta Data:", location);
  // Fallback values if data is missing
  const defaultTitle =
    "Website Design & Development Company UAE | Graphic Design & Mobile App Development | Wix, Webflow & Shopify Developer";
  const defaultDescription =
    "10turtle offers expert website design, graphic design, and app development services in the UAE. Specialized in Wix, Webflow, and Shopify solutions.";

  // Use data from the loader to set dynamic meta tags
  const title = data?.blogData?.metaTitle
    ? `${data.blogData.metaTitle}`
    : defaultTitle;
  const description = data?.blogData?.metaDescription || defaultDescription;
  const keywords =
    data?.blogData?.metaKeyword ||
    "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts";
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  const img =
    `${process.env.PUBLIC_IMAGE_URL}/${data?.blogData?.bannerImage}` ||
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

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const pathname = url.pathname;
  // const id = url.searchParams.get("id");
  const { slug } = params;
  // console.log("Fetching categories from API...", slug);
  const temp: any = workRedirects;
  const workUrl = temp[pathname] as string | any;

  if (!slug) {
    return redirect("/404");
  }
  if (workUrl) {
    console.log("Redirecting work URL from", pathname, "to", workUrl);
    return redirect(workUrl, {
      status: 301,
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  }

  try {
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };
    const res = await axios.get(
      `${process.env.VITE_BASE_URL}/serviceBlog/getdetailServiceBlog?titleUrl=${slug}`,
    );
    const blogData = await res.data.data;
    // console.log("Blog Data11111:", blogData);
    const contentHtml = blogData?.content || "";
    const faqs = extractFaqFromHtml(contentHtml);
    return json({ blogData, domain, faqs });
  } catch (err) {
    console.error("Error fetching blog:", err);
    return json({ blogData: {} });
  }
};

export default function BlogPageDetail() {
  const { blogData, faqs }: any = useLoaderData<typeof loader>();
  console.log("Blog Data:", blogData);
  const faqss = faqs || [];

  const faqSchema =
    faqss.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqss.map(({ q, a }: any) => ({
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
      {faqSchema ? (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <div>
        {/* <Header2 /> */}
        <div className="how-work-section">
          <BlogSecUnder blogData={blogData} />
          <Footer1 />
        </div>
      </div>
    </>
  );
}
