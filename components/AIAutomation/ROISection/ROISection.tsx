import React from "react";
import styles from "./ROISection.module.scss";

const ROISection: React.FC = () => {
  const roiMetrics = [
    {
      value: "60-80%",
      label: "Reduction in Manual Task Time",
      description: "Free your team from repetitive work",
      icon: "⏱️",
      color: "green",
    },
    {
      value: "3-5x",
      label: "Increase in Lead Generation Capacity",
      description: "Capture and qualify more prospects",
      icon: "📈",
      color: "orange",
    },
    {
      value: "40-60%",
      label: "Improvement in Response Times",
      description: "Never miss a lead or inquiry",
      icon: "⚡",
      color: "purple",
    },
    {
      value: "50-70%",
      label: "Cost Savings on Repetitive Tasks",
      description: "Reduce operational expenses",
      icon: "💰",
      color: "blue",
    },
    {
      value: "24/7",
      label: "Operations Without Additional Headcount",
      description: "Your business never sleeps",
      icon: "🌐",
      color: "green",
    },
  ];

  return (
    <section className={styles.roiSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Expected Results</span>
          <h2 className={styles.sectionTitle}>
            ROI <span className={styles.highlight}>You Can Expect</span>
          </h2>
          <p className={styles.sectionDescription}>
            Our automation solutions deliver measurable results that directly
            impact your bottom line and operational efficiency.
          </p>
        </div>

        <div className={styles.roiGrid}>
          {roiMetrics.map((metric, index) => (
            <div key={index} className={`${styles.roiCard} ${styles[metric.color]}`}>
              <div className={styles.cardIcon}>{metric.icon}</div>
              <div className={styles.cardValue}>{metric.value}</div>
              <div className={styles.cardLabel}>{metric.label}</div>
              <div className={styles.cardDescription}>{metric.description}</div>
            </div>
          ))}
        </div>

        <div className={styles.ctaBox}>
          <div className={styles.ctaContent}>
            <h3 className={styles.ctaTitle}>
              Ready to see these results for your business?
            </h3>
            <p className={styles.ctaDescription}>
              Schedule a free consultation and discover how automation can
              transform your operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROISection;

