import React from "react";
import { Link } from "@remix-run/react";
import styles from "./WhyChooseSection.module.scss";

const WhyChooseSection: React.FC = () => {
  const reasons = [
    {
      icon: "/shopify/shopify.webp",
      title: "Shopify Certified Experts",
      description:
        "We are officially accredited by Shopify as trusted experts with proven track record of successful projects.",
    },
    {
      icon: "/shopify/expert.webp",
      title: "Extensive Experience",
      description:
        "Years of experience working with brands across various industries, from startups to enterprise-level businesses.",
    },
    {
      icon: "/shopify/growth.webp",
      title: "Growth-Centric Approach",
      description:
        "Our strategies are designed with growth in mind, considering your business goals at the heart of everything we do.",
    },
    {
      icon: "/shopify/service.webp",
      title: "Full-Service Agency",
      description:
        "From design and development to marketing and support, we provide comprehensive Shopify solutions under one roof.",
    },
    {
      icon: "/shopify/result.webp",
      title: "Proven Results",
      description:
        "Our portfolio showcases successful projects that have helped brands increase conversions and grow their revenue.",
    },
    {
      icon: "/shopify/partnership.webp",
      title: "Ongoing Partnership",
      description:
        "We believe in long-term partnerships, providing continuous support and optimization to ensure your success.",
    },
  ];

  return (
    <section className={styles.whyChooseSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Why choose a Shopify experts accredited agency?
          </h2>
          <p className={styles.sectionDescription}>
            The Shopify community is large and it can be hard to know where to
            look. When choosing your next Shopify agency partner, you must look
            for those who have been accredited by Shopify directly.
          </p>
          <p className={styles.sectionDescription}>
            Working with certified Shopify Experts means partnering with
            professionals who have been vetted and approved by Shopify directly
            — giving you confidence that the team behind your store has the
            proven expertise to deliver results.
          </p>
          <p className={styles.sectionDescription}>
            Here's why 10turtle stands out: Shopify Certified Experts with a
            proven track record. Years of experience working with brands across
            various industries, from startups to enterprise-level businesses.
            Growth-centric strategies designed with your business goals at the
            heart of everything we do. Full-service delivery — from design and
            development to marketing and support — all under one roof.
          </p>
        </div>

        <div className={styles.reasonsGrid}>
          {reasons.map((reason, index) => (
            <div key={index} className={styles.reasonCard}>
              <div className={styles.iconContainer}>
                <img
                  src={reason.icon}
                  alt={reason.title}
                  className={styles.reasonIcon}
                />
              </div>
              <h3 className={styles.reasonTitle}>{reason.title}</h3>
              <p className={styles.reasonDescription}>{reason.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.accreditation}>
          <div className={styles.accreditationContent}>
            <div className={styles.textContent}>
              <h3 className={styles.accreditationTitle}>
                We are proud that 10turtle is a recognised Shopify Plus Partner
              </h3>
              <p className={styles.accreditationDescription}>
                Achieved by our wealth of work amongst fast-growing and
                large-scale ecommerce businesses. Shopify offers several
                different partner tiers, and we've earned the highest level of
                partnership through our expertise and proven results.
              </p>
              <div className={styles.actionButtons}>
                <Link to="/contact" className={styles.primaryBtn}>
                  Get in touch
                </Link>
                <Link to="/work" className={styles.secondaryBtn}>
                  View Our Work
                </Link>
              </div>
            </div>
            <div className={styles.badgeContainer}>
              <img
                src="/shopify/caffin.webp"
                alt="Shopify Plus Partner Badge"
                className={styles.partnerBadge}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
