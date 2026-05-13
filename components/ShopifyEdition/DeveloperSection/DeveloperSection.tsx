import React from "react";
import styles from "./DeveloperSection.module.scss";

const DeveloperSection = () => {
  const features = [
    {
      category: "Technology + Systems",
      items: [
        {
          title: "Build scalable brand platforms",
          description:
            "Design and ship reliable web experiences that connect brand storytelling, performance goals, and operational flexibility.",
          link: "View technical approach",
        },
        {
          title: "Automate creative-production workflows",
          description:
            "Reduce handoffs with smart workflows for asset approvals, localization, and multi-market publishing.",
          link: "See workflow model",
        },
        {
          title: "Performance-ready infrastructure",
          description:
            "Build resilient foundations with monitoring, QA guardrails, and release processes built for global campaigns.",
          link: "Read implementation guide",
        },
      ],
    },
    {
      category: "Experiences + Integrations",
      items: [
        {
          title: "Interactive brand experiences",
          description:
            "Create immersive digital experiences that combine motion, storytelling, and utility to increase engagement.",
          link: "Explore use cases",
        },
        {
          title: "Connected tool ecosystem",
          description:
            "Integrate analytics, CRM, CMS, and media workflows so teams can move faster without sacrificing brand consistency.",
          link: "Review integrations",
        },
      ],
    },
  ];

  return (
    <section id="developer" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Technology Studio</h2>
        </div>

        <div className={styles.categories}>
          {features.map((category, catIndex) => (
            <div key={catIndex} className={styles.category}>
              <h3 className={styles.categoryTitle}>{category.category}</h3>
              <div className={styles.featuresGrid}>
                {category.items.map((feature, index) => (
                  <div key={index} className={styles.feature}>
                    <h4 className={styles.featureTitle}>{feature.title}</h4>
                    <p className={styles.featureDescription}>
                      {feature.description}
                    </p>
                    {feature.link && (
                      <a href="#" className={styles.link}>
                        {feature.link}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
