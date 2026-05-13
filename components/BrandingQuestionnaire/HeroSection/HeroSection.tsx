import React from "react";
import styles from "./HeroSection.module.scss";

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>Logo Design Discovery Questionnaire</h1>
          <p className={styles.subtitle}>
            Help us understand your vision and create a brand identity that
            truly represents your business. This questionnaire will guide us in
            designing a logo that resonates with your target audience and
            reflects your unique value proposition.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

