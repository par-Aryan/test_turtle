import React from "react";
import styles from "./FinanceSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const FinanceSection = () => {
  return (
    <section id="finance" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Performance Intelligence</h2>
        </div>

        <p className={styles.description}>
          Turn performance data into actionable brand decisions with clear
          reporting, forecasting, and ROI-focused optimization.
        </p>
        <ShopifyFeatures variant="insights" />
      </div>
    </section>
  );
};

export default FinanceSection;
