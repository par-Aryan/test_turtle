import React from "react";
import { Link } from "@remix-run/react";
import styles from "./CTASection.module.scss";

const CTASection: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaContent}>
          <div className={styles.textContent}>
            <h2 className={styles.ctaTitle}>
              Transform your online presence with a{" "}
              <span className={styles.highlight}>Custom WordPress website</span>
            </h2>

            <p className={styles.ctaDescription}>
              Contact us today to discuss your project and learn how we can help
              you succeed with a powerful, scalable WordPress solution that
              drives results.
            </p>

            <div className={styles.ctaActions}>
              <Link to="/contact" className={styles.primaryButton}>
                Get a Quote
              </Link>
              <Link to="/service" className={styles.secondaryButton}>
                View Our Services
              </Link>
            </div>

            <div className={styles.trustIndicators}>
              <div className={styles.indicator}>
                <span className={styles.indicatorIcon}>🏆</span>
                <span>Award-winning team</span>
              </div>
              <div className={styles.indicator}>
                <span className={styles.indicatorIcon}>⚡</span>
                <span>Fast delivery</span>
              </div>
              <div className={styles.indicator}>
                <span className={styles.indicatorIcon}>🔒</span>
                <span>100% secure</span>
              </div>
              <div className={styles.indicator}>
                <span className={styles.indicatorIcon}>💯</span>
                <span>Client satisfaction</span>
              </div>
            </div>
          </div>

          <div className={styles.imageContent}>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <span>📍</span>
                </div>
                <div className={styles.contactDetails}>
                  <h4>Address</h4>
                  <p>India (HQ), USA, Canada and Dubai</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <span>📞</span>
                </div>
                <div className={styles.contactDetails}>
                  <h4>Phone</h4>
                  <p>+1 (443) 303-9527</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <span>✉️</span>
                </div>
                <div className={styles.contactDetails}>
                  <h4>Email</h4>
                  <p>hey@10turtle.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
