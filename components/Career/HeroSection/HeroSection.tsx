import React from "react";
import styles from "./HeroSection.module.scss";
import { Link } from "@remix-run/react";

const HeroSection = () => {
  const scrollToOpportunities = () => {
    const element = document.getElementById("current-opportunities");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.mainTitle}>
            BUILD THE FUTURE
            <br />
            WITH 10TURTLE
          </h1>
          <h2 className={styles.subtitle}>
            BUILD YOUR CAREER AT THE REGION'S BEST TECH WORKPLACE
          </h2>
          <p className={styles.description}>
            Join 10turtle, where cutting-edge technology meets exceptional work
            culture. We're not just another IT company we're the premier
            destination for tech professionals in the region who value growth,
            innovation, and work-life harmony.
          </p>
          <button className={styles.ctaButton} onClick={scrollToOpportunities}>
            View Open Positions
          </button>
        </div>
        <div className={styles.imageWrapper}>
          <img
            src="/career/10turtlecareer.webp"
            alt="Professional working on 10turtle projects"
            className={styles.heroImage}
          />
        </div>
      </div>
      <Link to="https://wa.me/+919106428617" target="_blank">
        <button className={styles.applyButton}>
          <img
            src="/career/work.svg"
            alt="career 10turtle"
            className={styles.applyicon}
          />
          Apply Now
        </button>
      </Link>
    </section>
  );
};

export default HeroSection;
