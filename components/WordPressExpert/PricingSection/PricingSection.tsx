import React from "react";
import { Link } from "@remix-run/react";
import styles from "./PricingSection.module.scss";

const PricingSection: React.FC = () => {
  const pricingPlans = [
    {
      name: "Standard",
      price: "7000",
      currency: "AED",
      description:
        "Perfect for new businesses looking to establish an online presence.",
      features: [
        "5 - 10 Pages",
        "Parent + Child Theme Installation",
        "SSL Installation + Setup",
        "Security Plugin",
        "SEO-Optimized Content",
        "Mobile-Responsive Layout",
        "Call-to-Action Strategy",
        "Fast Load Times",
        "User-Friendly Interface",
        "Social Media Integration",
        "Domain Connection",
        "Contact Form",
        "Backup Database and Files",
        "Quality Inspection",
      ],
      popular: false,
      buttonText: "START NOW",
    },
    {
      name: "Growth",
      price: "22000",
      currency: "AED",
      description:
        "Ideal for growing businesses looking for more robust features.",
      features: [
        "10 - 25 Pages",
        "Parent + Child Theme Installation",
        "SSL Installation + Setup",
        "Security Plugin",
        "SEO-Optimized Content",
        "Mobile-Responsive Layout",
        "Call-to-Action Strategy",
        "Fast Load Times",
        "User-Friendly Interface",
        "Social Media Integration",
        "Domain Connection",
        "Contact Form",
        "Backup Database and Files",
        "Quality Inspection",
        "Advanced SEO Setup",
        "Performance Optimization",
      ],
      popular: true,
      buttonText: "START NOW",
    },
    {
      name: "Advanced",
      price: "36000",
      currency: "AED",
      description:
        "A comprehensive solution for enterprises with complex needs.",
      features: [
        "+25 Pages",
        "Parent + Child Theme Installation",
        "SSL Installation + Setup",
        "Security Plugin",
        "SEO-Optimized Content",
        "Mobile-Responsive Layout",
        "Call-to-Action Strategy",
        "Fast Load Times",
        "User-Friendly Interface",
        "Social Media Integration",
        "Domain Connection",
        "Contact Form",
        "Backup Database and Files",
        "Quality Inspection",
        "Custom Plugin Development",
        "E-commerce Integration",
      ],
      popular: false,
      buttonText: "CONTACT US",
    },
  ];

  return (
    <section className={styles.pricingSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>💰 Pricing</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Choose Your Perfect{" "}
            <span className={styles.highlight}>WordPress Plan</span>
          </h2>

          <p className={styles.sectionDescription}>
            All plans include unlimited requests and revisions with absolutely
            no contract!
          </p>
        </div>

        <div className={styles.pricingGrid}>
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`${styles.pricingCard} ${
                plan.popular ? styles.popular : ""
              }`}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}

              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.priceContainer}>
                  <span className={styles.currency}>{plan.currency}</span>
                  <span className={styles.price}>{plan.price}</span>
                </div>
                <p className={styles.planDescription}>{plan.description}</p>
              </div>

              <ul className={styles.featuresList}>
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.feature}>
                    <span className={styles.checkIcon}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`${styles.planButton} ${
                  plan.popular ? styles.popularButton : ""
                }`}
              >
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.disclaimer}>
          <p>
            <strong>Note:</strong> Domain registration and hosting costs are not
            included in the prices listed above and are the responsibility of
            the client. Our team will provide comprehensive guidance to ensure a
            smooth and seamless setup, tailored to your specific needs and
            budget.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
