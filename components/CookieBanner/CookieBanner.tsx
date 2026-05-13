import React from "react";
import styles from "./CookieBanner.module.scss";
import cookies from "../../public/cookies.svg";

const CookieBanner: React.FC = () => {
  return (
    <div className={styles.cookieBanner}>
      <div className={styles.content}>
        <p>
          10 Turtle uses cookies to give our visitor a better experience when
          viewing our site.
        </p>
        <div className={styles.links}>
          <a href="#">Cookie Policy (UK)</a>
          <a href="#">Cookie Policy (EU)</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div className={styles.actions}>
        <span className={styles.Preferences}>Preferences</span>
        <button className={styles.buttonDecline}>Decline</button>
        <button className={styles.buttonAccept}>Accept</button>
        <span className={styles.close}>
          <img src={cookies.src} alt="10turtle" />
        </span>
      </div>
    </div>
  );
};

export default CookieBanner;
