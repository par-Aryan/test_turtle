import { useEffect, useRef, useState } from "react";
import Footer1 from "components/Footer/Footer1";
import GetStarted from "components/GetStarted/GetStarted";
import ClientSlider from "components/HomePageNew/ClientSlider/ClientSlider";
import GrowthPartner from "components/HomePageNew/GrowthPartner/GrowthPartner";
import HomeBannarVideo from "components/HomePageNew/HomeBannarVideo/HomeBannarVideo";
import HomeService from "components/HomePageNew/HomeService/HomeService";
import PopularServicesSlider from "components/HomePageNew/PopularServicesSlider/PopularServicesSlider";
import PremiuimDesign from "components/HomePageNew/PremiuimDesign/PremiuimDesign";
import ImageGallery from "components/ImgGallery/ImageGallery";
import { useRouteError, isRouteErrorResponse } from "@remix-run/react";
import SeoFooter from "components/HomePageNew/SeoFooter/SeoFooter";
import What10turtle from "components/What10turtle/What10turtle";
import CountryFooter from "components/HomePageNew/CountryFooter/CountryFooter";
import Strategic from "components/HomePageNew/Strategic/Strategic";
import { useScrollDetection } from "context/useScrollDetection";
import HomeFaq from "components/HomeFaq/HomeFaq";
// import GalaxyComponent from "components/AnimationComponent/GalaxySimulation/GalaxySimulation";
// import Footer2 from "components/HomePageNew/SeoFooter/Footer2";
// import { AnimationComponent } from "components/AnimationComponent/AnimationComponent";
// import VideoScrollAnimation from "components/AnimationComponent/VideoScrollAnimation";
// import ScrollRevealAnimation from "components/AnimationComponent/ScrollRevealAnimation";
// import ScrollRevealAnimationThree from "components/AnimationComponent/ScrollRevealAnimationThree";
// import GalaxyToAbyss from "components/AnimationComponent/GalaxyToAbyss";
// import ScrollRevealAnimation from "components/AnimationComponent/ScrollRevealAnimation";
// import { useLenisScroll } from "hooks/useLenisScroll.ts";

// Client-only wrapper component
function ClientOnly({ children, fallback = null }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? children : fallback;
}

export default function Index() {
  // Initialize Lenis smooth scroll with custom options
  // const { scrollTo } = useLenisScroll({
  //   duration: 1.5,
  //   easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
  //   wheelMultiplier: 0.8,
  // });

  // This approach prevents hydration mismatches by ensuring
  // client-side only components don't render during SSR
  // const svgRef = useRef<SVGSVGElement>(null);
  // const pathRef = useRef<SVGPathElement>(null);

  // useEffect(() => {
  //   const svg: any = svgRef.current;
  //   const path: any = pathRef.current;

  //   const scroll = () => {
  //     const distance = window.scrollY - 700;
  //     const totalDistance = svg.clientHeight - window.innerHeight;
  //     const percentage = distance / totalDistance;
  //     const pathLength = path.getTotalLength();

  //     path.style.strokeDasharray = `${pathLength}`;
  //     path.style.strokeDashoffset = `${pathLength * (1 - percentage)}`;
  //   };

  //   scroll(); // Initialize scroll animation on mount
  //   window.addEventListener("scroll", scroll);

  //   return () => {
  //     window.removeEventListener("scroll", scroll); // Cleanup scroll event on unmount
  //   };
  // }, []);
  const imageGalleryRef = useRef<HTMLDivElement>(null);
  useScrollDetection(imageGalleryRef);
  return (
    <>
      {/* <ClientOnly> */}
      {/* <ScrollRevealAnimation /> */}
      {/* <GalaxyToAbyss /> */}
      {/* <GalaxyComponent /> */}
      {/* </ClientOnly> */}
      <HomeBannarVideo />
      {/* <ClientOnly> */}
      {/* <AnimationComponent /> */}
      {/* <VideoScrollAnimation videoSrc="/homevideo.mp4" /> */}
      {/* </ClientOnly> */}

      <div className="how-work-section">
        {/* <ClientOnly> */}
        <What10turtle />
        <PopularServicesSlider />
        {/* </ClientOnly> */}

        {/* <GetStarted /> */}

        {/* <PremiuimDesign /> */}

        <div ref={imageGalleryRef}>
          {/* <ClientOnly> */}
          <ImageGallery />
          {/* </ClientOnly> */}
        </div>
        {/* <ClientOnly> */}
        <HomeService />

        <Strategic />

        <ClientOnly>
          <ClientSlider />
        </ClientOnly>

        <GrowthPartner />
        <HomeFaq />

        <SeoFooter />
        <CountryFooter />

        <Footer1 />
        {/* </ClientOnly> */}

        {/* <svg
          ref={svgRef}
          width="1000"
          height="2000"
          viewBox="0 0 1000 2000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="squiggle"
        >
          <path
            ref={pathRef}
            d="M-24.5 101C285 315 5.86278 448.291 144.223 631.238C239.404 757.091 559.515 782.846 608.808 617.456C658.101 452.067 497.627 367.073 406.298 426.797C314.968 486.521 263.347 612.858 322.909 865.537C384.086 1125.06 79.3992 1007.94 100 1261.99C144.222 1807.35 819 1325 513 1142.5C152.717 927.625 -45 1916.5 1191.5 1852"
            stroke="#f5743d91"
            stroke-width="30"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </svg> */}
      </div>
    </>
  );
}

// Optional: Add some CSS to enhance the smooth scroll experience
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

// Global route error boundary
export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div className="error-container">
        <div className="error-content">
          <h1>
            {error.status} {error.statusText}
          </h1>
          <p>{error.data?.message || "Something went wrong with this page."}</p>

          <div className="error-actions">
            <a href="/" className="btn btn-primary">
              Return to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  let errorMessage = "Unknown error";
  if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="error-container">
      <div className="error-content">
        <h1>Something went wrong</h1>
        <p>We're sorry, an unexpected error has occurred.</p>
        {process.env.VITE_NODE_ENV === "development" && (
          <pre className="error-details">{errorMessage}</pre>
        )}

        <div className="error-actions">
          <a href="/" className="btn btn-primary">
            Return to Home
          </a>
        </div>
      </div>
    </div>
  );
}
