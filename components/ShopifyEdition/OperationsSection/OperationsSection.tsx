import React from "react";
import styles from "./OperationsSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const OperationsSection = () => {
  return (
    <section id="operations" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Brand Operations</h2>
        </div>

        <p className={styles.description}>
          Run every initiative with clear governance, shared systems, and
          operational discipline across creative and regional teams.
        </p>
        <ShopifyFeatures variant="operations" />
      </div>
    </section>
  );
};

export default OperationsSection;
