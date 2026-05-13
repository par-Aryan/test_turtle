import React from "react";
import styles from "./MarketingMaterial.module.scss";
import HeroSection from "./HeroSection/HeroSection";
import ClientLogos from "./ClientLogos/ClientLogos";
import PortfolioSection from "./PortfolioSection/PortfolioSection";
import ServicesSection from "./ServicesSection/ServicesSection";
import WhyChooseSection from "./WhyChooseSection/WhyChooseSection";
import PricingSection from "./PricingSection/PricingSection";
import FAQSection from "./FAQSection/FAQSection";
import CTASection from "./CTASection/CTASection";

const MarketingMaterial: React.FC = () => {
  return (
    <div className={styles.marketingMaterialContainer}>
      <HeroSection />
      <ClientLogos />
      <PortfolioSection />
      <ServicesSection />
      <WhyChooseSection />
      {/* <PricingSection /> */}
      <FAQSection />
      <CTASection />
    </div>
  );
};

export default MarketingMaterial;
