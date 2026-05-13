import React from "react";
import styles from "./Internship.module.scss";

interface Benefit {
  text: string;
}

interface Domain {
  icon: string;
  iconBg: string;
  title: string;
}

const Internship: React.FC = () => {
  const benefits: Benefit[] = [
    { text: "Real-world project experience" },
    { text: "Potential for full-time employment" },
    { text: "Exposure to latest technologies" },
    { text: "Mentorship from senior developers" },
    { text: "Stipend and learning opportunities" },
  ];

  const domains: Domain[] = [
    {
      icon: "/career/internship/code.svg",
      iconBg: "#4c5fd5",
      title: "Software Development",
    },
    {
      icon: "/career/internship/uiux.svg",
      iconBg: "#3ab795",
      title: "UI/UX Design",
    },
    {
      icon: "/career/internship/quality.svg",
      iconBg: "#e8743b",
      title: "Quality Assurance",
    },
    {
      icon: "/career/internship/digital.svg",
      iconBg: "#8b5cf6",
      title: "Digital Marketing",
    },
    {
      icon: "/career/internship/graphic.svg",
      iconBg: "#8b5cf6",
      title: "Graphic Design",
    },
    {
      icon: "/career/internship/work.svg",
      iconBg: "#22baa0",
      title: "Business Development",
    },
  ];

  return (
    <section className={styles.internshipSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>STUDENT & INTERNSHIP PROGRAMS</h2>
          <p className={styles.subtitle}>Start Your Career With 10turtle</p>
          <p className={styles.description}>
            We believe in nurturing young talent. Our internship programs offer:
          </p>
        </div>

        <div className={styles.benefitsGrid}>
          <div className={styles.benefitsColumn}>
            {benefits.slice(0, 3).map((benefit, index) => (
              <div key={index} className={styles.benefitItem}>
                <div className={styles.checkIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className={styles.benefitText}>{benefit.text}</span>
              </div>
            ))}
          </div>
          <div className={styles.benefitsColumn}>
            {benefits.slice(3, 5).map((benefit, index) => (
              <div key={index} className={styles.benefitItem}>
                <div className={styles.checkIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className={styles.benefitText}>{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.domainsSection}>
          <h3 className={styles.domainsTitle}>Available Internship Domains:</h3>
          <div className={styles.domainsGrid}>
            {domains.map((domain, index) => (
              <div key={index} className={styles.domainCard}>
                <div className={styles.domainIcon}>
                  <img src={domain.icon} alt={domain.title} />
                </div>
                <h4 className={styles.domainTitle}>{domain.title}</h4>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>
            Interested in our internship programs?
          </p>
          <a href="mailto:hr@10turtle.com">
            <button className={styles.applyButton}>Apply For Internship</button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Internship;
