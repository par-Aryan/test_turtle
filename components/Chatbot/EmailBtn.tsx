import React from "react";
import styles from "./EmailBtn.module.scss";

export const EmailBtn = () => {
  return (
    <>
      <div className={styles.emailBtn}>
        <a href="mailto:hey@10turtle.com" rel="noreferrer">
          <img src="/email.svg" alt="Email Icon" className={styles.eicon} />
        </a>
        <a href="https://wa.me/+916352275847" rel="noreferrer" target="_blank">
          <img src="/whats.png" alt="WhatsApp Icon" className={styles.wicon} />
        </a>
      </div>
    </>
  );
};
