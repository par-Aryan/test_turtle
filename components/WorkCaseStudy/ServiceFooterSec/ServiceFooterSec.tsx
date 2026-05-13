// app/components/WordpressDesign.tsx
import React from "react";
import styles from "./ServiceFooterSec.module.scss";

const ServiceFooterSec: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.content1}>
          <div className={styles.imageWrapper}>
            <img
              src="/wibes.png"
              alt="TRUELYNN CO. WordPress Website Design"
              className={styles.image}
            />
          </div>
          <div className={styles.textContent}>
            <h2 className={styles.title}>WordPress Website Design</h2>
            <p className={styles.description}>
              TRUELYNN CO. is a thoughtfully designed platform that elevates
              online shopping for women's fashion.
            </p>
          </div>
        </div>
        <div className={styles.content2}>
          <button className={styles.button}>From ($1,520)</button>
        </div>
      </div>
    </div>
  );
};

export default ServiceFooterSec;
