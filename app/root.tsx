import type {
  LinksFunction,
  LoaderFunctionArgs,
  MetaFunction,
} from "@remix-run/node";
import {
  json,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useLocation,
  useNavigation,
} from "@remix-run/react";
import { useEffect, useState } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "react-hot-toast";
import CookieConsent from "react-cookie-consent";
import { PromptProvider } from "../context/Context"; // Fixed path
import globalStyles from "~/styles/globals.css?url";
import curvedScrollStyles from "~/styles/curved-scroll.css?url";
import axios from "axios";
import Header2 from "components/Header/Header2";
import Chatbot from "components/Chatbot/Chatbot";
import { SocketProvider } from "hooks/SocketProvider";
import { EmailBtn } from "components/Chatbot/EmailBtn";
import LoadingScreen from "components/LoadingScreen/LoadingScreen";
import Maintainance from "components/Maintainance/Maintainance";
import CurvedScroll from "components/CurvedScroll/CurvedScroll";
// import { useLenisScroll } from "hooks/useLenisScroll.ts";

// Helper function to get real client IP
function getClientIP(request: Request): string {
  // Check various headers for the real IP
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  const cfConnectingIP = request.headers.get("cf-connecting-ip"); // Cloudflare
  const xClientIP = request.headers.get("x-client-ip");

  // x-forwarded-for can contain multiple IPs, get the first one
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return realIP || cfConnectingIP || xClientIP || "unknown";
}

// console.log("VITE_NODE_ENV:", process.env.VITE_NODE_ENV);
const originalConsole = {
  log: console.log,
  info: console.info,
  warn: console.warn,
  debug: console.debug,
  // Keep error for production debugging
  // error: console.error
};

// Override console methods based on environment
if (process.env.VITE_NODE_ENV === "production") {
  // In production: replace with empty functions
  console.log = () => {};
  console.info = () => {};
  console.warn = () => {};
  console.debug = () => {};
  // Usually keep error logs even in production
  // console.error = () => {};
} else {
  // In development: use original functions (no change needed if you didn't save originals)
  // This is optional if you saved the original functions above
  console.log = originalConsole.log;
  console.info = originalConsole.info;
  console.warn = originalConsole.warn;
  console.debug = originalConsole.debug;
}

// JSON-LD Data
const jsonLdHomeFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What digital services does 10turtle offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "10turtle is a global creative-tech agency offering end-to-end digital solutions across 11 service areas: AI Services (https://10turtle.com/service/ai-services), UI/UX Design (https://10turtle.com/service/uiux), Web Development (https://10turtle.com/service/web-development), Graphics & Design (https://10turtle.com/service/graphics-design), Mobile App Development (https://10turtle.com/service/mobile-app), Canva Design (https://10turtle.com/service/canva), Video & Animation (https://10turtle.com/service/video-animation), Digital Marketing including SEO and PPC (https://10turtle.com/service/digital-marketing), Custom Software Development (https://10turtle.com/service/custom-software), Blockchain & Web3 (https://10turtle.com/service/blockchain-web3), and Cloud Computing & Security (https://10turtle.com/service/cloud-computing-security). All services are available via a flexible task-based subscription model or as custom project engagements. Book a free consultation at https://10turtle.com/schedulecall.",
      },
    },
    {
      "@type": "Question",
      name: "How does 10turtle's subscription model work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Instead of hiring a full in-house design or development team, you subscribe to 10turtle's services and submit requests as you need them. Your dedicated team handles design, development, and marketing tasks on an ongoing basis — delivering high-quality work with fast turnarounds, unlimited revisions, and no long-term hiring commitments. The subscription model is cost-effective, scalable, and flexible: pause, upgrade, or cancel as your business needs change. View our pricing plans at https://10turtle.com/pricing to find the right tier for your team, or book a free consultation call at https://10turtle.com/schedulecall to talk through your requirements.",
      },
    },
    {
      "@type": "Question",
      name: "What makes 10turtle different from other digital agencies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "10turtle combines creative design, advanced technology, and strategic marketing under one roof — eliminating the need to manage multiple vendors. We're a 24/7 global agency with a 5.0-star rating (https://share.google/0B4v3tN3gCKvwYGyZ), transparent subscription-based pricing, ISO 27001 certification, SOC 2 Type 2 compliance, and a track record of delivering measurable results for clients globally. Our work spans 11 digital service areas, from AI development (https://10turtle.com/service/ai-services) and web development (https://10turtle.com/service/web-development) to SEO (https://10turtle.com/service/digital-marketing) and blockchain (https://10turtle.com/service/blockchain-web3). Explore our portfolio at https://10turtle.com/work or contact us at https://10turtle.com/contact to start a conversation.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does 10turtle serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "10turtle works with businesses across a wide range of industries, including startups, e-commerce, technology, retail, healthcare, finance, real estate, hospitality, education, media, and professional services. Our design and digital solutions are built to scale regardless of sector — from early-stage brands building their first website to established enterprises launching AI-powered platforms. We've delivered projects for clients across the USA, UAE, Canada, the UK, and globally. View our portfolio at https://10turtle.com/work or contact us at https://10turtle.com/contact to discuss your industry-specific requirements.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get started with a project at 10turtle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Getting started is simple. Book a free consultation call at https://10turtle.com/schedulecall, submit an enquiry via our contact form at https://10turtle.com/contact, or reach us by phone at +1 (443) 303-9527. Once we receive your enquiry, our team will schedule a call to understand your goals, scope your project, and send a customized proposal with timelines and pricing. We operate 24/7, so there's no waiting.",
      },
    },
    {
      "@type": "Question",
      name: "Does 10turtle offer ongoing support and revisions after project delivery?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — ongoing support is a core part of how we work. For subscription clients, revisions are unlimited and built into your plan; simply submit a request, and our team turns it around fast. For project-based clients, we provide post-launch support, maintenance, and updates to ensure your website, app, or software continues to perform. We also offer long-term digital growth partnerships — from monthly SEO (https://10turtle.com/service/digital-marketing) and digital marketing retainers to continuous design (https://10turtle.com/service/graphics-design) and web development support (https://10turtle.com/service/web-development). View our pricing plans at https://10turtle.com/pricing or contact us at https://10turtle.com/contact to discuss the support model that fits your business.",
      },
    },
  ],
};

