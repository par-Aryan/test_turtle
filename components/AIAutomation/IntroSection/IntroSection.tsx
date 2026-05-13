import React from "react";
import styles from "./IntroSection.module.scss";

const IntroSection: React.FC = () => {
  return (
    <section className={styles.introSection}>
      <div className={styles.container}>
        <div className={styles.introContent}>
          <span className={styles.sectionLabel}>The Reality of Automation</span>
          <h2 className={styles.sectionTitle}>
            Automation Isn't the Future—
            <span className={styles.highlight}>It's Now</span>
          </h2>
          <div className={styles.description}>
            <p>
              Every hour your team spends on repetitive tasks is an hour not
              spent on growth. At 10turtle, we build intelligent automation
              systems that handle the mundane so your team can focus on what
              matters: strategy, creativity, and revenue generation. Our AI
              automation services are trusted by businesses worldwide to deliver
              measurable efficiency gains from day one.
            </p>
            <p>
              Our AI automation services cover everything from lead generation
              to content creation, eliminating the workflows that slow you down.
              Our expert team combines the power of n8n, Make.com, and
              cutting-edge AI to create custom automation solutions that work
              tirelessly for your business.
            </p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>⚡</div>
              <div className={styles.statContent}>
                <div className={styles.statNumber}>60-80%</div>
                <div className={styles.statLabel}>Time Reduction</div>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>📈</div>
              <div className={styles.statContent}>
                <div className={styles.statNumber}>3-5x</div>
                <div className={styles.statLabel}>Lead Gen Capacity</div>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>💰</div>
              <div className={styles.statContent}>
                <div className={styles.statNumber}>50-70%</div>
                <div className={styles.statLabel}>Cost Savings</div>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}>🕐</div>
              <div className={styles.statContent}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>Operations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
