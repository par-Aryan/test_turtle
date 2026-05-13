import React from "react";
import styles from "./TrialSection.module.scss";

const TrialSection = () => {
  const projects = [
    {
      title: "Landing Page Design",
      description: "(1 Pages)",
      icon: "📄",
    },
    {
      title: "Webflow Development",
      description: "(1 Pages)",
      icon: "🌐",
    },
    {
      title: "Logo Design",
      description: "(1 concept)",
      icon: "🎨",
    },
    {
      title: "Mobile App Design",
      description: "(up to 3 screens)",
      icon: "📱",
    },
    {
      title: "Web App Design",
      description: "(up to 2 screens)",
      icon: "💻",
    },
  ];

  return (
    <section className={styles.trialSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Still unsure? Try our trial project ! Choose any one.
          </h2>
          <button className={styles.startButton}>Start Trial Now</button>
        </div>

        <div className={styles.projectsCard}>
          <h3 className={styles.pricing}>
            Get <span>5 hours</span> of work for just <span>$100.</span>
          </h3>

          <div className={styles.projectsList}>
            {projects.map((project, index) => (
              <div key={index} className={styles.projectItem}>
                <span className={styles.icon}>{project.icon}</span>
                <div className={styles.projectInfo}>
                  <div className={styles.projectTitle}>{project.title}</div>
                  <div className={styles.projectDescription}>
                    {project.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrialSection;
