import React from "react";
import styles from "./ReadyToJoin.module.scss";

interface BenefitCard {
  icon: JSX.Element;
  title: string;
}

const ReadyToJoin: React.FC = () => {
  const benefits: BenefitCard[] = [
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      title: "Values Your Time",
    },
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
      title: "Recognizes Efforts",
    },
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: "Invests in Growth",
    },
  ];

  return (
    <section className={styles.readyToJoinSection}>
      <div className={styles.container}>
        <div className={styles.contentBox}>
          <h2 className={styles.mainTitle}>
            READY TO JOIN THE BEST WORKPLACE IN THE REGION?
          </h2>

          <p className={styles.description}>
            Don't just take a job;{" "}
            <span className={styles.highlight}>build a career.</span> At
            10turtle, you'll find more than competitive compensation and
            benefits. You'll discover a workplace that values your time,
            recognizes your efforts, and invests in your growth.
          </p>

          <p className={styles.subtitle}>
            Your journey to a rewarding career starts here.
          </p>

          <div className={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <div key={index} className={styles.benefitCard}>
                <div className={styles.iconWrapper}>{benefit.icon}</div>
                <h3 className={styles.cardTitle}>{benefit.title}</h3>
              </div>
            ))}
          </div>

          <div className={styles.ctaSection}>
            <a href="mailto:hr@10turtle.com">
              <button className={styles.emailButton}>Apply Now</button>
            </a>
          </div>
          <p className={styles.disclaimer}>
            10turtle is an equal opportunity employer. We celebrate diversity
            and are committed to creating an inclusive environment for all
            employees.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReadyToJoin;
