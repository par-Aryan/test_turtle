import type { MetaFunction } from "@remix-run/node";
import BrandingQuestionnaire from "components/BrandingQuestionnaire/BrandingQuestionnaire";

export const meta: MetaFunction = () => {
  return [
    { title: "Branding Questionnaire | 10Turtle Creative" },
    {
      name: "description",
      content:
        "Complete our comprehensive logo design discovery questionnaire to help us create the perfect brand identity for your business.",
    },
    {
      property: "og:title",
      content: "Branding Questionnaire | 10Turtle Creative",
    },
    { name: "robots", content: "noindex,nofollow" },
    {
      property: "og:description",
      content:
        "Complete our comprehensive logo design discovery questionnaire to help us create the perfect brand identity for your business.",
    },
  ];
};

export default function BrandingQuestionnairePage() {
  return (
    <div className="branding-questionnaire-page">
      <BrandingQuestionnaire />
    </div>
  );
}
