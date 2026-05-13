import React from "react";
import styles from "./CTASection.module.scss";
import { Link } from "@remix-run/react";

const CTASection: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.backgroundElements}>
        <div className={styles.gradientOrb1}></div>
        <div className={styles.gradientOrb2}></div>
        <div className={styles.floatingShape1}>📋</div>
        <div className={styles.floatingShape2}>📊</div>
        <div className={styles.floatingShape3}>🎨</div>
        <div className={styles.floatingShape4}>📈</div>
      </div>

      <div className={styles.container}>
        <div className={styles.ctaContent}>
          <div className={styles.badge}>
            <span>🚀 Ready to Get Started?</span>
          </div>

          <h2 className={styles.ctaTitle}>
            Transform Your Business with
            <span className={styles.highlight}>
              {" "}
              Professional Marketing Materials
            </span>
          </h2>

          <p className={styles.ctaDescription}>
            Join thousands of businesses that trust us with their marketing
            design needs. Get stunning, conversion-focused materials that make
            your brand stand out and drive results.
          </p>

          <div className={styles.featuresHighlight}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⚡</span>
              <span>24-Hour Delivery</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🎯</span>
              <span>100% Satisfaction Guarantee</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✨</span>
              <span>Unlimited Revisions</span>
            </div>
          </div>

          <div className={styles.ctaButtons}>
            <Link to="/contact">
              <button className={styles.primaryButton}>
                <span>Start Your Project</span>
                <span className={styles.buttonIcon}>→</span>
              </button>
            </Link>
            {/* <Link to="/schedulecall">
              <button className={styles.secondaryButton}>
                <span className={styles.phoneIcon}>📞</span>
                <span>Schedule a Call</span>
              </button>
            </Link> */}
          </div>

          <div className={styles.trustIndicators}>
            <div className={styles.trustItem}>
              <div className={styles.trustNumber}>2,500+</div>
              <div className={styles.trustLabel}>Happy Clients</div>
            </div>
            <div className={styles.trustDivider}></div>
            <div className={styles.trustItem}>
              <div className={styles.trustNumber}>98%</div>
              <div className={styles.trustLabel}>Satisfaction Rate</div>
            </div>
            <div className={styles.trustDivider}></div>
            <div className={styles.trustItem}>
              <div className={styles.trustNumber}>50+</div>
              <div className={styles.trustLabel}>Design Awards</div>
            </div>
          </div>
        </div>

        <div className={styles.designShowcase}>
          <div className={styles.showcaseGrid}>
            <div className={styles.showcaseItem}>
              <div className={styles.mockupCard}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupDots}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className={styles.mockupTitle}>Brochure Design</div>
                </div>
                <div className={styles.mockupContent}>
                  <div className={styles.mockupLine}></div>
                  <div className={styles.mockupLine}></div>
                  <div className={styles.mockupLine}></div>
                  <div className={styles.mockupImage}></div>
                </div>
              </div>
            </div>

            <div className={styles.showcaseItem}>
              <div className={styles.mockupCard}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupDots}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className={styles.mockupTitle}>Presentation Deck</div>
                </div>
                <div className={styles.mockupContent}>
                  <div className={styles.mockupChart}></div>
                  <div className={styles.mockupLine}></div>
                  <div className={styles.mockupLine}></div>
                </div>
              </div>
            </div>

            <div className={styles.showcaseItem}>
              <div className={styles.mockupCard}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupDots}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className={styles.mockupTitle}>Catalog Layout</div>
                </div>
                <div className={styles.mockupContent}>
                  <div className={styles.mockupGrid}>
                    <div className={styles.gridItem}></div>
                    <div className={styles.gridItem}></div>
                    <div className={styles.gridItem}></div>
                    <div className={styles.gridItem}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.showcaseItem}>
              <div className={styles.mockupCard}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupDots}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className={styles.mockupTitle}>Flyer Design</div>
                </div>
                <div className={styles.mockupContent}>
                  <div className={styles.mockupHero}></div>
                  <div className={styles.mockupText}>
                    <div className={styles.mockupLine}></div>
                    <div className={styles.mockupLine}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.showcaseStats}>
            <div className={styles.statBadge}>
              <span className={styles.statIcon}>🏆</span>
              <span>Award-Winning Designs</span>
            </div>
            <div className={styles.statBadge}>
              <span className={styles.statIcon}>⚡</span>
              <span>Lightning Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.urgencyBanner}>
        <div className={styles.urgencyContent}>
          <span className={styles.urgencyIcon}>🔥</span>
          <span className={styles.urgencyText}>
            <strong>Limited Time:</strong> Get 25% off your first project when
            you start today!
          </span>
          <span className={styles.urgencyTimer}>Offer expires in 24 hours</span>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
