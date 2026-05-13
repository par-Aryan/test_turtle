import React from "react";
import styles from "./ShippingSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const ShippingSection = () => {
  return (
    <section id="shipping" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Global Rollout</h2>
        </div>

        <p className={styles.description}>
          Scale your brand across regions with localization, launch governance,
          and market-specific execution support.
        </p>
        <ShopifyFeatures variant="global-rollout" />
      </div>
    </section>
  );
};

export default ShippingSection;
