import React from "react";
import styles from "./AIAutomation.module.scss";
import HeroSection from "./HeroSection/HeroSection";
import IntroSection from "./IntroSection/IntroSection";
import ServicesGrid from "./ServicesGrid/ServicesGrid";
import WhyChooseSection from "./WhyChooseSection/WhyChooseSection";
import ToolsSection from "./ToolsSection/ToolsSection";
import ROISection from "./ROISection/ROISection";
import CTASection from "./CTASection/CTASection";

const AIAutomation: React.FC = () => {
  return (
    <div className={styles.aiAutomationContainer}>
      <HeroSection />
      <IntroSection />
      <ServicesGrid />
      <WhyChooseSection />
      <ToolsSection />
      <ROISection />
      <CTASection />
    </div>
  );
};

export default AIAutomation;

