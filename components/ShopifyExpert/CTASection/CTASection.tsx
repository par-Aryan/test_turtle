import React from "react";
import { Link } from "@remix-run/react";
import styles from "./CTASection.module.scss";

const CTASection: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaContent}>
          <div className={styles.textContent}>
            <h2 className={styles.ctaTitle}>
              Let's talk ecommerce, Shopify & Shopify Plus solutions
            </h2>
            <p className={styles.ctaDescription}>
              We are an accredited expert Shopify agency ready to partner with
              brands to design, develop, launch, support and grow Shopify &
              Shopify Plus stores. Talk to our team about your project and let's
              build something extraordinary together.
            </p>
            <div className={styles.ctaActions}>
              <Link to="/contact" className={styles.primaryBtn}>
                Get In Touch
              </Link>
              <Link to="/schedulecall" className={styles.secondaryBtn}>
                Book Free Consultation
              </Link>
            </div>
          </div>

          <div className={styles.imageContent}>
            <img
              src="/shopify/cta.webp"
              alt="Shopify Expert Team"
              className={styles.ctaImage}
            />
          </div>
        </div>

        {/* <div className={styles.awardsSection}>
          <p className={styles.awardsTitle}>
            We're an Award-Winning Shopify Partner & Ecommerce Web Design Agency
          </p>
          <div className={styles.awards}>
            <img
              src="https://www.charleagency.com/media/images/mindsparkle.png"
              alt="10turtle Award"
            />
            <img
              src="https://www.charleagency.com/media/images/cssnectar.png"
              alt="10turtle Recognition"
            />
            <img
              src="https://www.charleagency.com/media/images/googlereviews.png"
              alt="10turtle Reviews"
            />
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default CTASection;
