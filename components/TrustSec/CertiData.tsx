import React from "react";
import styles from "./TrustData.module.scss";

const CertiData = () => {
  return (
    <>
      <div className={styles.certiCon}>
        <h2 className={styles.mainTitle}>Certifications</h2>
        <div className={styles.containerdiv1}>
          <div className={`${styles.contentdiv}`}>
            <img className={styles.icon} src="/trust/soc.svg" alt="soc" />
            <h3 className={styles.title}>SOC 2 Type 2</h3>
            <p className={styles.des2}>
              10turtle’s SOC 2 Type 2 certification ensures the highest
              standards of Security, Confidentiality, and Availability in our
              design processes. We comply with the AICPA Trust Service Criteria,
              ensuring that your data and projects remain protected at every
              stage.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <img className={styles.icon} src="/trust/pci.svg" alt="soc" />
            <h3 className={styles.title}>PCI DSS Compliance</h3>
            <p className={styles.des2}>
              10turtle maintains PCI DSS Level 2 compliance, ensuring the
              highest security standards for payment transactions. Whether
              you're processing payments, developing secure applications, or
              handling sensitive data, our solutions are designed to protect
              your transactions and user information with industry-leading
              security measures.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <img className={styles.icon} src="/trust/iso.png" alt="soc" />
            <h3 className={styles.title}>ISO 27001 & 27018 Certified</h3>
            <p className={styles.des2}>
              10turtle has achieved ISO 27001 & ISO 27018 certifications,
              reinforcing our commitment to the highest standards of data
              security and privacy protection. These certifications validate our
              ability to comply with international security protocols, ensuring
              that your sensitive information is safeguarded with
              industry-leading measures.
            </p>
          </div>
        </div>
      </div>
      <div className={styles.certiCon}>
        <h2 className={styles.mainTitle}>Regulatory compliance</h2>
        <div className={styles.containerdiv1}>
          <div className={`${styles.contentdiv}`}>
            <img className={styles.icon} src="/trust/gdrp.svg" alt="gdrp" />
            <h3 className={styles.title}>GDPR Compliance</h3>
            <p className={styles.des2}>
              10turtle is fully GDPR-compliant, ensuring that all design
              processes and data handling adhere to the General Data Protection
              Regulation. We prioritize user privacy, transparency, and data
              security, implementing the necessary safeguards to protect your
              information and maintain compliance with the highest industry
              standards.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <img className={styles.icon} src="/trust/ccpa.svg" alt="ccpa" />
            <h3 className={styles.title}>CCPA Compliance</h3>
            <p className={styles.des2}>
              10turtle fully adheres to the California Consumer Privacy Act
              (CCPA), ensuring the highest level of data privacy and
              transparency for our users. We prioritize user rights by providing
              control over personal data, maintaining strict compliance with
              U.S. privacy laws.
            </p>
          </div>
          <div className={`${styles.contentdiv}`}>
            <img className={styles.icon} src="/trust/aml.svg" alt="aml" />
            <h3 className={styles.title}>
              Anti-Money Laundering (AML) Program
            </h3>
            <p className={styles.des2}>
              At 10turtle, we have implemented a robust Anti-Money Laundering
              (AML) Program, ensuring ethical business practices. Our team is
              highly trained in fraud prevention and risk management, working
              proactively to prevent illicit activities and uphold financial
              integrity.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CertiData;
