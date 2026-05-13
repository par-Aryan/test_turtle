import React from "react";
import styles from "./B2BSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const B2BSection = () => {
  return (
    <section id="b2b" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Partnership Programs</h2>
        </div>

        <p className={styles.description}>
          Build strategic partnerships, co-marketing programs, and channel
          alliances that expand your global brand footprint.
        </p>
        <ShopifyFeatures variant="partnerships" />
      </div>
    </section>
  );
};

export default B2BSection;
