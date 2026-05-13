import React from "react";
import { Link } from "@remix-run/react";
import styles from "./CTASection.module.scss";

const CTASection: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaCard}>
          <div className={styles.ctaContent}>
            <div className={styles.badge}>
              <span className={styles.badgeText}>🚀 Ready to Get Started?</span>
            </div>
            <h2 className={styles.ctaTitle}>
              Transform Your Business with{" "}
              <span className={styles.highlight}>AI-Powered Chatbots</span>
            </h2>
            <p className={styles.ctaDescription}>
              Join hundreds of successful businesses that have revolutionized
              their customer engagement with our intelligent chatbot solutions.
              Let's build something amazing together!
            </p>
            <div className={styles.ctaActions}>
              <Link to="/contact" className={styles.primaryBtn}>
                Start Your Project
              </Link>
              <Link to="/schedulecall" className={styles.secondaryBtn}>
                Schedule a Call
              </Link>
            </div>
            <div className={styles.ctaFeatures}>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon}>✓</span>
                <span className={styles.featureText}>Free Consultation</span>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon}>✓</span>
                <span className={styles.featureText}>Custom Solutions</span>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon}>✓</span>
                <span className={styles.featureText}>24/7 Support</span>
              </div>
            </div>
          </div>
          <div className={styles.ctaVisual}>
            <div className={styles.visualWrapper}>
              <img
                src="/chatbot3.svg"
                alt="AI Chatbot"
                className={styles.ctaImage}
              />
              <div className={styles.floatingElement1}>
                <span>💬</span>
              </div>
              <div className={styles.floatingElement2}>
                <span>🤖</span>
              </div>
              <div className={styles.floatingElement3}>
                <span>⚡</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

