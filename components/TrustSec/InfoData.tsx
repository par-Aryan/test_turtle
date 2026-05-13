import React from "react";
import styles from "./TrustData.module.scss";

const InfoData = () => {
  return (
    <>
      <div className={styles.certiCon}>
        <h2 className={styles.mainTitle}>Information Security</h2>
        <div className={styles.containerdiv1}>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>
              Information Security Management System (ISMS)
            </h3>
            <p className={styles.des2}>
              At 10turtle, our Information Security Management System (ISMS)
              governs all security functions, ensuring the confidentiality,
              integrity, and availability of our platform. We enforce strict
              security policies, define employee responsibilities, and conduct
              regular security training to uphold the highest standards in data
              protection.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Secure Architecture</h3>
            <p className={styles.des2}>
              Security is at the core of our design principles. 10turtle
              integrates security-by-design methodologies, ensuring robust
              controls, optimized infrastructure, and advanced threat mitigation
              across all our digital platforms. Our architecture is built for
              performance, availability, and maximum protection.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <h3 className={styles.title}>Reporting Security Concerns</h3>
            <p className={styles.des2}>
              We encourage ethical security research through our Bug Bounty &
              Responsible Disclosure Program. If you identify a potential
              security vulnerability, please contact our security team while
              following our Responsible Disclosure Guidelines. Your
              collaboration helps us maintain a secure and trusted design
              ecosystem.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default InfoData;
