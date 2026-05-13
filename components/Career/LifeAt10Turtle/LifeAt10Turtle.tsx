import React from "react";
import styles from "./LifeAt10Turtle.module.scss";

interface FeatureItem {
  text: string;
}

interface FeatureCard {
  icon: string;
  title: string;
  des: any;
}

const LifeAt10Turtle: React.FC = () => {
  const features: FeatureCard[] = [
    {
      icon: "/career/culture/inovation.svg",
      title: "Innovation First",
      des: "We embrace new technologies and creative solutions, encouraging our team to think beyond conventional boundaries. As an AI-driven workplace, we leverage cutting-edge tools to enhance productivity and innovation.",
    },
    {
      icon: "/career/culture/user.svg",
      title: "Collaborative Excellence",
      des: "Success is a team sport. We believe in open communication, knowledge sharing, and collective growth. Our supportive team culture ensures everyone feels valued and heard.",
    },
    {
      icon: "/career/culture/progress.svg",
      title: "Continuous Learning",
      des: "Technology evolves rapidly, and so should we. We invest in our team's continuous development and skill enhancement through diverse project exposure across industries and technologies.",
    },
    {
      icon: "/career/culture/heart.svg",
      title: "Employee-Centric Approach",
      des: "Our HR practices are built around you. We understand that every individual has unique needs, and we're committed to creating policies that support your personal and professional growth.",
    },
    {
      icon: "/career/culture/collab.svg",
      title: "Collaborative Excellence",
      des: "Hard work deserves acknowledgement. Our performance-based rewards system ensures your contributions are celebrated and compensated fairly.",
    },
  ];

  return (
    <section className={styles.lifeSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>
            Our Culture, Values & Work Environment
          </h2>
          <p className={styles.subtitle}>
            Where Innovation Meets Collaboration
          </p>
          <p className={styles.description}>
            At 10turtle, we've cultivated an environment where innovation
            thrives and careers flourish. Our team of passionate developers,
            designers, project managers, and tech enthusiasts work
            collaboratively to deliver world-class solutions while maintaining a
            healthy work-life balance.
          </p>
        </div>

        <div className={styles.contentSection}>
          <h3 className={styles.sectionTitle}>What Drives Us</h3>
          <div className={styles.cardsGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.iconWrapper}>
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className={styles.cardIcon}
                  />
                </div>
                <h4 className={styles.cardTitle}>{feature.title}</h4>
                <p className={styles.cardDescription}>{feature.des}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifeAt10Turtle;
