import React from "react";
import styles from "./OnlineSection.module.scss";
import ShopifyFeatures from "./ShopifyFeatures";

const OnlineSection = () => {
  return (
    <section id="online" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Digital Presence</h2>
          <p className={styles.description}>
            Build conversion-focused digital experiences that reflect your brand
            identity consistently across every channel.
          </p>
        </div>

        <div className={styles.dele}>
          {/* <h2 className={styles.deleTitle}>Shopify Agentic Storefronts</h2> */}
          <p className={styles.deleSubtitle}>
            Launch high-impact digital brand moments
          </p>
          <p className={styles.deleDes}>
            Plan campaigns, time releases, and validate creative performance
            with rapid experimentation across key audience segments.
          </p>
          <button className={styles.deleBtn}>Plan Your Launch</button>
        </div>

        <div className={styles.videoContainer}>
          <video
            src="https://editions-winter-2026.myshopify.com/cdn/shop/videos/c/vp/620a0d8735da4d97b040b1cd98693898/620a0d8735da4d97b040b1cd98693898.m3u8"
            controls
            className={styles.video}
          />
        </div>

        <div className={styles.flexRow}>
          <div className={styles.leftDiv}>
            <p className={styles.deleSubtitle}>Audience insight simulator</p>
            <p className={styles.deleDes}>
              Forecast audience response before launch to refine message,
              visuals, and UX decisions with confidence.
            </p>
            <button className={styles.deleBtn}>Explore Insights</button>
          </div>
          <div className={styles.rightDiv}>
            <img src="/shopifyedition/online.png" />
          </div>
        </div>

        <ShopifyFeatures variant="online" />

        <div className={styles.dele}>
          {/* <h2 className={styles.deleTitle}>Shopify Agentic Storefronts</h2> */}
          <p className={styles.deleSubtitle}>Creative innovation lab</p>
          <p className={styles.deleDes}>
            Prototype new storytelling formats and interactive experiences in a
            single collaborative workspace.
          </p>
          <button className={styles.deleBtn}>Join The Lab</button>
        </div>

        <div className={styles.videoContainer}>
          <video
            src="https://editions-winter-2026.myshopify.com/cdn/shop/videos/c/vp/0dfe781a187d48cfa581ed2b1ad6a5ed/0dfe781a187d48cfa581ed2b1ad6a5ed.m3u8"
            controls
            className={styles.video}
          />
        </div>
      </div>
    </section>
  );
};

export default OnlineSection;
