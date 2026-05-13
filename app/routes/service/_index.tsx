import { MetaFunction } from "@remix-run/node";
import { json, Link, redirect, useLoaderData } from "@remix-run/react";
import axios from "axios";
import Footer1 from "components/Footer/Footer1";
import Allservice from "components/Services/Allservice";
// import { useLenisScroll } from "hooks/useLenisScroll.ts";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    {
      title:
        "All Services | Design, AI, Web Development & Digital Marketing | 10turtle",
    },
    {
      name: "description",
      content:
        "Explore 10turtle's complete range of services — UI/UX design, AI solutions, web development, SEO & more. Find your perfect service — browse our offer!",
    },
    {
      property: "og:title",
      content:
        "All Services | Design, AI, Web Development & Digital Marketing | 10turtle",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg/service.png" },
    {
      property: "og:description",
      content:
        "Explore 10turtle's complete range of services — UI/UX design, AI solutions, web development, SEO & more. Find your perfect service — browse our offer!",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    {
      name: "twitter:title",
      content:
        "All Services | Design, AI, Web Development & Digital Marketing | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Explore 10turtle's complete range of services — UI/UX design, AI solutions, web development, SEO & more. Find your perfect service — browse our offer!",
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

export const loader = async ({ request }: any) => {
  // console.log("Fetching categories from API...");
  try {
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };
    const response = await axios.get(
      `${process.env.VITE_BASE_URL}/subCategory`,
    );
    // console.log("Categories Response:", response.data);
    const data = response.data;
    return json({ data, domain });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return redirect("/404");
  }
};

export default function ServicPage() {
  const loaderData = useLoaderData<typeof loader>();
  console.log("Loader All Service:", loaderData.data);
  // const { scrollTo } = useLenisScroll({
  //   duration: 1.5,
  //   easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
  //   wheelMultiplier: 0.8,
  // });
  return (
    <>
      <Allservice serviceData={loaderData.data} />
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
