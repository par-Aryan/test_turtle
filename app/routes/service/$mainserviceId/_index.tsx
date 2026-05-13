import { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json, redirect, useLoaderData } from "@remix-run/react";
import axios from "axios";
import Footer1 from "components/Footer/Footer1";
import MainCategoryPage from "components/Services/MainCategoryPage";
import redirectConfig from "../../../../data/redirect.json";
import cleanAnswerText from "utils/extractFaqAnswer";
import extractFaqFromHtml from "utils/extractFaq";
// import { useLenisScroll } from "hooks/useLenisScroll.ts";

const SERVICE_SCHEMA_BY_ID: Record<string, Record<string, unknown>> = {
  "ai-services": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/ai-services#service",
    name: "AI Services",
    url: "https://10turtle.com/service/ai-services",
    description:
      "End-to-end artificial intelligence services including AI strategy and consulting, custom AI development, machine learning models, AI chatbot development, AI-powered virtual assistants, data science, AI image and video editing, AI voice services, Vibe Coding, and intelligent automation solutions tailored to business needs.",
    serviceType: "AI Services",
    category: "Artificial Intelligence Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Development",
            url: "https://10turtle.com/service/ai-services/ai-development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Vibe Coding",
            url: "https://10turtle.com/service/ai-services/ai-development/vibe-coding",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Chatbot Development",
            url: "https://10turtle.com/service/ai-services/chatbot-development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Chatbot Development",
            url: "https://10turtle.com/service/ai-services/chatbot-development/ai-chatbot-development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Artists",
            url: "https://10turtle.com/service/ai-services/ai-artists",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Voice Services",
            url: "https://10turtle.com/service/ai-services/ai-voice-services",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Content Editing",
            url: "https://10turtle.com/service/ai-services/ai-content-editing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Image Editing",
            url: "https://10turtle.com/service/ai-services/ai-image-editing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Video",
            url: "https://10turtle.com/service/ai-services/ai-video",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Consulting",
            url: "https://10turtle.com/service/ai-services/ai-consulting",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Data Science & Machine Learning",
            url: "https://10turtle.com/service/ai-services/data-science-ml",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/ai-services",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  uiux: {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/uiux#service",
    name: "UI/UX Design",
    url: "https://10turtle.com/service/uiux",
    description:
      "Professional UI/UX design services blending aesthetic appeal with functionality. Services include user research and journey mapping, wireframing and prototyping, intuitive interface design, mobile-first responsive design, and AI-enhanced user experience optimization.",
    serviceType: "UI/UX Design",
    category: "Design Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "UI/UX Design",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Website Design",
            url: "https://10turtle.com/service/uiux/website-design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "App Design",
            url: "https://10turtle.com/service/uiux/app-design",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/uiux",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  canva: {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/canva#service",
    name: "Canva Design Services",
    url: "https://10turtle.com/service/canva",
    description:
      "Custom Canva design services covering social media post design, digital ad design, website mockups, landing page design, marketing materials, presentations, and branded visual content — all delivered with professional quality and fast turnaround.",
    serviceType: "Canva Design Services",
    category: "Design Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Canva Design Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Packaging",
            url: "https://10turtle.com/service/canva/packaging",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Branding",
            url: "https://10turtle.com/service/canva/branding",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web & App Design",
            url: "https://10turtle.com/service/canva/web-app-design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Design",
            url: "https://10turtle.com/service/canva/design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Merchandise",
            url: "https://10turtle.com/service/canva/merchandise",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Marketing Materials",
            url: "https://10turtle.com/service/canva/marketing-materials",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Canva Presentation",
            url: "https://10turtle.com/service/canva/canva-presentation",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/canva",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "web-development": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/web-development#service",
    name: "Web Development",
    url: "https://10turtle.com/service/web-development",
    description:
      "Full-stack web development services including custom website development, e-commerce development, WordPress development, web application development, website maintenance services, and SEO-ready, mobile-friendly builds. Delivering high-performance websites optimized for speed, conversion, and search engine visibility.",
    serviceType: "Web Development",
    category: "Development Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web Development",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Website Development",
            url: "https://10turtle.com/service/web-development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Website Maintenance Services",
            url: "https://10turtle.com/service/web-development/website-maintenance-services",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-Commerce Development",
            url: "https://10turtle.com/service/web-development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "WordPress Development",
            url: "https://10turtle.com/service/web-development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Application Development",
            url: "https://10turtle.com/service/web-development",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/web-development",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "graphics-design": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/graphics-design#service",
    name: "Graphics & Design",
    url: "https://10turtle.com/service/graphics-design",
    description:
      "Comprehensive graphic design services including logo design, brand identity, brochures, flyers, packaging design, social media graphics, poster design, business cards, fashion and merchandise design, and full marketing collateral — all crafted for visual impact and brand consistency.",
    serviceType: "Graphics & Design",
    category: "Design Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Graphics & Design",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Logo & Brand Identity",
            url: "https://10turtle.com/service/graphics-design/logo-brand-identity",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Fashion & Merchandise",
            url: "https://10turtle.com/service/graphics-design/fashion-merchandise",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Social Media Graphics",
            url: "https://10turtle.com/service/graphics-design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Packaging Design",
            url: "https://10turtle.com/service/graphics-design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Marketing Collateral",
            url: "https://10turtle.com/service/graphics-design",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/graphics-design",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "mobile-app": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/mobile-app#service",
    name: "Mobile App Development",
    url: "https://10turtle.com/service/mobile-app",
    description:
      "End-to-end mobile app development services including native iOS and Android app development, cross-platform and hybrid apps using React Native and Flutter, mobile game development, and complete app delivery from concept to App Store and Play Store launch.",
    serviceType: "Mobile App Development",
    category: "Development Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mobile App Development",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "iOS App Development",
            url: "https://10turtle.com/service/mobile-app",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Android App Development",
            url: "https://10turtle.com/service/mobile-app",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cross-Platform Apps",
            url: "https://10turtle.com/service/mobile-app",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hybrid Apps",
            url: "https://10turtle.com/service/mobile-app",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile Game Development",
            url: "https://10turtle.com/service/mobile-app",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/mobile-app",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "video-animation": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/video-animation#service",
    name: "Video & Animation",
    url: "https://10turtle.com/service/video-animation",
    description:
      "Professional video production and animation services including explainer videos, motion graphics, 2D and 3D animation, product videos, social media video content, corporate video, AI-powered video editing, and high-impact visual storytelling for brands.",
    serviceType: "Video & Animation",
    category: "Creative Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Video & Animation",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Editing",
            url: "https://10turtle.com/service/video-animation/video-editing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Explainer Videos",
            url: "https://10turtle.com/service/video-animation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Motion Graphics",
            url: "https://10turtle.com/service/video-animation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "2D & 3D Animation",
            url: "https://10turtle.com/service/video-animation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Social Media Video",
            url: "https://10turtle.com/service/video-animation",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/video-animation",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "digital-marketing": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/digital-marketing#service",
    name: "Digital Marketing",
    url: "https://10turtle.com/service/digital-marketing",
    description:
      "Full-service digital marketing including SEO (search engine optimization), PPC and paid advertising on Google and Meta, social media marketing, content marketing, email marketing, and conversion rate optimization. Data-driven strategies that increase traffic, leads, and revenue.",
    serviceType: "Digital Marketing",
    category: "Marketing Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Marketing",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SEO",
            url: "https://10turtle.com/service/digital-marketing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "PPC / Paid Advertising",
            url: "https://10turtle.com/service/digital-marketing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Social Media Marketing",
            url: "https://10turtle.com/service/digital-marketing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Content Marketing",
            url: "https://10turtle.com/service/digital-marketing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Email Marketing",
            url: "https://10turtle.com/service/digital-marketing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Conversion Rate Optimization",
            url: "https://10turtle.com/service/digital-marketing",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/digital-marketing",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "custom-software": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/custom-software#service",
    name: "Custom Software Development",
    url: "https://10turtle.com/service/custom-software",
    description:
      "Bespoke software development services including enterprise software, SaaS platform development, CRM and ERP systems, API integrations, workflow automation, scalable backend systems, and QA & review services — built for performance, security, and scale.",
    serviceType: "Custom Software Development",
    category: "Software Development Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Custom Software Development",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Enterprise Software",
            url: "https://10turtle.com/service/custom-software",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SaaS Platform Development",
            url: "https://10turtle.com/service/custom-software",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CRM & ERP Systems",
            url: "https://10turtle.com/service/custom-software",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "API Integrations",
            url: "https://10turtle.com/service/custom-software",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "QA & Review",
            url: "https://10turtle.com/service/custom-software/qa-review",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/custom-software",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "blockchain-web3": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/blockchain-web3#service",
    name: "Blockchain & Web3",
    url: "https://10turtle.com/service/blockchain-web3",
    description:
      "Blockchain and Web3 development services including smart contract development, NFT marketplace and platform development, decentralized applications (dApps), DeFi (decentralized finance) solutions, and cryptocurrency integrations — built for security, transparency, and scalability.",
    serviceType: "Blockchain & Web3",
    category: "Blockchain Development Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Blockchain & Web3",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Smart Contract Development",
            url: "https://10turtle.com/service/blockchain-web3",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "NFT Platforms",
            url: "https://10turtle.com/service/blockchain-web3",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Decentralized Apps (dApps)",
            url: "https://10turtle.com/service/blockchain-web3",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "DeFi Solutions",
            url: "https://10turtle.com/service/blockchain-web3",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cryptocurrency Integrations",
            url: "https://10turtle.com/service/blockchain-web3",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/blockchain-web3",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
  "cloud-computing-security": {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://10turtle.com/service/cloud-computing-security#service",
    name: "Cloud Computing & Security",
    url: "https://10turtle.com/service/cloud-computing-security",
    description:
      "Cloud computing and cybersecurity services including cloud architecture design, cloud migration, managed hosting, cybersecurity audits, data protection strategies, and encryption implementation. ISO 27001 certified and fully compliant with GDPR, CCPA, SOC 2 Type 2, and PCI DSS standards.",
    serviceType: "Cloud Computing & Security",
    category: "Cloud and Cybersecurity Services",
    brand: {
      "@type": "Brand",
      name: "10turtle",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cloud Computing & Security",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cloud Architecture",
            url: "https://10turtle.com/service/cloud-computing-security",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cloud Migration",
            url: "https://10turtle.com/service/cloud-computing-security",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Managed Hosting",
            url: "https://10turtle.com/service/cloud-computing-security",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cybersecurity Audits",
            url: "https://10turtle.com/service/cloud-computing-security",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Data Protection",
            url: "https://10turtle.com/service/cloud-computing-security",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Encryption",
            url: "https://10turtle.com/service/cloud-computing-security",
          },
        },
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://10turtle.com/schedulecall",
      servicePhone: "+14433039527",
    },
    offers: {
      "@type": "Offer",
      url: "https://10turtle.com/service/cloud-computing-security",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  },
};

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  const title =
    data?.data?.data?.mainCategory?.metaTag || "Latest Services | 10turtle";
  const description =
    data?.data?.data?.mainCategory?.metaDescription ||
    "Stay updated with the latest Services and announcements from 10turtle.";
  const ogimg: any = {
    "graphics-design":
      "https://10turtle.com/ogimg/service/graphics-design.webp",
    canva: "https://10turtle.com/ogimg/service/canva.webp",
    uiux: "https://10turtle.com/ogimg/service/uiux.webp",
    "web-development":
      "https://10turtle.com/ogimg/service/web-development.webp",
    "mobile-app": "https://10turtle.com/ogimg/service/mobile-app.webp",
    "ai-services": "https://10turtle.com/ogimg/service/ai-services.webp",
    "video-animation":
      "https://10turtle.com/ogimg/service/video-animation.webp",
    "digital-marketing":
      "https://10turtle.com/ogimg/service/digital-marketing.webp",
    "custom-software":
      "https://10turtle.com/ogimg/service/custom-software.webp",
    "blockchain-web3":
      "https://10turtle.com/ogimg/service/blockchain-web3.webp",
    "cloud-computing-security":
      "https://10turtle.com/ogimg/service/cloud-computing-security.webp",
  };
  const img = ogimg[data.mainserviceId] || "https://10turtle.com/ogimg.png";
  // console.log("Meta Data:", ogimg[data.mainserviceId]);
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

