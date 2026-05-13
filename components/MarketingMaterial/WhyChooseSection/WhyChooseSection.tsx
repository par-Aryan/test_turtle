import React from "react";
import styles from "./WhyChooseSection.module.scss";

interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
  stats?: string;
}

const whyChooseItems: WhyChooseItem[] = [
  {
    icon: "/marketingmaterial/icon/trophy.svg",
    title: "Award-Winning Creative Team",
    description:
      "Our designers have won multiple industry awards and bring years of experience in creating compelling marketing materials.",
    stats: "50+ Awards",
  },
  {
    icon: "/marketingmaterial/icon/lighting.svg",
    title: "Lightning-Fast Turnaround",
    description:
      "We understand deadlines matter. Our streamlined process delivers high-quality materials in record time.",
    stats: "48-72 Hours",
  },
  {
    icon: "/marketingmaterial/icon/expert.svg",
    title: "Brand Strategy Expertise",
    description:
      "We don't just create materials, we ensure they align with your brand strategy and marketing objectives.",
    stats: "500+ Brands",
  },
  {
    icon: "/marketingmaterial/icon/print.svg",
    title: "Print & Digital Mastery",
    description:
      "Complete expertise in both print and digital formats, ensuring your materials work perfectly across all mediums.",
    stats: "All Formats",
  },
  {
    icon: "/marketingmaterial/icon/unlimitedrevision.svg",
    title: "Unlimited Revisions",
    description:
      "We work with you until you're completely satisfied. No limits on revisions during the design process.",
    stats: "100% Satisfaction",
  },
  {
    icon: "/marketingmaterial/icon/mult.svg",
    title: "Multi-Industry Experience",
    description:
      "Experience across 15+ industries means we understand the unique needs and requirements of your sector.",
    stats: "15+ Industries",
  },
];

const WhyChooseSection: React.FC = () => {
  return (
    <section className={styles.whyChooseSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>Why Choose Us</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Why We're the{" "}
            <span className={styles.highlight}>Preferred Choice</span> for
            Marketing Materials
          </h2>
          <p className={styles.sectionDescription}>
            Choose 10Turtle for exceptional creative talent, industry expertise,
            and a proven track record of delivering materials that drive
            results.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {whyChooseItems.map((item, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.cardHeader}>
                <div className={styles.featureIcon}>
                  <img src={item.icon} alt={item.title} />
                </div>
                {item.stats && (
                  <div className={styles.statsBadge}>{item.stats}</div>
                )}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.featureTitle}>{item.title}</h3>
                <p className={styles.featureDescription}>{item.description}</p>
              </div>
              {/* <div className={styles.cardHover}>
                <div className={styles.hoverIcon}>→</div>
              </div> */}
            </div>
          ))}
        </div>

        {/* <div className={styles.bottomSection}>
          <div className={styles.testimonialCard}>
            <div className={styles.testimonialContent}>
              <div className={styles.quote}>"</div>
              <p className={styles.testimonialText}>
                "10Turtle transformed our marketing approach with stunning
                materials that perfectly captured our brand essence. The
                response from our customers has been incredible."
              </p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorInfo}>
                  <h4>David Kim</h4>
                  <span>Marketing Director, InnovateCorp</span>
                </div>
                <div className={styles.rating}>{"★".repeat(5)}</div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default WhyChooseSection;
