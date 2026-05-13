import React from "react";
import { Link } from "@remix-run/react";
import styles from "./HeroSection.module.scss";

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.backgroundAnimation}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>

      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>⚡</span>
            <span className={styles.badgeText}>AI-Powered Automation</span>
          </div>

          <h1 className={styles.heroTitle}>
            AI Automation That Works{" "}
            <span className={styles.highlight}>While You Sleep</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Stop doing repetitive tasks manually. As a specialist AI automation
            agency, our experts use n8n, Make.com, and cutting-edge AI to
            streamline your workflows, generate leads, create content, and scale
            your operations.
          </p>

          <div className={styles.heroActions}>
            <Link
              to="/service/ai-services/ai-development"
              className={styles.primaryBtn}
            >
              <span>View AI Development Services</span>
              <span className={styles.btnIcon}>→</span>
            </Link>
            {/* <Link to="/schedulecall" className={styles.secondaryBtn}>
              <span className={styles.btnIcon}>📞</span>
              <span>Schedule Free Consultation</span>
            </Link> */}
          </div>

          <div className={styles.trustIndicators}>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🏆</span>
              <span className={styles.trustText}>ISO 27001 Certified</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>⚡</span>
              <span className={styles.trustText}>1000+ Workflows Built</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🎯</span>
              <span className={styles.trustText}>60-80% Time Saved</span>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualWrapper}>
            <div className={styles.mainCard}>
              <div className={styles.cardHeader}>
                <span className={styles.statusDot}></span>
                <span className={styles.cardTitle}>Automation Running</span>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Tasks Completed</span>
                  <span className={styles.statValue}>2,847</span>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Time Saved</span>
                  <span className={styles.statValue}>142 hours</span>
                </div>
              </div>
            </div>

            <div className={styles.floatingCard1}>
              <span className={styles.cardIcon}>📧</span>
              <div className={styles.cardInfo}>
                <span className={styles.cardLabel}>Email Sent</span>
                <span className={styles.cardStatus}>✓ Automated</span>
              </div>
            </div>

            <div className={styles.floatingCard2}>
              <span className={styles.cardIcon}>💬</span>
              <div className={styles.cardInfo}>
                <span className={styles.cardLabel}>Lead Captured</span>
                <span className={styles.cardStatus}>✓ Qualified</span>
              </div>
            </div>

            <div className={styles.floatingCard3}>
              <span className={styles.cardIcon}>📊</span>
              <div className={styles.cardInfo}>
                <span className={styles.cardLabel}>Report Generated</span>
                <span className={styles.cardStatus}>✓ Complete</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
