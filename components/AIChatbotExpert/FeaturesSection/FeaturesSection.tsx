import React from "react";
import styles from "./FeaturesSection.module.scss";

const FeaturesSection: React.FC = () => {
  const features = [
    {
      title: "Natural Language Understanding",
      description:
        "Our chatbots understand context, intent, and nuance—not just keywords. They handle complex questions, follow-up queries, and multi-turn conversations naturally.",
      icon: "🧠",
      color: "green",
    },
    {
      title: "Multimodal Capabilities",
      description:
        "Upload images, documents, or screenshots and get intelligent responses. Perfect for technical support, product identification, or document analysis.",
      icon: "📷",
      color: "orange",
    },
    {
      title: "Personalization",
      description:
        "Chatbots remember previous conversations, user preferences, and purchase history to provide personalized experiences every time.",
      icon: "👤",
      color: "purple",
    },
    {
      title: "Analytics & Insights",
      description:
        "Track conversation metrics, user satisfaction, conversion rates, and engagement patterns with comprehensive analytics dashboards.",
      icon: "📊",
      color: "blue",
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Advanced Capabilities</span>
          <h2 className={styles.sectionTitle}>
            <span className={styles.highlight}>Advanced AI</span> Chatbot Features
          </h2>
          <p className={styles.sectionDescription}>
            Powered by the latest AI technology to deliver exceptional conversational experiences.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${styles.featureCard} ${styles[feature.color]}`}
            >
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{feature.icon}</span>
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

