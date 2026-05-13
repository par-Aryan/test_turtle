import React from "react";
import styles from "./TrustData.module.scss";

const ProtectData = () => {
  return (
    <>
      <div className={styles.certiCon}>
        <h2 className={styles.mainTitle}>Access and authentication</h2>
        <div className={styles.containerdiv1}>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Multi-Factor authentication</h3>
            <p className={styles.des2}>
              Reduce the risk of unauthorized access with multi-factor
              verification.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Single sign-on</h3>
            <p className={styles.des2}>
              Manage user credenuals from one place With single sign-on for
              Enterprise customers.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Custom session timeouts</h3>
            <p className={styles.des2}>
              Secure Enterprise sessions with custom session timeouts.
            </p>
          </div>
        </div>
      </div>
      <div className={styles.certiCon}>
        <h2 className={styles.mainTitle}>Asset protection</h2>
        <div className={styles.containerdiv1}>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Data encryption</h3>
            <p className={styles.des2}>
              We protect against attacks, eavesdropping, and session hijacking
              by encrypting all data in transit using HTTPS (Hypertext Transfer
              Protocol Secure) and enforcing HSTS (HTTP Strict Transport
              Security) for enhanced security.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Malware & Spam Protection</h3>
            <p className={styles.des2}>
              We leverage machine learning to safeguard users from malicious
              threats. Messages and attachments are scanned for viruses and
              malware before they can be downloaded, ensuring a secure
              experience.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Confidentiality & IP Rights</h3>
            <p className={styles.des2}>
              Establish agreements to protect confidentiality and intellectual
              property rights. Use our Optional Service Contract Terms or
              customize them to ensure rights transfer upon payment.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProtectData;
