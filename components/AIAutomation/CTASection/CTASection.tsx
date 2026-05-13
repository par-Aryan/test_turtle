import React from "react";
import { Link } from "@remix-run/react";
import styles from "./CTASection.module.scss";

const CTASection: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaCard}>
          <div className={styles.decorativeElement1}></div>
          <div className={styles.decorativeElement2}></div>
          <div className={styles.decorativeElement3}></div>

          <div className={styles.ctaContent}>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}>🚀</span>
              <span className={styles.badgeText}>Start Your Automation Journey</span>
            </div>

            <h2 className={styles.ctaTitle}>
              Ready to <span className={styles.highlight}>Automate</span> Your
              Business?
            </h2>

            <p className={styles.ctaDescription}>
              Stop wasting time on repetitive tasks. Let's build intelligent
              automation that works 24/7, scales with your business, and
              delivers measurable ROI.
            </p>

            <div className={styles.ctaActions}>
              <Link to="/contact" className={styles.primaryBtn}>
                <span>Get Started Now</span>
                <span className={styles.btnIcon}>→</span>
              </Link>
              <Link to="/schedulecall" className={styles.secondaryBtn}>
                <span className={styles.btnIcon}>📞</span>
                <span>Schedule Free Consultation</span>
              </Link>
            </div>

            <div className={styles.trustBadges}>
              <div className={styles.trustBadge}>
                <span className={styles.badgeIcon}>✓</span>
                <span className={styles.badgeText}>Free Consultation</span>
              </div>
              <div className={styles.trustBadge}>
                <span className={styles.badgeIcon}>✓</span>
                <span className={styles.badgeText}>Custom Solutions</span>
              </div>
              <div className={styles.trustBadge}>
                <span className={styles.badgeIcon}>✓</span>
                <span className={styles.badgeText}>Ongoing Support</span>
              </div>
              <div className={styles.trustBadge}>
                <span className={styles.badgeIcon}>✓</span>
                <span className={styles.badgeText}>ROI Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

