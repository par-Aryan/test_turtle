import React from "react";
import styles from "./MarketingSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const MarketingSection = () => {
  return (
    <section id="marketing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Global Campaigns</h2>
          <p className={styles.description}>
            Launch culturally relevant campaigns that scale across regions,
            channels, and customer communities.
          </p>
        </div>

        <div className={styles.dele}>
          {/* <h2 className={styles.deleTitle}>Shopify Agentic Storefronts</h2> */}
          <p className={styles.deleSubtitle}>Integrated campaign ecosystem</p>
          <p className={styles.deleDes}>
            Align paid media, social, creator partnerships, and lifecycle
            channels with one strategic narrative that compounds brand demand.
          </p>
          <button className={styles.deleBtn}>Launch Campaign</button>
        </div>

        <div className={styles.videoContainer}>
          <video
            src="https://editions-winter-2026.myshopify.com/cdn/shop/videos/c/vp/620a0d8735da4d97b040b1cd98693898/620a0d8735da4d97b040b1cd98693898.m3u8"
            controls
            className={styles.video}
          />
        </div>

        <ShopifyFeatures variant="marketing" />
      </div>
    </section>
  );
};

export default MarketingSection;
