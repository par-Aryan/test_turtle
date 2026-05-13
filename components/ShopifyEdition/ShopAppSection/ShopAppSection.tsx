import React from "react";
import styles from "./ShopAppSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const ShopAppSection = () => {
  return (
    <section id="shop-app" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Community Growth</h2>
        </div>

        <p className={styles.description}>
          Build loyal audiences through branded communities, creator programs,
          and social-first engagement experiences.
        </p>
        <ShopifyFeatures variant="community" />
      </div>
    </section>
  );
};

export default ShopAppSection;
