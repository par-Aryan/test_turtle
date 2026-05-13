import type { MetaFunction } from "@remix-run/node";
// import { useCallback, useRef } from "react";

import { useLenisScroll } from "hooks/useLenisScroll.ts";
import ShopifyMain from "components/ShopifyEdition/ShopifyMain";

export const meta: MetaFunction = () => {
  return [
    {
      title: "Creative Branding Global Agency | Strategy, Design & Growth",
    },
    {
      name: "description",
      content:
        "Creative global branding agency delivering strategy, creative direction, campaigns, digital experiences, and performance-driven growth.",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "robots", content: "noindex,nofollow" },
  ];
};

export default function ShopifyEdition() {
  const { scrollTo } = useLenisScroll({
    duration: 1.5,
    easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
    wheelMultiplier: 0.8,
  });

  // const iframeRef = useRef<HTMLIFrameElement>(null);

  // const handleIframeLoad = useCallback(() => {
  //   const iframe = iframeRef.current;
  //   if (!iframe) return;

  //   try {
  //     const iframeDocument =
  //       iframe.contentDocument || iframe.contentWindow?.document;
  //     if (!iframeDocument) return;

  //     const textElement = iframeDocument.querySelector("z-9999") as HTMLElement;
  //     if (textElement) {
  //       textElement.style.display = "none";
  //     }

  //     // const imgElement = iframeDocument.querySelector("img");
  //     // if (imgElement) {
  //     //   imgElement.setAttribute("src", "new-image.jpg");
  //     // }
  //   } catch (error) {
  //     console.warn("Unable to modify iframe content:", error);
  //   }
  // }, []);

  return (
    <>
      <ShopifyMain />
      {/* <div style={{ width: "100vw", height: "100vh" }}>
        <iframe
          ref={iframeRef}
          src="https://www.shopify.com/editions/winter2026"
          width="100%"
          height={"100%"}
          frameBorder="0"
          id="myIframe"
          onLoad={handleIframeLoad}
        ></iframe>
      </div> */}

      {/* <Footer1 /> */}
    </>
  );
}

export const links = () => [
  {
    rel: "stylesheet",
    href:
      "data:text/css;charset=utf-8," +
      encodeURIComponent(`
      html {
        scroll-behavior: auto !important;
      }

      body {
        overflow-x: hidden;
      }

      .lenis.lenis-smooth {
        scroll-behavior: auto !important;
      }

      .lenis.lenis-smooth [data-lenis-prevent] {
        overscroll-behavior: contain;
      }
    `),
  },
];
