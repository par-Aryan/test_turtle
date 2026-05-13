import React from "react";
import { Link } from "@remix-run/react";
import styles from "./HeroSection.module.scss";

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.badgeContainer}>
            <div className={styles.designBadge}>
              <span>🎨 Professional Design</span>
            </div>
          </div>

          <h1 className={styles.heroTitle}>
            Create Stunning{" "}
            <span className={styles.highlight}>Marketing Materials</span> That
            Drive Results
          </h1>

          <p className={styles.heroSubtitle}>
            Professional design services for brochures, catalogs, presentations,
            and flyers. We help businesses create compelling marketing materials
            that capture attention, communicate value, and drive conversions.
          </p>

          <div className={styles.heroActions}>
            <Link
              to="/service/uiux/website-design"
              className={styles.primaryBtn}
            >
              View Our Design Services
            </Link>
            {/* <Link to="/contact" className={styles.secondaryBtn}>
              Get Free Design Quote
            </Link> */}
          </div>

          <div className={styles.servicesPreview}>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>📄</span>
              <span>Brochures</span>
            </div>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>📖</span>
              <span>Catalogs</span>
            </div>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>📊</span>
              <span>Presentations</span>
            </div>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>📋</span>
              <span>Flyers</span>
            </div>
          </div>
        </div>

        <div className={styles.heroImage}>
          <div className={styles.designShowcase}>
            <div className={styles.showcaseItem}>
              <img src="/marketingmaterial/hero3.png" alt="Brochure Design" />
              <span>Brochure</span>
            </div>
            <div className={styles.showcaseItem}>
              <img src="/marketingmaterial/hero.png" alt="Catalog Design" />
              <span>Catalog</span>
            </div>
            <div className={styles.showcaseItem}>
              <img
                src="/marketingmaterial/hero2.png"
                alt="Presentation Design"
              />
              <span>Presentation</span>
            </div>
            <div className={styles.showcaseItem}>
              <img src="/marketingmaterial/hero1.png" alt="Flyer Design" />
              <span>Flyer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
