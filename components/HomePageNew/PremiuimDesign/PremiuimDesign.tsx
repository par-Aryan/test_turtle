import React from "react";
import styles from "./PremiuimDesign.module.scss";
import { Link } from "@remix-run/react";

const PremiumDesign = () => {
  return (
    <div className={styles.bg}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <div className={styles.hero__content}>
            <h2 className={styles.hero__title}>
              THE PREMIUM DESIGN SOLUTION <span>FOR BUSINESSES</span>
            </h2>
            <p className={styles.hero__description}>
              At 10turtle, we redefine creativity and efficiency with
              world-class design solutions tailored for businesses of all sizes.
              Whether you need stunning UI/UX, brand identity, or innovative
              digital experiences, our expert team is here to bring your vision
              to life.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <div className={styles.feature__icon}>
                  <img
                    src="/homenew/premiumdesign/advance.svg"
                    alt="Advanced management tool"
                  />
                </div>
                <div className={styles.feature__content}>
                  <h3 className={styles.feature__title}>
                    Advanced Management Tool
                  </h3>
                  <p className={styles.feature__description}>
                    Seamlessly integrate expert designers into your team and
                    streamline your projects with AI-powered design management.
                  </p>
                </div>
              </div>

              <div className={styles.feature}>
                <div className={styles.feature__icon}>
                  <img
                    src="/homenew/premiumdesign/moneyback.svg"
                    alt="Money back guarantee"
                  />
                </div>
                <div className={styles.feature__content}>
                  <h3 className={styles.feature__title}>
                    Money Back Guarantee
                  </h3>
                  <p className={styles.feature__description}>
                    We stand by our quality. If you're not satisfied, we offer a
                    risk-free money-back guarantee for complete peace of mind.
                  </p>
                </div>
              </div>

              <div className={styles.feature}>
                <div className={styles.feature__icon}>
                  <img
                    src="/homenew/premiumdesign/payment.svg"
                    alt="Flexible payment option"
                  />
                </div>
                <div className={styles.feature__content}>
                  <h3 className={styles.feature__title}>
                    Flexible Payment Option
                  </h3>
                  <p className={styles.feature__description}>
                    Choose fixed pricing or hourly-based billing to suit your
                    budget and creative needs.
                  </p>
                </div>
              </div>

              <div className={styles.feature}>
                <div className={styles.feature__icon}>
                  <img
                    src="/homenew/premiumdesign/pm.svg"
                    alt="Dedicated Expert Project Manager"
                  />
                </div>
                <div className={styles.feature__content}>
                  <h3 className={styles.feature__title}>
                    Dedicated Expert Project Manager
                  </h3>
                  <p className={styles.feature__description}>
                    Personalized attention for your project with a dedicated
                    manager ensuring smooth communication and timely delivery.
                  </p>
                </div>
              </div>
            </div>

            <Link to="/contact">
              <button className={styles.ctaButton}>Get Started Now</button>
            </Link>
          </div>

          <div className={styles.hero__image}>
            <img
              src="/homenew/premiumdesign/pm.png"
              alt="Premium Design Solutions"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumDesign;
