import type { MetaFunction } from "@remix-run/node";
import Culture from "components/Career/Culture/Culture";
import FAQ from "components/Career/FAQ/FAQ";
import HeroSection from "components/Career/HeroSection/HeroSection";
import HowToApply from "components/Career/HowToApply/HowToApply";
import Internship from "components/Career/Internship/Internship";
import LifeAt10Turtle from "components/Career/LifeAt10Turtle/LifeAt10Turtle";
import CurrentOpportunities from "components/Career/OpenPositions/CurrentOpportunities";
import Values from "components/Career/Values/Values";
import WhyJoin from "components/Career/WhyJoin/WhyJoin";
import WorkplaceBenefits from "components/Career/WorkplaceBenefits/WorkplaceBenefits";
import LocationContact from "components/Career/LocationContact/LocationContact";
import ReadyToJoin from "components/Career/ReadyToJoin/ReadyToJoin";
import Footer1 from "components/Footer/Footer1";
import Testimonials from "components/Career/Testimonials/Testimonials";
import CelebrationsAndPerks from "components/Career/CelebrationsAndPerks/CelebrationsAndPerks";

export const meta: MetaFunction = () => {
  return [
    { title: "Careers at 10turtle | Join Our Expert Design, AI & Tech Team" },
    {
      name: "description",
      content:
        "Explore career opportunities at 10turtle — a fast-growing design, AI & web agency. Work on exciting global projects with passionate experts — apply today!",
    },
    {
      property: "og:title",
      content: "Careers at 10turtle | Join Our Expert Design, AI & Tech Team",
    },
    {
      property: "og:description",
      content:
        "Explore career opportunities at 10turtle — a fast-growing design, AI & web agency. Work on exciting global projects with passionate experts — apply today!",
    },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://10turtle.com/career",
    },
    {
      name: "keywords",
      content:
        "Careers at 10turtle, Tech Jobs, IT Careers, Web Development Jobs, Design Careers, Project Management Jobs, Expert Design, AI & Tech Team, 10turtle Careers",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/career" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content: "Careers at 10turtle | Join Our Expert Design, AI & Tech Team",
    },
    {
      name: "twitter:description",
      content:
        "Explore career opportunities at 10turtle — a fast-growing design, AI & web agency. Work on exciting global projects with passionate experts — apply today!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function Career() {
  return (
    <div className="career-page">
      <HeroSection />
      <LifeAt10Turtle />

      <Culture />
      {/* <CelebrationsAndPerks /> */}
      <div id="current-opportunities">
        <CurrentOpportunities />
      </div>
      <WorkplaceBenefits />
      <Testimonials />
      {/* <WhyJoin /> */}
      <HowToApply />
      <Internship />
      {/* <Values /> */}
      <LocationContact />
      <FAQ />
      <ReadyToJoin />
      <Footer1 />
    </div>
  );
}
