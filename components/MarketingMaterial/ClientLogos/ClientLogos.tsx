import React from "react";
import styles from "./ClientLogos.module.scss";

const clientLogos = [
  { name: "Nike", logo: "/logos/1.png" },
  { name: "Apple", logo: "/logos/2.png" },
  { name: "Google", logo: "/logos/3.png" },
  { name: "Microsoft", logo: "/logos/4.png" },
  { name: "Adobe", logo: "/logos/5.png" },
  { name: "Tesla", logo: "/logos/6.png" },
  { name: "Airbnb", logo: "/logos/7.png" },
  { name: "Spotify", logo: "/logos/8.png" },
  { name: "Netflix", logo: "/logos/9.png" },
  { name: "Uber", logo: "/logos/10.png" },
];

const ClientLogos: React.FC = () => {
  return (
    <section className={styles.clientLogosSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Trusted by <span className={styles.highlight}>Global Brands</span>
          </h2>
          <p className={styles.sectionDescription}>
            We've created marketing materials for Fortune 500 companies and
            innovative startups worldwide
          </p>
        </div>

        <div className={styles.logosContainer}>
          <div className={styles.logosScroll}>
            {[...clientLogos, ...clientLogos].map((client, index) => (
              <div key={index} className={styles.logoItem}>
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className={styles.logoImage}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>2000+</div>
            <div className={styles.statLabel}>Marketing Materials</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>95%</div>
            <div className={styles.statLabel}>Client Retention</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>48hrs</div>
            <div className={styles.statLabel}>Average Turnaround</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>15+</div>
            <div className={styles.statLabel}>Industry Verticals</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
