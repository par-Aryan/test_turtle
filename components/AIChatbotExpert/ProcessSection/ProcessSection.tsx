import React from "react";
import styles from "./ProcessSection.module.scss";

const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery & Analysis",
      description:
        "We begin by understanding your business goals, target audience, and specific requirements to create a tailored chatbot strategy.",
      icon: "🔍",
    },
    {
      number: "02",
      title: "Design & Planning",
      description:
        "Our team designs conversation flows, defines user personas, and creates a comprehensive blueprint for your chatbot.",
      icon: "📐",
    },
    {
      number: "03",
      title: "Development & Training",
      description:
        "We build and train your AI chatbot using advanced NLP models, integrating it with your systems and data sources.",
      icon: "⚙️",
    },
    {
      number: "04",
      title: "Testing & Refinement",
      description:
        "Rigorous testing ensures accuracy, performance, and seamless user experience across all platforms and scenarios.",
      icon: "🧪",
    },
    {
      number: "05",
      title: "Deployment & Launch",
      description:
        "We deploy your chatbot to production environments and ensure smooth integration with your existing infrastructure.",
      icon: "🚀",
    },
    {
      number: "06",
      title: "Monitor & Optimize",
      description:
        "Continuous monitoring and optimization based on real-world data to improve performance and user satisfaction.",
      icon: "📊",
    },
  ];

  return (
    <section className={styles.processSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Our Process</span>
          <h2 className={styles.sectionTitle}>
            How We Build Your{" "}
            <span className={styles.highlight}>AI Chatbot</span>
          </h2>
          <p className={styles.sectionDescription}>
            Our proven 6-step process ensures delivery of high-quality chatbot
            solutions that exceed expectations and drive results.
          </p>
        </div>

        <div className={styles.processTimeline}>
          {steps.map((step, index) => (
            <div key={index} className={styles.processStep}>
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={styles.stepConnector}></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