export async function loader({ params, request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // console.log("=== MAIN SERVICE REDIRECT DEBUG ===");
  // console.log("Request URL:", request.url);
  // console.log("Pathname:", pathname);

  // Check if the current pathname exists in the redirect mapping
  const redirectUrl = redirectConfig[pathname as keyof typeof redirectConfig];

  if (redirectUrl) {
    console.log(
      "✅ REDIRECT FOUND IN MAIN SERVICE:",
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

  const { mainserviceId } = params;
  //   console.log("Fetching categories from API...", convertFromUrl(mainserviceId));
  //   const title = convertFromUrl(mainserviceId);

  //   return json({ data: mainserviceId });
  //   const url = new URL(request.url);
  //   const id = url.searchParams.get("id");
  //   Use the id to fetch data or perform logic
  try {
    const url1 = new URL(request.url);
    const domain = {
      url: url1.toString(),
      domain: url1.hostname,
      pathname: url1.pathname,
    };
    const response = await axios.get(
      `${process.env.VITE_BASE_URL}/mainCategory/detail?title=${mainserviceId}`,
    );
    // console.log("Categories Response:", response.data);
    const data = response.data;
    return json({ data, domain, mainserviceId });
  } catch (error) {
    console.error("Error fetching categories:", error);

    // If API call fails, this might be an old URL that needs redirecting
    console.log("Main service API call failed, pathname was:", pathname);

    // Check again if this URL should be redirected
    const fallbackRedirectUrl =
      redirectConfig[pathname as keyof typeof redirectConfig];
    if (fallbackRedirectUrl) {
      console.log(
        "🔄 Main service fallback redirect found:",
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

export default function MainServicePage() {
  const loaderData = useLoaderData<typeof loader>();
  console.log("Loader Data11111:", loaderData.data);
  //   console.log("Fetching categories from API...", convertFromUrl(data));
  // const { scrollTo } = useLenisScroll({
  //   duration: 1.5,
  //   easing: (t: any) => 1 - Math.pow(1 - t, 3), // Custom easing
  //   wheelMultiplier: 0.8,
  // });
  const contentHtml = loaderData?.data?.data?.mainCategory?.content || "";
  const faqs =
    typeof contentHtml === "string" ? extractFaqFromHtml(contentHtml) : [];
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

  const serviceSchema = loaderData.mainserviceId
    ? SERVICE_SCHEMA_BY_ID[loaderData.mainserviceId] ?? null
    : null;

  return (
    <>
      {/* <div style={{ marginTop: "180px" }}>
        <h1>Main Services: {mainserviceId}</h1>
        <Link to="/service/graphics-design/logo-design">
          <button> Logo Design</button>
        </Link>
        <Link to="/service">
          <button style={{ marginLeft: "20px" }}>Back</button>
        </Link>
      </div> */}
      {serviceSchema ? (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      ) : null}
      {faqSchema ? (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <MainCategoryPage data={loaderData.data.data} />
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
