import React from "react";
import styles from "./WordPressExpert.module.scss";
import HeroSection from "./HeroSection/HeroSection";
import ClientLogos from "./ClientLogos/ClientLogos";
import AboutSection from "./AboutSection/AboutSection";
import ServicesSection from "./ServicesSection/ServicesSection";
import WhyChooseSection from "./WhyChooseSection/WhyChooseSection";
import PricingSection from "./PricingSection/PricingSection";
import PortfolioSection from "./PortfolioSection/PortfolioSection";
import FAQSection from "./FAQSection/FAQSection";
import CTASection from "./CTASection/CTASection";

const WordPressExpert: React.FC = () => {
  return (
    <div className={styles.wordpressExpertContainer}>
      <HeroSection />
      <ClientLogos />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      {/* <PricingSection /> */}
      <PortfolioSection />
      <FAQSection />
      <CTASection />
    </div>
  );
};

export default WordPressExpert;
