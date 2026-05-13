import React from "react";
import HeroSection from "./HeroSection/HeroSection";
import QuestionnaireForm from "./QuestionnaireForm/QuestionnaireForm";
import styles from "./BrandingQuestionnaire.module.scss";

const BrandingQuestionnaire: React.FC = () => {
  return (
    <div className={styles.brandingQuestionnaire}>
      <HeroSection />
      <QuestionnaireForm />
    </div>
  );
};

export default BrandingQuestionnaire;

