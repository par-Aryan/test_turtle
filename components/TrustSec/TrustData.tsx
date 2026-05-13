import React, { useState } from "react";
import styles from "./TrustData.module.scss";
import CertiData from "./CertiData";
import ProtectData from "./ProtectData";
import InfoData from "./InfoData";

const TrustData = () => {
  const [show, setShow] = useState(1);
  return (
    <>
      <div className={styles.maindiv}>
        <div className={styles.containerdiv}>
          <div
            className={`${styles.contentdiv} ${
              show === 1 ? styles.active : ""
            }`}
          >
            <h2 className={styles.title}>Certifications & Compliance</h2>
            <p className={styles.des2}>
              Certifications & Compliance ensure adherence to industry standards
              and regulations. We maintain quality, security, and credibility
              through certified best practices.
            </p>
            {show === 1 ? (
              <p className={styles.btn} onClick={() => setShow(1)}>
                Read Below &#8595;
              </p>
            ) : (
              <p className={styles.btn} onClick={() => setShow(1)}>
                Learn More &#8594;
              </p>
            )}
          </div>
          <div
            className={`${styles.contentdiv} ${
              show === 2 ? styles.active : ""
            }`}
          >
            <h2 className={styles.title}>Data Protection & Confidentiality</h2>
            <p className={styles.des2}>
              Your ideas and data are safe with us. We implement
              industry-standard security measures to protect your intellectual
              property, design assets, and personal information.
            </p>
            {show === 2 ? (
              <p className={styles.btn} onClick={() => setShow(2)}>
                Read Below &#8595;
              </p>
            ) : (
              <p className={styles.btn} onClick={() => setShow(2)}>
                Learn More &#8594;
              </p>
            )}
          </div>
          <div
            className={`${styles.contentdiv} ${
              show === 3 ? styles.active : ""
            }`}
          >
            <h2 className={styles.title}>Information security</h2>
            <p className={styles.des2}>
              Information Security safeguards data through robust encryption,
              access controls, and compliance with industry standards. We
              prioritize confidentiality, integrity, and protection against
              cyber threats.
            </p>
            {show === 3 ? (
              <p className={styles.btn} onClick={() => setShow(3)}>
                Read Below &#8595;
              </p>
            ) : (
              <p className={styles.btn} onClick={() => setShow(3)}>
                Learn More &#8594;
              </p>
            )}
          </div>
        </div>
        {show === 1 && <CertiData />}
        {show === 2 && <ProtectData />}
        {show === 3 && <InfoData />}
      </div>
    </>
  );
};

export default TrustData;
