import React, { useState } from "react";
import styles from "./SidekickSection.module.scss";
import FloatingBentoCards from "./FloatingBentoCards";
import BrandStrategyMap from "./BrandStrategyMap";

const SidekickSection = () => {
  return (
    <section id="sidekick" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Brand Strategy Lab</h2>
          <p className={styles.description}>
            Define your brand foundation with market-backed positioning,
            messaging, and identity systems for global growth.
          </p>
        </div>

        <div className={styles.videoContainer}>
          <video
            src="https://editions-winter-2026.myshopify.com/cdn/shop/videos/c/vp/620a0d8735da4d97b040b1cd98693898/620a0d8735da4d97b040b1cd98693898.m3u8"
            controls
            className={styles.video}
          />
        </div>

        <div className={styles.dele}>
          <h2 className={styles.deleTitle}>Complexity, clarified</h2>
          <p className={styles.deleSubtitle}>Strategic brand architecture</p>
          <p className={styles.deleDes}>
            Build a clear architecture across products, audiences, and markets
            so every campaign speaks in one unified brand voice.
          </p>
          <button className={styles.deleBtn}>View Case Study</button>
        </div>

        <FloatingBentoCards />

        <div className={styles.dele}>
          <h2 className={styles.deleTitle}>Execution, streamlined</h2>
          <p className={styles.deleSubtitle}>Reusable campaign playbooks</p>
          <p className={styles.deleDes}>
            Turn strategic direction into repeatable creative systems your teams
            can deploy faster across paid, social, web, and email.
          </p>
          <button className={styles.deleBtn}>Explore Playbooks</button>
        </div>

        <BrandStrategyMap />
      </div>
    </section>
  );
};

export default SidekickSection;
