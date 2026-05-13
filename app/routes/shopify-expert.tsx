import type { MetaFunction } from "@remix-run/node";
import ShopifyExpert from "components/ShopifyExpert/ShopifyExpert";
import Footer1 from "components/Footer/Footer1";

export const meta: MetaFunction = () => {
  return [
    {
      title: "Shopify Expert Agency | Shopify Consultant Services | 10turtle",
    },
    {
      name: "description",
      content:
        "Hire 10turtle Shopify experts to build, optimize and scale your online store. Drive sales with custom design, development and performance solutions.",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://10turtle.com/shopify-expert",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      name: "keywords",
      content:
        "Shopify Expert, Shopify Agency, Shopify Development, Shopify Design, Ecommerce Development, Shopify Plus, Online Store Development, 10turtle",
    },
    // Open Graph
    {
      property: "og:title",
      content: "Shopify Expert Agency | Shopify Consultant Services | 10turtle",
    },
    {
      property: "og:description",
      content:
        "Hire 10turtle Shopify experts to build, optimize and scale your online store. Drive sales with custom design, development and performance solutions.",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/shopify-expert" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content: "Shopify Expert Agency | Shopify Consultant Services | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Hire 10turtle Shopify experts to build, optimize and scale your online store. Drive sales with custom design, development and performance solutions.",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function ShopifyExpertPage() {
  const faqs = [
    {
      question: "What are Shopify Experts?",
      answer:
        "Shopify Experts are verified professionals who have been accredited by Shopify for their expertise in designing, developing, and marketing on the Shopify platform. They have demonstrated proven skills and successful track records working with Shopify stores.",
    },
    {
      question: "How to find a Shopify Expert?",
      answer:
        "You can find Shopify Experts through the official Shopify Partner Directory, through referrals, or by researching agencies like 10turtle that have proven expertise and portfolios. Look for partners with official Shopify certifications and positive client reviews.",
    },
    {
      question:
        "How should I choose a Shopify Expert and what should I consider?",
      answer:
        "When choosing a Shopify Expert, consider their portfolio, client testimonials, Shopify certifications, experience in your industry, range of services offered, communication style, and ongoing support options. Also evaluate their technical expertise and understanding of ecommerce best practices.",
    },
    {
      question:
        "What's the difference between Shopify Partners and Shopify Experts?",
      answer:
        "Shopify Partners are developers and agencies registered in the Shopify Partner Program. Shopify Experts are a subset of partners who have been vetted and approved by Shopify for their expertise and are listed in the official Shopify Experts directory.",
    },
    {
      question: "How much does it cost to hire a Shopify Expert?",
      answer:
        "Costs vary depending on project scope, complexity, and the expert's experience level. Projects can range from a few thousand dollars for basic store setup to tens of thousands for complex custom development. Most experts offer free consultations to discuss your needs and provide accurate pricing.",
    },
    {
      question: "What services do Shopify Experts typically provide?",
      answer:
        "Shopify Experts typically provide store design and development, theme customization, app integration, migration services, SEO optimization, performance improvement, ongoing maintenance, marketing services, and strategic consulting for ecommerce growth.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ShopifyExpert />
      <Footer1 />
    </>
  );
}
