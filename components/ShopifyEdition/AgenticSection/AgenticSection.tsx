import React from "react";
import styles from "./AgenticSection.module.scss";

const AgenticSection = () => {
  return (
    <section id="agentic" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Creative Direction</h2>
          <p className={styles.description}>
            Turn strategy into world-class creative direction across campaigns,
            content, motion, and brand storytelling.
          </p>
        </div>

        <div className={styles.dele}>
          {/* <h2 className={styles.deleTitle}>Shopify Agentic Storefronts</h2> */}
          <p className={styles.deleSubtitle}>Global creative systems</p>
          <p className={styles.deleDes}>
            Align every touchpoint with one cohesive visual language, from
            launch films and landing pages to social assets and campaign kits.
          </p>
          <button className={styles.deleBtn}>See Creative Work</button>
        </div>

        <div className={styles.videoContainer}>
          <video
            src="https://editions-winter-2026.myshopify.com/cdn/shop/videos/c/vp/620a0d8735da4d97b040b1cd98693898/620a0d8735da4d97b040b1cd98693898.m3u8"
            controls
            className={styles.video}
          />
        </div>
      </div>
    </section>
  );
};

export default AgenticSection;
