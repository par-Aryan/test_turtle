import type { MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import WordPressExpert from "components/WordPressExpert/WordPressExpert";

export const meta: MetaFunction = () => {
  return [
    {
      title:
        "WordPress Expert Agency | WordPress Design, Development & Growth | 10turtle",
    },
    {
      name: "description",
      content:
        "10turtle is a trusted WordPress expert agency — custom themes, plugins, WooCommerce and WordPress SEO. 500+ sites built — book a free consultation today!",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://10turtle.com/wordpress-expert",
    },
    {
      name: "keywords",
      content:
        "WordPress Expert, WordPress Agency, WordPress Development, Custom WordPress Themes, WordPress Plugins, Website Development, WordPress Migration, 10turtle",
    },
    // Open Graph
    {
      property: "og:title",
      content:
        "WordPress Expert Agency | WordPress Design, Development & Growth | 10turtle",
    },
    {
      property: "og:description",
      content:
        "10turtle is a trusted WordPress expert agency — custom themes, plugins, WooCommerce and WordPress SEO. 500+ sites built — book a free consultation today!",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/wordpress-expert" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content:
        "WordPress Expert Agency | WordPress Design, Development & Growth | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "10turtle is a trusted WordPress expert agency — custom themes, plugins, WooCommerce and WordPress SEO. 500+ sites built — book a free consultation today!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function WordPressExpertPage() {
  const faqs = [
    {
      question: "What is WordPress Development?",
      answer:
        "WordPress Development involves creating, customizing, and maintaining websites using the WordPress platform. This includes designing themes, developing plugins, and ensuring the site functions smoothly.",
    },
    {
      question: "Why should I choose WordPress for my website?",
      answer:
        "WordPress is a versatile, user-friendly, and highly customizable content management system (CMS) that powers over 40% of all websites globally. It offers a wide range of themes and plugins, making it easy to build a unique and functional website.",
    },
    {
      question:
        "Can 10turtle customize a WordPress theme for my specific needs?",
      answer:
        "Yes, 10turtle offers theme customization services to tailor your website's design and functionality to your specific requirements, ensuring it aligns with your brand identity and goals.",
    },
    {
      question: "Does 10turtle provide WordPress plugin development?",
      answer:
        "Absolutely. We develop custom plugins to add unique features and functionalities to your WordPress website, enhancing its performance and user experience.",
    },
    {
      question: "How secure is a WordPress website?",
      answer:
        "WordPress is highly secure when properly maintained. We implement best security practices, regular updates, and monitoring to protect your site from threats and vulnerabilities.",
    },
    {
      question: "Will my WordPress website be mobile-friendly?",
      answer:
        "Yes, all our WordPress websites are designed to be fully responsive, ensuring they look and function perfectly on all devices, including smartphones and tablets.",
    },
    {
      question: "How long does it take to develop a WordPress website?",
      answer:
        "The timeline for developing a WordPress website varies depending on the project's complexity and requirements. Typically, it can take anywhere from a few weeks to a few months.",
    },
    {
      question:
        "Does 10turtle offer ongoing maintenance and support for WordPress websites?",
      answer:
        "Yes, we provide ongoing maintenance and support services to keep your WordPress website updated, secure, and running smoothly.",
    },
    {
      question: "Can 10turtle migrate my existing website to WordPress?",
      answer:
        "Yes, we offer migration services to transfer your existing website to WordPress, ensuring a seamless transition with minimal downtime and no loss of data.",
    },
    {
      question: "How much does it cost to develop a WordPress website?",
      answer:
        "The cost of developing a WordPress website depends on various factors, including the project's complexity, design requirements, and additional features. Contact us for a customized quote based on your specific needs.",
    },
    {
      question: "Will my WordPress website be optimized for SEO?",
      answer:
        "Yes, we follow best practices for search engine optimization (SEO) to ensure your WordPress website ranks well in search engine results, driving more organic traffic to your site.",
    },
    {
      question:
        "Can 10turtle integrate third-party services with my WordPress website?",
      answer:
        "Yes, we can integrate various third-party services and APIs with your WordPress website to enhance its functionality and provide a seamless user experience.",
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
      <WordPressExpert />
      <Footer1 />
    </>
  );
}