const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://10turtle.com/",
  name: "10turtle",
  siteNavigationElement: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home - 10turtle",
        item: "https://10turtle.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work - 10turtle",
        item: "https://10turtle.com/work",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Services - 10turtle",
        item: "https://10turtle.com/service",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Graphics Design Service - 10turtle",
        item: "https://10turtle.com/service/graphics-design",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Website Development Service - 10turtle",
        item: "https://10turtle.com/service/web-development",
      },
    ],
  },
};

const jsonLdBusiness = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": "https://10turtle.com/#organization",
  name: "10turtle",
  url: "https://10turtle.com/",
  logo: "https://10turtle.com/logo1.svg",
  image: "https://10turtle.com/logo1.svg",
  description:
    "10turtle is a global creative-tech agency and leading website development company offering end-to-end digital solutions worldwide. Services include custom web and app development, UI/UX design, graphic design, AI services, SEO, PPC, digital marketing, video editing, custom software, blockchain/Web3, and cloud computing. Operating 24/7 with a task-based subscription model, 10turtle delivers reliable, high-performance digital experiences for businesses of all sizes. ISO 27001 certified, SOC 2 Type 2 compliant, PCI DSS compliant, GDPR compliant, and CCPA compliant.",
  telephone: "+14433039527",
  email: "hey@10turtle.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "US",
    addressCountry: "US",
  },
  openingHours: "Mo-Su 00:00-23:59",
  hasMap: "https://maps.app.goo.gl/4oiKSXvKqBXfzfQeA",
  priceRange: "$$",
  currenciesAccepted: "USD",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: 5,
    reviewCount: 79,
    bestRating: 5,
    worstRating: 1,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Services",
          url: "https://10turtle.com/service/ai-services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UI/UX Design",
          url: "https://10turtle.com/service/uiux",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Canva Design Services",
          url: "https://10turtle.com/service/canva",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development",
          url: "https://10turtle.com/service/web-development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Graphics & Design",
          url: "https://10turtle.com/service/graphics-design",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
          url: "https://10turtle.com/service/mobile-app",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Video & Animation",
          url: "https://10turtle.com/service/video-animation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing",
          url: "https://10turtle.com/service/digital-marketing",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software Development",
          url: "https://10turtle.com/service/custom-software",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Blockchain & Web3",
          url: "https://10turtle.com/service/blockchain-web3",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud Computing & Security",
          url: "https://10turtle.com/service/cloud-computing-security",
        },
      },
    ],
  },
  knowsAbout: [
    "Website Design",
    "Web Development",
    "UI/UX Design",
    "Graphic Design",
    "Mobile App Development",
    "Digital Marketing",
    "SEO",
    "PPC",
    "AI Development",
    "Custom Software",
    "Blockchain",
    "Web3",
    "Video Animation",
    "Cloud Computing",
    "Cybersecurity",
    "Canva Design",
    "Vibe Coding",
  ],
  about: [
    {
      "@type": "WebPage",
      name: "All Services",
      url: "https://10turtle.com/service",
    },
    {
      "@type": "WebPage",
      name: "Portfolio / Work",
      url: "https://10turtle.com/work",
    },
    {
      "@type": "WebPage",
      name: "About Us",
      url: "https://10turtle.com/about",
    },
    {
      "@type": "WebPage",
      name: "Why 10turtle",
      url: "https://10turtle.com/whyturtle",
    },
    {
      "@type": "WebPage",
      name: "Pricing",
      url: "https://10turtle.com/pricing",
    },
    {
      "@type": "WebPage",
      name: "Book Free Consultation",
      url: "https://10turtle.com/schedulecall",
    },
    {
      "@type": "WebPage",
      name: "Contact",
      url: "https://10turtle.com/contact",
    },
    {
      "@type": "WebPage",
      name: "Growth Partners",
      url: "https://10turtle.com/growthpartner",
    },
    {
      "@type": "WebPage",
      name: "Blog / Articles",
      url: "https://10turtle.com/article",
    },
    {
      "@type": "WebPage",
      name: "Careers",
      url: "https://10turtle.com/career",
    },
  ],
  sameAs: [
    "https://www.youtube.com/@10turtle_com",
    "https://www.linkedin.com/company/10-turtle",
    "https://www.instagram.com/10turtle.global/",
    "https://www.behance.net/10turtle",
    "https://x.com/10Turtle_com",
  ],
};

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: globalStyles },
  { rel: "stylesheet", href: curvedScrollStyles },
  { rel: "preconnect", href: "https://www.googletagmanager.com" },
  { rel: "dns-prefetch", href: "//www.googletagmanager.com" },
  { rel: "preconnect", href: "https://www.google-analytics.com" },
  { rel: "dns-prefetch", href: "//www.google-analytics.com" },
  { rel: "preconnect", href: "https://www.clarity.ms" },
  { rel: "dns-prefetch", href: "//www.clarity.ms" },
  { rel: "preconnect", href: "https://analytics-5900.kxcdn.com" },
  { rel: "dns-prefetch", href: "//analytics-5900.kxcdn.com" },
  { rel: "shortcut icon", href: "/fav.png" },
  { rel: "icon", href: "/fav.png" },
  { rel: "apple-touch-icon", href: "/fav.png" },
  // { rel: "alternate", hreflang: "x-default", href: "https://10turtle.com/" },
  // { rel: "alternate", hreflang: "en-AE", href: "https://10turtle.ae/" },
];

