import React from "react";
import styles from "./IndustrySection.module.scss";

const IndustrySection: React.FC = () => {
  const industries = [
    {
      title: "Healthcare",
      icon: "🏥",
      color: "green",
      features: [
        "Appointment scheduling",
        "Symptom checking (non-diagnostic)",
        "Patient intake forms",
        "Insurance verification",
        "Prescription refills",
        "HIPAA-compliant conversations",
      ],
    },
    {
      title: "Real Estate",
      icon: "🏠",
      color: "orange",
      features: [
        "Property search and recommendations",
        "Virtual tour scheduling",
        "Mortgage pre-qualification",
        "Neighborhood information",
        "Document collection",
        "Agent matching",
      ],
    },
    {
      title: "Education",
      icon: "🎓",
      color: "purple",
      features: [
        "Course recommendations",
        "Admissions assistance",
        "Student support",
        "Assignment help",
        "Campus information",
        "Application tracking",
      ],
    },
    {
      title: "Financial Services",
      icon: "💳",
      color: "blue",
      features: [
        "Account inquiries",
        "Transaction history",
        "Loan applications",
        "Investment guidance",
        "Fraud alerts",
        "Compliance-ready conversations",
      ],
    },
  ];

  return (
    <section className={styles.industrySection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Industry Solutions</span>
          <h2 className={styles.sectionTitle}>
            <span className={styles.highlight}>Industry-Specific</span> Chatbots
          </h2>
          <p className={styles.sectionDescription}>
            Tailored AI chatbot solutions designed for the unique needs of your industry.
          </p>
        </div>

        <div className={styles.industriesGrid}>
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`${styles.industryCard} ${styles[industry.color]}`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{industry.icon}</span>
                </div>
                <h3 className={styles.industryTitle}>{industry.title}</h3>
              </div>
              <ul className={styles.featureList}>
                {industry.features.map((feature, idx) => (
                  <li key={idx} className={styles.featureItem}>
                    <span className={styles.checkIcon}>✓</span>
                    <span className={styles.featureText}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySection;

