// PriceSection.jsx
import React from "react";
import styles from "./PriceSec.module.scss";

const PriceSec = () => {
  const pricingData = [
    {
      title: "🌈 Design",
      price: "$490",
      originalPrice: "1000/month",
      discount: "51% off",
      description: "Try out all features to determine what works best for you",
      services: [
        "Branding logos",
        "Illustrations",
        "Email & Newsletters",
        "Product & packaging designs",
        "Print designs",
        "Social media content",
        { name: "Additional design services", info: true },
      ],
      management: [
        { name: "1 project at a time", info: true, enabled: true },
        { name: "1 day delivery", info: true, enabled: true },
        { name: "Self managed", info: true, enabled: true },
        { name: "Quality/ control manager", info: true, enabled: false },
        { name: "Art director", info: true, enabled: false },
      ],
    },
    {
      title: "🧑 Develop",
      price: "$980",
      originalPrice: "1000/month",
      discount: "51% off",
      description:
        "For teams looking creative geniuses to power their marketing advertising campaigns.",
      services: [
        "Branding logos",
        "Illustrations",
        "Email & Newsletters",
        "Product & packaging designs",
        "Print designs",
        "Social media content",
        { name: "Additional design services", info: true },
      ],
      management: [
        { name: "1 project at a time", info: true, enabled: true },
        { name: "1 day delivery", info: true, enabled: true },
        { name: "Self managed", info: true, enabled: true },
        { name: "Quality/ control manager", info: true, enabled: true },
        { name: "Art director", info: true, enabled: false },
      ],
    },
    {
      title: "🏢 Agency",
      price: "$1,470",
      originalPrice: "1000/month",
      discount: "51% off",
      description: "Try out all features to determine what works best for you",
      services: [
        "Branding logos",
        "Illustrations",
        "Email & Newsletters",
        "Product & packaging designs",
        "Print designs",
        "Social media content",
        { name: "Additional design services", info: true },
      ],
      management: [
        { name: "1 project at a time", info: true, enabled: true },
        { name: "1 day delivery", info: true, enabled: true },
        { name: "Self managed", info: true, enabled: true },
        { name: "Quality/ control manager", info: true, enabled: true },
        { name: "Art director", info: true, enabled: true },
      ],
    },
  ];

  return (
    <div className={styles.priceContainer}>
      {pricingData.map((plan, index) => (
        <div key={index} className={styles.priceCard}>
          <h2 className={styles.cardTitle}>{plan.title}</h2>
          <div className={styles.priceAmount}>
            <span className={styles.amount}>{plan.price}</span>
            <span className={styles.period}>/ month</span>
          </div>
          <div className={styles.originalPrice}>
            <span className={styles.strikethrough}>{plan.originalPrice}</span>
            <span className={styles.discount}>{plan.discount}</span>
          </div>
          <p className={styles.description}>{plan.description}</p>
          <button className={styles.getStartedBtn}>Get Started</button>

          <div className={styles.featuresSection}>
            <h3 className={styles.sectionTitle}>Service</h3>
            <ul className={styles.featuresList}>
              {plan.services.map((service, serviceIndex) => (
                <li key={serviceIndex} className={styles.featureItem}>
                  <img
                    className={styles.checkmarkIcon}
                    src="/icons/right.png"
                    alt="10turtle"
                  />
                  {typeof service === "string" ? service : service.name}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.featuresSection}>
            <h3 className={styles.sectionTitle}>Management</h3>
            <ul className={styles.featuresList}>
              {plan.management.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className={`${styles.featureItem} ${
                    !item.enabled ? styles.disabled : ""
                  }`}
                >
                  {item.enabled ? (
                    <img
                      className={styles.checkmarkIcon}
                      src="/icons/right.png"
                      alt="10turtle"
                    />
                  ) : (
                    <img
                      className={styles.lockIcon}
                      src="/icons/lock.png"
                      alt="10turtle"
                    />
                  )}
                  {item.name}
                  {/* {item.info && <span className={styles.infoIcon}>ⓘ</span>} */}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PriceSec;