export const meta: MetaFunction = ({ data, location }: any) => {
  if (data?.maintenance?.enabled) {
    return [
      { title: "10turtle | Maintenance" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "description",
        content:
          "We are performing scheduled maintenance. Please check back soon.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ];
  }
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}`
    : `https://10turtle.com${pathname}`;
  const domain = data?.domain?.domain || "";
  const isUAE = domain === "10turtle.ae";
  return [
    {
      title:
        "Ai-Powered Graphic, Web Design, SEO & Software Company | Digital Marketing & Branding Agency",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    {
      name: "title",
      content:
        "Ai-Powered Graphic, Web Design, SEO & Software Company | Digital Marketing & Branding Agency",
    },
    {
      name: "description",
      content:
        "Elevate your brand with 10turtle — expert agency in web design, SEO, AI & branding. Build smarter digital solutions. Get started with a free consultation!",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      name: "keywords",
      content:
        "Graphic design agency, creative design solutions, branding services, logo design, web design, digital marketing creatives, 10turtle graphics, innovative design agency, professional graphic designers, custom branding, visual design experts",
    },
    { name: "msvalidate.01", content: "A89F8C4F4EFE4DFF5D8C56745DD9006D" },
    {
      name: "google-site-verification",
      content: "B39cX25zeXsR47TpHPm0Y8Pxo_ZrbLfkF2hzJDE6DN8",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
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
    // Open Graph
    {
      property: "og:title",
      content:
        "Ai-Powered Graphic, Web Design, SEO & Software Company | Digital Marketing & Branding Agency",
    },
    {
      property: "og:description",
      content:
        "Elevate your brand with 10turtle — expert agency in web design, SEO, AI & branding. Build smarter digital solutions. Get started with a free consultation!",
    },
    { property: "og:site_name", content: "10turtle" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content:
        "Ai-Powered Graphic, Web Design, SEO & Software Company | Digital Marketing & Branding Agency",
    },
    {
      name: "twitter:description",
      content:
        "Elevate your brand with 10turtle — expert agency in web design, SEO, AI & branding. Build smarter digital solutions. Get started with a free consultation!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
    { name: "p:domain_verify", content: "6f3693e15a922045b3382431d6c55bf1" },
  ];
};

const getUserCountry = async (request: Request) => {
  // Get the real client IP
  const clientIP = getClientIP(request);

  try {
    // Send the client IP to your API
    const response = await axios.get(`https://api.10turtle.com/country-code`, {
      headers: {
        "Content-Type": "application/json",
        "X-Client-IP": clientIP,
        "X-Forwarded-For": clientIP,
      },
    });

    console.log("Client IP sent to API:", clientIP);
    console.log("API Response:", response.data);

    return response.data.country ? response.data.country : "US"; // Get the country code from the response
  } catch (error) {
    console.error("Error getting country:", error);
    return "US"; // Default to 'US' if there is an error
  }
};

const getMaintenanceStatus = () => {
  const untilEnv = process.env.MAINTENANCE_UNTIL;
  const forceEnabled = process.env.MAINTENANCE_MODE === "true";
  let enabled = forceEnabled;
  let untilLabel: string | null = null;

  if (untilEnv) {
    const untilDate = new Date(untilEnv);
    if (!Number.isNaN(untilDate.getTime())) {
      untilLabel = untilDate.toUTCString();
      if (Date.now() < untilDate.getTime()) {
        enabled = true;
      }
    }
  }

  return { enabled, until: untilLabel };
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    // Check if the request is from a specific country (e.g., Dubai)
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };

    const maintenance = getMaintenanceStatus();
    if (maintenance.enabled) {
      return json({ categories: [], userCountry: "US", domain, maintenance });
    }

    const baseUrl = process.env.VITE_BASE_URL;
    const autoMaintenance = baseUrl === "https://api.10turtle.com";
    let categories: any[] = [];
    let backendDown = false;

    try {
      const response = await axios.get(`${baseUrl}/mainCategory`);
      categories = response.data;
    } catch (error) {
      if (autoMaintenance) {
        backendDown = true;
      } else {
        throw error;
      }
    }

    if (backendDown) {
      return json({
        categories: [],
        userCountry: "US",
        domain,
        maintenance: { enabled: true, until: null },
      });
    }

    const userCountry = await getUserCountry(request);
    console.log("User Country:", userCountry);

    // Parse the URL to get the hostname
    const url = new URL(request.url);
    const hostname = url.hostname;

    // Only redirect if user is from AE and NOT already on the .ae domain
    if (userCountry === "AE" && hostname !== "10turtle.ae") {
      // Preserve the path and query parameters in the redirect
      const targetUrl = `https://10turtle.ae${url.pathname}${url.search}`;
      return Response.redirect(targetUrl, 302);
    }

    return json({ categories, userCountry, domain });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return json({ error: "Failed to fetch categories" }, { status: 500 });
  }
};

export default function App() {
  const loaderData = useLoaderData<any>();
  // console.log("Loader Data:", loaderData);

  const location = useLocation();
  // console.log("Location:", location.pathname);
  const [isClient, setIsClient] = useState(false);
  const navigation = useNavigation();
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const isArticlePage = location.pathname.startsWith("/article");

    // 🚫 Skip loader logic for /article
    if (isArticlePage) {
      setShowLoader(false);
      return;
    }

    if (navigation.state === "loading") {
      setShowLoader(true);

      timer = setTimeout(() => {
        //@ts-ignore
        if (navigation.state === "idle") {
          setShowLoader(false);
        }
      }, 500);
    } else if (navigation.state === "idle") {
      timer = setTimeout(() => {
        setShowLoader(false);
      }, 0);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [navigation.state, location.pathname]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleContextMenu = (event: Event) => {
      event.preventDefault();
    };
    const handleKeydown = (e: KeyboardEvent) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "J") ||
        (e.ctrlKey && e.key === "U")
      ) {
        console.log(`Prevented key: ${e.key}`);
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeydown);

    return () => {
      // console.log("Removing event listeners");
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  useEffect(() => {
    let hasLoaded = false;
    let fallbackTimer: ReturnType<typeof setTimeout>;

    const loadClarity = () => {
      if (hasLoaded || typeof window === "undefined") return;
      hasLoaded = true;

      (window as any).clarity =
        (window as any).clarity ||
        function (...args: any[]) {
          ((window as any).clarity.q = (window as any).clarity.q || []).push(
            args,
          );
        };

      const clarityScript = document.createElement("script");
      clarityScript.async = true;
      clarityScript.src = "https://www.clarity.ms/tag/qrt8nvd8dk";
      document.head.appendChild(clarityScript);

      removeInteractionListeners();
    };

    const removeInteractionListeners = () => {
      window.removeEventListener("scroll", loadClarity);
      window.removeEventListener("mousemove", loadClarity);
      window.removeEventListener("touchstart", loadClarity);
      window.removeEventListener("keydown", loadClarity);
    };

    window.addEventListener("scroll", loadClarity, { passive: true });
    window.addEventListener("mousemove", loadClarity, { passive: true });
    window.addEventListener("touchstart", loadClarity, { passive: true });
    window.addEventListener("keydown", loadClarity, { passive: true });

    fallbackTimer = setTimeout(loadClarity, 10000);

    return () => {
      clearTimeout(fallbackTimer);
      removeInteractionListeners();
    };
  }, []);
  // const { scrollTo } = useLenisScroll({
  //   duration: 1.5,
  //   easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
  //   wheelMultiplier: 0.8,
  // });

  const isMobile =
    new URLSearchParams(location.search).get("isMobile") === "yes";

  if (loaderData?.maintenance?.enabled) {
    return (
      <html lang='en'>
        <head>
          <meta charSet='utf-8' />
          <meta name='viewport' content='width=device-width,initial-scale=1' />
          <Meta />
          <Links />
        </head>
        <body>
          <Maintainance until={loaderData?.maintenance?.until} />
          <CurvedScroll />
          <ScrollRestoration />
          <Scripts />
        </body>
      </html>
    );
  }

  return (
    <html lang={loaderData.userCountry === "AE" ? "ar" : "en"}>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width,initial-scale=1' />
        <Meta />
        <Links />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TPGL3QN7');`,
          }}
        />

        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '2225069921569556');
      fbq('track', 'PageView');
    `,
          }}
        />
        {/* End Meta Pixel Code */}
        {/* <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,o,f,js,fjs){
              w['OmakaseAIWidget']=o;w[o]=w[o]||function(){(w[o].q=w[o].q||[]).push(arguments)};
              js=d.createElement(s),fjs=d.getElementsByTagName(s)[0];
              js.src=f;js.async=1;
              if(fjs){fjs.parentNode.insertBefore(js,fjs);}
              else{d.head.appendChild(js);}
            }(window,document,'script','OmakaseAI','https://cdn.omakase.ai/loader.min.js?apiKey=oma_live_vWL2ST4fmlxAYkc2xcHV1w-QMPw2jsazifA_qcukmYjBuXuLDNIbm70mBzIznUyy&_=1748934344704'));`,
          }}
        /> */}
        <script
          type='text/javascript'
          src='//script.crazyegg.com/pages/scripts/0022/1041.js'
          async={true}></script>

        {/* JSON-LD scripts */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBusiness) }}
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
        {location.pathname === "/" && (
          <script
            type='application/ld+json'
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHomeFAQ) }}
          />
        )}

        {/* Google Analytics */}
        <script
          async
          src='https://www.googletagmanager.com/gtag/js?id=G-KRJW2YDX1R'
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-KRJW2YDX1R');`,
          }}
        />
        {/* Google Tag Manager script */}
        <script
          async
          src='https://www.googletagmanager.com/gtag/js?id=AW-16541151408'></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              function gtag_report_conversion(url) {
                var callback = function () {
                  if (typeof(url) != 'undefined') {
                    window.location = url;
                  }
                };
                gtag('event', 'conversion', {
                    'send_to': 'AW-16541151408/KeUDCNTfxbkbELDht889',
                    'event_callback': callback
                });
                return false;
              }
            `,
          }}
        />
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16541151408');
          `}
        </script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
      function gtag_report_conversion(url) {
        var callback = function () {
          if (typeof(url) != 'undefined') {
            window.location = url;
          }
        };
        gtag('event', 'conversion', {
          'send_to': 'AW-16541151408/mgreCI-m16saEPmUkYs_',
          'value': 1.0,
          'currency': 'INR',
          'event_callback': callback
        });
        return false;
      }
    `,
          }}
        />
      </head>
      <body>
        <CurvedScroll />
        {showLoader && <LoadingScreen />}
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src='https://www.googletagmanager.com/ns.html?id=GTM-TPGL3QN7'
            height='0'
            width='0'
            style={{ display: "none", visibility: "hidden" }}></iframe>
        </noscript>

        {/* Meta Pixel (noscript) */}
        <noscript>
          <img
            height='1'
            width='1'
            style={{ display: "none" }}
            src='https://www.facebook.com/tr?id=2225069921569556&ev=PageView&noscript=1'
            alt=''
          />
        </noscript>
        <SocketProvider>
          <GoogleOAuthProvider clientId='275099880155-i1ki8as1m3o2tt0koe7tg085etprmbr5.apps.googleusercontent.com'>
            <PromptProvider>
              {location.pathname === "/search" ||
              location.pathname === "/search/" ||
              isMobile ||
              location.pathname === "/fileUpload" ? null : (
                <Header2 loaderData={loaderData} />
              )}
              <Outlet />
              {isClient &&
              location.pathname !== "/supportchat" &&
              !isMobile &&
              location.pathname !== "/career" &&
              location.pathname !== "/career/" ? (
                <Chatbot />
              ) : null}
              {isClient &&
              location.pathname !== "/supportchat" &&
              !isMobile &&
              location.pathname !== "/career" &&
              location.pathname !== "/career/" ? (
                <EmailBtn />
              ) : null}

              {isClient ? (
                <div className='bottomTop'>
                  <div className='boTop'>
                    <CookieConsent
                      location='bottom'
                      buttonText='Accept'
                      cookieName='myAwesomeCookieName2'
                      style={{
                        background: "#28242491",
                        backdropFilter: "blur(10px)",
                        justifyContent: "center",
                        padding: "0px 30px",
                        textAlign: "center",
                        alignItems: "center",
                        border: "1px solid #ffffff52",
                      }}
                      buttonStyle={{
                        color: "black",
                        fontSize: "13px",
                        backgroundColor: "white",
                        borderRadius: "5px",
                        padding: "6px 11px",
                      }}
                      declineButtonStyle={{
                        background: "none",
                        border: "2px solid white",
                        fontSize: "13px",
                        fontWeight: "bold",
                        color: "white",
                        borderRadius: "5px",
                      }}
                      contentStyle={{ flex: "fit" }}
                      expires={150}
                      declineButtonText='Decline'
                      enableDeclineButton
                      flipButtons
                      onAccept={() => console.log("Cookies accepted")}>
                      By clicking "Accept", you consent to our website's use of
                      cookies to give you the most relevant experience by
                      remembering your preferences and repeat visits.
                    </CookieConsent>
                  </div>
                </div>
              ) : null}
              <Toaster
                containerStyle={{
                  zIndex: 99999,
                }}
                toastOptions={{
                  error: {
                    style: {
                      background: "#f14646",
                      color: "white",
                    },
                  },
                }}
              />
              <div id='modals'></div>
            </PromptProvider>
          </GoogleOAuthProvider>
        </SocketProvider>
        <ScrollRestoration />
        <Scripts />
        <script
          id='analyticsId'
          type='text/javascript'
          src='https://analytics-5900.kxcdn.com/analytics.js'
          data-id='SWpaSU4zTkJaRmREWlZOWGNHWkJZa3BGVFhaVlpuYzlQU0k9'
          async></script>
      </body>
    </html>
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
