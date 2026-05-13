import React from "react";
import styles from "./WhyChooseSection.module.scss";

const WhyChooseSection: React.FC = () => {
  const reasons = [
    {
      title: "Proven Expertise",
      description:
        "500+ successful chatbot deployments across diverse industries",
      icon: "🏆",
      color: "green",
    },
    {
      title: "Cutting-Edge Technology",
      description:
        "Latest AI frameworks including GPT-4, BERT, and custom NLP models",
      icon: "🚀",
      color: "blue",
    },
    {
      title: "Customized Solutions",
      description:
        "Every chatbot tailored to your specific business needs and brand voice",
      icon: "⚙️",
      color: "orange",
    },
    {
      title: "Rapid Development",
      description:
        "Rapid agile development with quick turnaround without compromising quality",
      icon: "⚡",
      color: "purple",
    },
    {
      title: "Seamless Integration",
      description:
        "Seamless integration with your existing CRM, helpdesk, and e-commerce tools",
      icon: "🔗",
      color: "green",
    },
    {
      title: "Ongoing Support",
      description: "24/7 technical support and continuous optimization",
      icon: "🛡️",
      color: "blue",
    },
  ];

  return (
    <section className={styles.whyChooseSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Why Choose Us</span>
          <h2 className={styles.sectionTitle}>
            Why Choose <span className={styles.highlight}>10turtle?</span>
          </h2>
          <p className={styles.sectionDescription}>
            Our AI chatbot services come backed by deep experience and a proven
            track record:
          </p>
        </div>

        <div className={styles.reasonsGrid}>
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`${styles.reasonCard} ${styles[reason.color]}`}
            >
              <div className={styles.cardInner}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{reason.icon}</span>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.reasonTitle}>{reason.title}</h3>
                  <p className={styles.reasonDescription}>
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.statsSection}>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>5+</div>
            <div className={styles.statLabel}>Years Experience</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>500+</div>
            <div className={styles.statLabel}>Projects Delivered</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>200+</div>
            <div className={styles.statLabel}>Happy Clients</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>98%</div>
            <div className={styles.statLabel}>Client Retention</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
