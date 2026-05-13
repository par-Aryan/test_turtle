import React from "react";
import styles from "./CheckoutSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const CheckoutSection = () => {
  return (
    <section id="checkout" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Conversion Design</h2>
        </div>

        <p className={styles.description}>
          Design frictionless journeys that increase trust, reduce drop-off, and
          turn brand interest into measurable conversion.
        </p>
        <ShopifyFeatures variant="checkout" />
      </div>
    </section>
  );
};

export default CheckoutSection;
