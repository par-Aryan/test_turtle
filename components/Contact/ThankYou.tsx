import React, { useEffect } from "react";
import { Link } from "@remix-run/react";
import styles from "./ThankYou.module.scss";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

const ThankYou = () => {
  useEffect(() => {
    window.gtag?.("event", "conversion", {
      send_to: "AW-16541151408/INGCCKfJtOIaEPmUkYs_",
    });
  }, []);
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          <div className={styles.checkIcon}>
            <svg
              width="54"
              height="54"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="m9 12 2 2 4-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className={styles.textContent}>
          <h1 className={styles.title}>Thank You for Contacting Us!</h1>
          <p className={styles.message}>
            We will get in touch with you shortly.
          </p>
          <p className={styles.subMessage}>
            Your message has been received and our team will respond to your
            inquiry within 24 hours.
          </p>
        </div>

        <div className={styles.actions}>
          <Link to="/" className={styles.homeButton}>
            Back to Home
          </Link>
          <Link to="/contact" className={styles.contactButton}>
            Send Another Message
          </Link>
        </div>

        <div className={styles.contactInfo}>
          <p className={styles.infoTitle}>Need immediate assistance?</p>
          <div className={styles.contactDetails}>
            <Link to="mailto:hey@10turtle.com" className={styles.contactLink}>
              <span className={styles.contactIcon}>✉</span>
              hey@10turtle.com
            </Link>
            {/* <Link
              to="https://wa.me/+916352275847"
              target="_blank"
              className={styles.contactLink}
            >
              <span className={styles.contactIcon}>📞</span>
              +91 63522 75847
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
