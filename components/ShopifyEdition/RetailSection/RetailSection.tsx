import React from "react";
import styles from "./RetailSection.module.scss";
import ShopifyFeatures from "../OnlineSection/ShopifyFeatures";

const RetailSection = () => {
  return (
    <section id="retail" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Experiential Branding</h2>
          <p className={styles.description}>
            Design premium online-to-offline experiences that make your brand
            unforgettable in every physical touchpoint.
          </p>
        </div>

        <div className={styles.dele}>
          {/* <h2 className={styles.deleTitle}>Shopify Agentic Storefronts</h2> */}
          <p className={styles.deleSubtitle}>Not your standard experience</p>
          <p className={styles.deleDes}>
            Create high-impact brand environments that blend storytelling,
            spatial design, and customer interaction seamlessly.
          </p>
          <button className={styles.deleBtn}>Book A Workshop</button>
        </div>

        <div className={styles.dele}>
          <p className={styles.deleSubtitle}>Connections that never break</p>
          <p className={styles.deleDes}>
            Connect brand moments across events, activations, and flagship
            spaces with consistent messaging and premium execution.
          </p>
        </div>

        <div className={styles.hub}>
          <p className={styles.hubTitle}>The only hub with strategic depth</p>
          <p className={styles.hubDes}>
            Our integrated creative-production model keeps quality high and
            delivery fast from concept to launch.
          </p>
          <button className={styles.hubBtn}>Start Your Project</button>

          <div className={styles.hubDiv}>
            <div className={styles.hubItem}>
              <img src="https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mfi.svg?v=1764886245&width=100&height=100&crop=center" />
              <p className={styles.hubText}>
                Market-ready concepts rooted in customer and category insight
              </p>
            </div>
            <div className={styles.hubItem}>
              <img src="https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mfi.svg?v=1764886245&width=100&height=100&crop=center" />
              <p className={styles.hubText}>
                Multidisciplinary execution across identity, motion, and digital
                experiences
              </p>
            </div>
            <div className={styles.hubItem}>
              <img src="https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mfi.svg?v=1764886245&width=100&height=100&crop=center" />
              <p className={styles.hubText}>
                Global production orchestration with quality control at every
                milestone
              </p>
            </div>
            <div className={styles.hubItem}>
              <img src="https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mfi.svg?v=1764886245&width=100&height=100&crop=center" />
              <p className={styles.hubText}>
                Continuous optimization after launch
              </p>
            </div>
            <div className={styles.hubItem}>
              <img src="https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mfi.svg?v=1764886245&width=100&height=100&crop=center" />
              <p className={styles.hubText}>
                Scalable rollout frameworks for regional and global campaigns
              </p>
            </div>
          </div>
        </div>

        <ShopifyFeatures variant="retail" />
      </div>
    </section>
  );
};

export default RetailSection;
