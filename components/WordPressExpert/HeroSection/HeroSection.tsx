import React from "react";
import { Link } from "@remix-run/react";
import styles from "./HeroSection.module.scss";

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          {/* <div className={styles.badgeContainer}>
            <div className={styles.wordpressBadge}>
              <img src="/icons/wordpress-badge.png" alt="WordPress Expert" />
            </div>
          </div> */}

          <h1 className={styles.heroTitle}>
            Elevate Your Online Presence with{" "}
            <span className={styles.highlight}>WordPress Solutions</span>
          </h1>

          <p className={styles.heroSubtitle}>
            10turtle is a trusted WordPress Expert agency specializing in custom
            WordPress development, themes, plugins, and growth solutions. We
            help businesses create powerful, scalable websites that drive
            results.
          </p>

          <div className={styles.heroActions}>
            <Link
              to="/service/web-development/website-development/wordpress-website-development"
              className={styles.primaryBtn}
            >
              Explore Our WordPress Services
            </Link>
            {/* <Link to="/contact" className={styles.secondaryBtn}>
              Get Free Consultation
            </Link> */}
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>WordPress Sites Built</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>40%</span>
              <span className={styles.statLabel}>
                Of Web Powered by WordPress
              </span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
          </div>
        </div>

        <div className={styles.heroImage}>
          <img
            src="/wordpress/hero.webp"
            alt="WordPress Development Services"
            className={styles.heroImg}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
