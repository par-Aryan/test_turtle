import React from "react";
import styles from "./WhyChooseSection.module.scss";

const WhyChooseSection: React.FC = () => {
  const reasons = [
    {
      icon: "🎨",
      title: "Custom Solutions",
      description: "Built for your specific workflows, not generic templates",
    },
    {
      icon: "🔧",
      title: "No-Code & Low-Code",
      description: "Easy to maintain and modify without technical expertise",
    },
    {
      icon: "📊",
      title: "Scalable Architecture",
      description: "Grows with your business, handles increasing volumes",
    },
    {
      icon: "🔐",
      title: "Security First",
      description: "ISO 27001 certified processes and data protection",
    },
    {
      icon: "💰",
      title: "ROI Focused",
      description: "Measurable time and cost savings from day one",
    },
    {
      icon: "🛡️",
      title: "Ongoing Support",
      description: "We maintain and optimize your automations continuously",
    },
    // {
    //   icon: "📚",
    //   title: "Training Included",
    //   description: "Your team learns to manage and modify workflows",
    // },
  ];

  return (
    <section className={styles.whyChooseSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Why Choose Us</span>
          <h2 className={styles.sectionTitle}>
            Why Choose <span className={styles.highlight}>10turtle</span> for AI
            Automation?
          </h2>
          <p className={styles.sectionDescription}>
            We don't just automate tasks — as a proven AI automation agency, we
            transform business operations with intelligent, scalable solutions
            that deliver real results. Every solution is custom-built for your
            specific workflows, maintained on a no-code or low-code
            architecture, ISO 27001 certified, and backed by ongoing support and
            continuous optimization.
          </p>
        </div>

        <div className={styles.reasonsGrid}>
          {reasons.map((reason, index) => (
            <div key={index} className={styles.reasonCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{reason.icon}</span>
              </div>
              <h3 className={styles.reasonTitle}>{reason.title}</h3>
              <p className={styles.reasonDescription}>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
