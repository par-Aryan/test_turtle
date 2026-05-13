import React from "react";
import { Link } from "@remix-run/react";
import styles from "./HeroSection.module.scss";

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeText}>🤖 Custom AI Solutions</span>
          </div>

          <h1 className={styles.heroTitle}>
            Custom <span className={styles.highlight}>AI Chatbots</span> That
            Actually Understand Your Business
          </h1>

          <p className={styles.heroSubtitle}>
            Built with OpenAI, Gemini, and Claude. Our AI chatbots don't just
            answer questions—they qualify leads, book appointments, provide
            support, and drive conversions 24/7.
          </p>

          <div className={styles.heroActions}>
            <Link
              to="/service/ai-services/chatbot-development/ai-chatbot-development"
              className={styles.primaryBtn}
            >
              Get Started Today
            </Link>
            {/* <Link to="/schedulecall" className={styles.secondaryBtn}>
              Schedule a Consultation
            </Link> */}
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>GPT-4</h3>
              <p className={styles.statLabel}>OpenAI Powered</p>
            </div>
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>24/7</h3>
              <p className={styles.statLabel}>Always Available</p>
            </div>
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>Custom</h3>
              <p className={styles.statLabel}>Trained on Your Business</p>
            </div>
          </div>
        </div>

        <div className={styles.heroImage}>
          <div className={styles.imageWrapper}>
            <img
              src="/chatbot/aichatbot.jpg"
              alt="AI Chatbot Development Services"
              className={styles.heroImg}
            />
            <div className={styles.floatingCard1}>
              <span>💬 Natural Language Processing</span>
            </div>
            <div className={styles.floatingCard2}>
              <span>🎯 Context-Aware Responses</span>
            </div>
            <div className={styles.floatingCard3}>
              <span>🚀 Multi-Platform Integration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
