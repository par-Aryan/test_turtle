import React from "react";
import { Link } from "@remix-run/react";
import styles from "./HeroSection.module.scss";

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          {/* <div className={styles.badgeContainer}>
            <div className={styles.shopifyBadge}>
              <img
                src="https://www.charleagency.com/media/images/shopifypartnerwhite.png"
                alt="Shopify Partner"
              />
            </div>
          </div> */}

          <h1 className={styles.heroTitle}>
            We're a trusted{" "}
            <span className={styles.highlight}>Shopify Experts</span> agency who
            design, develop, launch & grow ecommerce brands.
          </h1>

          <p className={styles.heroSubtitle}>
            10turtle is an award-winning Shopify Experts agency, who partner
            with ambitious brands across the globe to grow their ecommerce
            stores.
          </p>

          <div className={styles.heroActions}>
            <Link to="/service" className={styles.primaryBtn}>
              Learn More About Our Services
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}>
          <img
            src="/shopify/hero.webp"
            alt="Shopify Expert Services"
            className={styles.heroImg}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
