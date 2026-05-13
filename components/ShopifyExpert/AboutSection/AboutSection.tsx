import React from "react";
import { Link } from "@remix-run/react";
import styles from "./AboutSection.module.scss";

const AboutSection: React.FC = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <div className={styles.textContent}>
            {/* <div className={styles.badgeContainer}>
              <img 
                src="/Logo/logo.svg" 
                alt="Shopify Plus Partner" 
                className={styles.partnerBadge}
              />
            </div> */}

            <h2 className={styles.sectionTitle}>
              We design, develop, launch & grow Shopify stores for ambitious
              ecommerce brands around the globe.
            </h2>

            <p className={styles.description}>
              Accredited by Shopify themselves, we are Shopify Experts who
              partner with brands to launch, optimise and grow Shopify and
              Shopify Plus stores. We typically partner with ecommerce brands to
              design, build, migrate & launch new Shopify stores, optimise
              existing stores or support with ongoing growth marketing services.
            </p>

            <p className={styles.description}>
              Our strategies and ways are growth-centric and consider your
              business at the heart of everything we do. We support brands in a
              wide range of sectors & industries all around the world. We
              deliver our services with outstanding communication, care, skill &
              our people-first values.
            </p>

            <div className={styles.portfolioSection}>
              <h3 className={styles.portfolioTitle}>
                Some of our work that we are pretty damn proud of...
              </h3>

              <Link to="/work" className={styles.portfolioLink}>
                See our portfolio
              </Link>
            </div>
          </div>

          <div className={styles.imageContent}>
            <div className={styles.portfolioGrid}>
              <div className={styles.portfolioItem}>
                <img
                  src="/shopify/shopify-expert.webp"
                  alt="Shopify Store Design"
                  className={styles.portfolioImage}
                />
                {/* <div className={styles.portfolioOverlay}>
                  <h4>Premium Fashion Store</h4>
                  <p>Shopify Plus Design & Development</p>
                </div> */}
              </div>

              {/* <div className={styles.portfolioItem}>
                <img
                  src="/casestudy/casestudy2.webp"
                  alt="Shopify Store Development"
                  className={styles.portfolioImage}
                />
                <div className={styles.portfolioOverlay}>
                  <h4>Tech Electronics Store</h4>
                  <p>Shopify Migration & Optimization</p>
                </div>
              </div>

              <div className={styles.portfolioItem}>
                <img
                  src="/casestudy/casestudy3.webp"
                  alt="Shopify Plus Store"
                  className={styles.portfolioImage}
                />
                <div className={styles.portfolioOverlay}>
                  <h4>Health & Wellness Brand</h4>
                  <p>Complete Shopify Solution</p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
