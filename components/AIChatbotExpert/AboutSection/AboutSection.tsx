import React from "react";
import styles from "./AboutSection.module.scss";

const AboutSection: React.FC = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Why Choose Us</span>
            <h2 className={styles.sectionTitle}>
              Your Website Needs a Salesperson{" "}
              <span className={styles.highlight}>That Never Sleeps</span>
            </h2>
            <p className={styles.sectionDescription}>
              Generic chatbots frustrate customers with canned responses. At
              10turtle, our AI chatbot services are built around your specific
              business, products, and customer needs. Powered by cutting-edge AI
              models like GPT-4, Claude, and Gemini, our chatbots deliver
              human-like conversations that actually help your customers — and
              your bottom line.
            </p>
          </div>

          <div className={styles.sectionHeader} style={{ marginTop: "60px" }}>
            <h3 className={styles.subsectionTitle}>
              What Makes Our{" "}
              <span className={styles.highlight}>AI Chatbots Different</span>
            </h3>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>🎯</span>
              </div>
              <h3 className={styles.featureTitle}>
                Custom-Trained on Your Business
              </h3>
              <p className={styles.featureDescription}>
                We don't deploy generic bots. Every chatbot we build is trained
                on your website content, product catalog, FAQs, documentation,
                and business processes. The result? A chatbot that truly
                understands your business and provides accurate, helpful
                responses.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>🤖</span>
              </div>
              <h3 className={styles.featureTitle}>
                Multi-Model AI Architecture
              </h3>
              <p className={styles.featureDescription}>
                We leverage the best AI models for different tasks: OpenAI GPT-4
                for natural conversation, Google Gemini for multimodal
                understanding, Anthropic Claude for long-context responses, and
                custom fine-tuned models specialized for your industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
