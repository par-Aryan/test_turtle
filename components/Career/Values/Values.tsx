import React from "react";
import styles from "./Values.module.scss";

interface ValueCard {
  icon: string;
  title: string;
  description: string;
}

const Values: React.FC = () => {
  const values: ValueCard[] = [
    {
      icon: "💡",
      title: "Innovation First",
      description:
        "We embrace new technologies and creative solutions, encouraging our team to think beyond conventional boundaries.",
    },
    {
      icon: "🤝",
      title: "Collaborative Excellence",
      description:
        "Success is a team sport. We believe in open communication, knowledge sharing, and collective growth.",
    },
    {
      icon: "⚖️",
      title: "Work-Life Harmony",
      description:
        "Your personal life matters. Our 5.5-day work week and flexible policies ensure you have time for what's important.",
    },
    {
      icon: "📖",
      title: "Continuous Learning",
      description:
        "Technology evolves rapidly, and so should we. We invest in our team's continuous development and skill enhancement.",
    },
    {
      icon: "🏅",
      title: "Recognition & Rewards",
      description:
        "Hard work deserves acknowledgment. From monthly performance awards to career advancement, we celebrate success.",
    },
  ];

  return (
    <section className={styles.valuesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>OUR VALUES</h2>
          <p className={styles.subtitle}>What Drives Us</p>
        </div>

        <div className={styles.valuesGrid}>
          {values.map((value, index) => (
            <div key={index} className={styles.valueCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{value.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{value.title}</h3>
              <p className={styles.cardDescription}>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
