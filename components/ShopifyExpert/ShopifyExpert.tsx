import React from "react";
import styles from "./ShopifyExpert.module.scss";
import CTASection from "./CTASection/CTASection";
import HeroSection from "./HeroSection/HeroSection";
import ClientLogos from "./ClientLogos/ClientLogos";
import AboutSection from "./AboutSection/AboutSection";
import ServicesSection from "./ServicesSection/ServicesSection";
import WhyChooseSection from "./WhyChooseSection/WhyChooseSection";
import PortfolioSection from "./PortfolioSection/PortfolioSection";
import FAQSection from "./FAQSection/FAQSection";

const ShopifyExpert: React.FC = () => {
  return (
    <div className={styles.shopifyExpertContainer}>
      <HeroSection />
      <ClientLogos />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <PortfolioSection />
      <FAQSection />
      <CTASection />
    </div>
  );
};

export default ShopifyExpert;
