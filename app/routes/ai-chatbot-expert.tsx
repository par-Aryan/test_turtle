import type { MetaFunction } from "@remix-run/node";
import AIChatbotExpert from "components/AIChatbotExpert/AIChatbotExpert";
import Footer1 from "components/Footer/Footer1";

export const meta: MetaFunction = () => {
  return [
    {
      title:
        "AI Chatbot Services | AI Chatbot Development Company | Custom Chatbot Solutions ",
    },
    {
      name: "description",
      content:
        "10turtle builds custom AI chatbots powered by GPT-4, Claude & Gemini. Qualify leads, book appointments & drive conversions 24/7. Get a free consultation!",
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
      href: "https://10turtle.com/ai-chatbot-expert",
    },
    {
      name: "keywords",
      content:
        "AI Chatbot Development, Chatbot Development Company, AI Chatbot Services, Custom Chatbot Development, NLP Chatbot, Machine Learning Chatbot, Conversational AI, Enterprise Chatbot, Voice Chatbot, Chatbot Integration, 10turtle",
    },
    // Open Graph
    {
      property: "og:title",
      content:
        "AI Chatbot Services | AI Chatbot Development Company | Custom Chatbot Solutions ",
    },
    {
      property: "og:description",
      content:
        "10turtle builds custom AI chatbots powered by GPT-4, Claude & Gemini. Qualify leads, book appointments & drive conversions 24/7. Get a free consultation!",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/ai-chatbot-expert" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content:
        "AI Chatbot Services | AI Chatbot Development Company | Custom Chatbot Solutions ",
    },
    {
      name: "twitter:description",
      content:
        "10turtle builds custom AI chatbots powered by GPT-4, Claude & Gemini. Qualify leads, book appointments & drive conversions 24/7. Get a free consultation!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function AIChatbotExpertPage() {
  const faqs = [
    {
      question: "What is an AI chatbot and how does it work?",
      answer:
        "An AI chatbot is a software application that uses artificial intelligence, natural language processing (NLP), and machine learning to understand and respond to user queries in natural language. It analyzes user input, identifies intent, and provides contextually relevant responses based on its training data and algorithms.",
    },
    {
      question: "How long does it take to develop a custom AI chatbot?",
      answer:
        "The development timeline varies based on complexity and requirements. A basic chatbot can be developed in 2-4 weeks, while more complex enterprise solutions with advanced features and integrations may take 8-12 weeks. We provide a detailed timeline after understanding your specific needs.",
    },
    {
      question: "Can the chatbot integrate with our existing systems?",
      answer:
        "Yes! Our chatbots can seamlessly integrate with various systems including CRM platforms (Salesforce, HubSpot), e-commerce platforms (Shopify, WooCommerce), helpdesk software (Zendesk, Freshdesk), databases, APIs, and other business tools you're currently using.",
    },
    {
      question: "What languages does your AI chatbot support?",
      answer:
        "Our chatbots support multiple languages including English, Spanish, French, German, Italian, Portuguese, Chinese, Japanese, and more. We can configure the chatbot to detect and respond in the user's preferred language automatically.",
    },
    {
      question: "How accurate are your AI chatbots?",
      answer:
        "Our chatbots typically achieve 85-95% accuracy in understanding user intent and providing relevant responses. The accuracy improves over time through continuous learning from real interactions. We also implement confidence thresholds to escalate complex queries to human agents when needed.",
    },
    {
      question: "What kind of support do you provide after deployment?",
      answer:
        "We provide comprehensive post-deployment support including 24/7 technical assistance, regular performance monitoring, continuous training and optimization, feature updates, and monthly analytics reports. We also offer different maintenance packages based on your needs.",
    },
    {
      question: "How secure is the data handled by the chatbot?",
      answer:
        "We implement enterprise-grade security measures including end-to-end encryption, secure data storage, GDPR and HIPAA compliance (when required), regular security audits, and strict access controls. All data handling complies with industry standards and regulations.",
    },
    {
      question: "Can the chatbot handle voice interactions?",
      answer:
        "Yes! We can develop voice-enabled chatbots with speech recognition and natural voice synthesis capabilities. These chatbots can understand spoken language, process it, and respond with natural-sounding voice output, perfect for hands-free interactions.",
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
      <AIChatbotExpert />
      <Footer1 />
    </>
  );
}
