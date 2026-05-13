import React from "react";
import styles from "./AboutSection.module.scss";
import { LuFlower } from "react-icons/lu";
import { IoBriefcaseOutline } from "react-icons/io5";
import { FaPeopleLine } from "react-icons/fa6";

const AboutSection: React.FC = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <div className={styles.textContent}>
            <div className={styles.badge}>
              <span>🎨 Why Choose WordPress?</span>
            </div>

            <h2 className={styles.sectionTitle}>
              The World's Most Popular{" "}
              <span className={styles.highlight}>CMS Platform</span>
            </h2>

            <p className={styles.description}>
              WordPress powers over 40% of all websites on the internet, making
              it the most popular content management system in the world. It's
              renowned for its flexibility, ease of use, and extensive plugin
              ecosystem, which allows for limitless customization.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <div className={styles.featureIcon}>
                  {/* <img src="/icons/flexible.png" alt="Flexible" /> */}
                  <LuFlower color="white" size={22} />
                </div>
                <div className={styles.featureContent}>
                  <h3>Flexibility & Scalability</h3>
                  <p>
                    Build anything from simple blogs to complex enterprise
                    websites
                  </p>
                </div>
              </div>

              <div className={styles.feature}>
                <div className={styles.featureIcon}>
                  {/* <img src="/icons/seo.png" alt="SEO Friendly" /> */}
                  <IoBriefcaseOutline color="white" size={22} />
                </div>
                <div className={styles.featureContent}>
                  <h3>SEO-Friendly</h3>
                  <p>
                    Built-in SEO features help your website rank higher in
                    search results
                  </p>
                </div>
              </div>

              <div className={styles.feature}>
                <div className={styles.featureIcon}>
                  {/* <img src="/icons/community.png" alt="Community" /> */}
                  <FaPeopleLine color="white" size={22} />
                </div>
                <div className={styles.featureContent}>
                  <h3>Vast Community</h3>
                  <p>
                    Huge community support with thousands of themes and plugins
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.imageContent}>
            <img
              src="/wordpress/about.webp"
              alt="Why Choose WordPress"
              className={styles.aboutImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
