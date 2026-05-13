import React from "react";
import styles from "./PricingSkeleton.module.scss";

const PricingCardSkeleton = () => {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonCardContent}>
        <div className={styles.price}>
          <div className={styles.priceCurrency}></div>
          <div className={styles.priceAmount}></div>
          <div className={styles.pricePeriod}></div>
        </div>

        <div className={styles.hours}></div>

        <div className={styles.description}>
          <div className={styles.descriptionLine}></div>
          <div className={styles.descriptionLine}></div>
        </div>

        <div className={styles.button}></div>
      </div>
    </div>
  );
};

const PricingSkeleton = () => {
  return (
    <div className={styles.skeletonSection}>
      <PricingCardSkeleton />
      <PricingCardSkeleton />
      <PricingCardSkeleton />
      <PricingCardSkeleton />
    </div>
  );
};

export default PricingSkeleton;
