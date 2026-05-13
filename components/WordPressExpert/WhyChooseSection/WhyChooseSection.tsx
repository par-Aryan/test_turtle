import React from "react";
import styles from "./WhyChooseSection.module.scss";

const WhyChooseSection: React.FC = () => {
  const reasons = [
    {
      icon: "🎯",
      title: "Expertise",
      description:
        "Our team of WordPress developers has years of experience in creating high-quality websites.",
    },
    {
      icon: "🎨",
      title: "Customization",
      description:
        "We provide tailor-made solutions that align with your business goals and brand identity.",
    },
    {
      icon: "👥",
      title: "Client Focus",
      description:
        "We prioritize understanding your needs and delivering solutions that drive results.",
    },
    {
      icon: "🛠",
      title: "Support",
      description:
        "We offer ongoing support to ensure your website remains secure and performs optimally.",
    },
    {
      icon: "⚡",
      title: "Performance",
      description:
        "We build fast, secure, and scalable WordPress websites that deliver exceptional user experience.",
    },
    {
      icon: "🚀",
      title: "Growth Focused",
      description:
        "Our solutions are designed to scale with your business and support your long-term growth.",
    },
  ];

  return (
    <section className={styles.whyChooseSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <div className={styles.badge}>
              <span>🔧 Why Work with Us?</span>
            </div>

            <h2 className={styles.sectionTitle}>
              Your Trusted{" "}
              <span className={styles.highlight}>WordPress Partner</span>
            </h2>

            <p className={styles.description}>
              At 10turtle, we combine technical expertise with creative vision
              to deliver WordPress solutions that not only look great but also
              drive business results. Here's why businesses choose us as their
              WordPress partner.
            </p>

            <div className={styles.reasonsGrid}>
              {reasons.map((reason, index) => (
                <div key={index} className={styles.reasonCard}>
                  <div className={styles.reasonIcon}>
                    <span>{reason.icon}</span>
                  </div>
                  <div className={styles.reasonContent}>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.imageContent}>
            <div className={styles.statsCard}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>WordPress Sites</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>5+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>98%</span>
                <span className={styles.statLabel}>Client Satisfaction</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>24/7</span>
                <span className={styles.statLabel}>Support</span>
              </div>
            </div>

            <img
              src="/wordpress/whywork.webp"
              alt="WordPress Development Team"
              className={styles.teamImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
