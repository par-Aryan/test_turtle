import type { MetaFunction } from "@remix-run/node";
import AIAutomation from "components/AIAutomation/AIAutomation";
import Footer1 from "components/Footer/Footer1";

export const meta: MetaFunction = () => {
  return [
    {
      title:
        "AI Automation Agency | AI Automation Services | n8n, Make.com & Workflow Automation",
    },
    {
      name: "description",
      content:
        "10turtle automates your workflows with n8n, Make.com & cutting-edge AI. Save 60–80% on manual tasks. Start your automation journey — book a free call!",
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
      href: "https://10turtle.com/ai-automation",
    },
    {
      name: "keywords",
      content:
        "AI Automation, Workflow Automation, n8n Automation, Make.com Integration, Zapier Alternative, Business Process Automation, Lead Generation Automation, Content Automation, Email Marketing Automation, Social Media Automation, AI-Powered Workflows, No-Code Automation, 10turtle",
    },
    // Open Graph
    {
      property: "og:title",
      content:
        "AI Automation Agency | AI Automation Services | n8n, Make.com & Workflow Automation",
    },
    {
      property: "og:description",
      content:
        "10turtle automates your workflows with n8n, Make.com & cutting-edge AI. Save 60–80% on manual tasks. Start your automation journey — book a free call!",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/ai-automation" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content:
        "AI Automation Agency | AI Automation Services | n8n, Make.com & Workflow Automation",
    },
    {
      name: "twitter:description",
      content:
        "10turtle automates your workflows with n8n, Make.com & cutting-edge AI. Save 60–80% on manual tasks. Start your automation journey — book a free call!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function AIAutomationPage() {
  return (
    <>
      <AIAutomation />
      <Footer1 />
    </>
  );
}
