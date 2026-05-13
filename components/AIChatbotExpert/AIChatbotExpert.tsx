import React from "react";
import styles from "./AIChatbotExpert.module.scss";
import HeroSection from "./HeroSection/HeroSection";
import AboutSection from "./AboutSection/AboutSection";
import ServicesSection from "./ServicesSection/ServicesSection";
import IndustrySection from "./IndustrySection/IndustrySection";
import TechnologyStack from "./TechnologyStack/TechnologyStack";
import FeaturesSection from "./FeaturesSection/FeaturesSection";
import WhyChooseSection from "./WhyChooseSection/WhyChooseSection";
import ProcessSection from "./ProcessSection/ProcessSection";
import FAQSection from "./FAQSection/FAQSection";
import CTASection from "./CTASection/CTASection";

const AIChatbotExpert: React.FC = () => {
  return (
    <div className={styles.aiChatbotExpertContainer}>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <IndustrySection />
      <TechnologyStack />
      <FeaturesSection />
      <WhyChooseSection />
      <ProcessSection />
      <FAQSection />
      <CTASection />
    </div>
  );
};

export default AIChatbotExpert;

