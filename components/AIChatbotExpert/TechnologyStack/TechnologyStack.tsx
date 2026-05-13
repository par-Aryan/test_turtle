import React from "react";
import styles from "./TechnologyStack.module.scss";

const TechnologyStack: React.FC = () => {
  const aiModels = [
    {
      name: "OpenAI GPT-4",
      description: "Natural conversation and complex reasoning",
      icon: "🤖",
      color: "green",
    },
    {
      name: "Google Gemini",
      description: "Multimodal understanding (text, images, documents)",
      icon: "✨",
      color: "orange",
    },
    {
      name: "Anthropic Claude",
      description: "Long-context understanding and detailed responses",
      icon: "🧠",
      color: "purple",
    },
    {
      name: "Custom Fine-Tuned Models",
      description: "Specialized for your industry and use case",
      icon: "⚙️",
      color: "blue",
    },
  ];

  return (
    <section className={styles.technologySection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>AI Technology</span>
          <h2 className={styles.sectionTitle}>
            Powered by{" "}
            <span className={styles.highlight}>Multi-Model AI Architecture</span>
          </h2>
          <p className={styles.sectionDescription}>
            We leverage the best AI models for different tasks, ensuring optimal 
            performance and accuracy for every conversation.
          </p>
        </div>

        <div className={styles.modelsGrid}>
          {aiModels.map((model, index) => (
            <div
              key={index}
              className={`${styles.modelCard} ${styles[model.color]}`}
            >
              <div className={styles.modelIcon}>{model.icon}</div>
              <h3 className={styles.modelName}>{model.name}</h3>
              <p className={styles.modelDescription}>{model.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.integrationSection}>
          <h3 className={styles.integrationTitle}>
            Seamless Integration with Your Tools
          </h3>
          <div className={styles.integrationGrid}>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>💼</span>
              <span className={styles.integrationName}>CRM Systems</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>📧</span>
              <span className={styles.integrationName}>Email Platforms</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>🛒</span>
              <span className={styles.integrationName}>E-commerce</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>📅</span>
              <span className={styles.integrationName}>Calendars</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>💬</span>
              <span className={styles.integrationName}>Messaging Apps</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>📊</span>
              <span className={styles.integrationName}>Analytics</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>🗄️</span>
              <span className={styles.integrationName}>Databases</span>
            </div>
            <div className={styles.integrationItem}>
              <span className={styles.integrationIcon}>🔌</span>
              <span className={styles.integrationName}>Custom APIs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;
