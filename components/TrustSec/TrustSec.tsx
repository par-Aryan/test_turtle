import React, { Suspense } from "react";
import styles from "./TrustSec.module.scss";
import { Link } from "@remix-run/react";
import TrustData from "./TrustData";
const Marquee = React.lazy(() => import("react-fast-marquee"));

const TrustSec = () => {
  return (
    <>
      <div className={styles.maindiv}>
        <div className={styles.containerdiv}>
          <div className={styles.contentdiv}>
            <h1 className={styles.title}>Trust & Security at 10turtle</h1>
            <p className={styles.des1}>
              Your Design Partner for Secure, Reliable, and Ethical Solutions
            </p>
            <p className={styles.des2}>
              At 10turtle, we prioritize trust, security, and transparency in
              every design project. Whether you're a startup, enterprise, or
              individual, we ensure a seamless and secure experience from
              ideation to execution.
            </p>

            <Link to="/contact">
              <button className={styles.btn}>Learn More</button>
            </Link>
          </div>
        </div>
      </div>

      <Suspense fallback={<div>Loading Marquee...</div>}>
        <Marquee
          direction="left"
          speed={50}
          delay={1}
          style={{
            minWidth: "0px !important",
            maxWidth: "2200px",
            margin: "0 auto",
          }}
          gradient={false}
          onCycleComplete={() => {
            // The delay prop will handle the pause
          }}
        >
          <div className={styles.marqueFlex}>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/casio.svg" alt="casio" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/parle.svg" alt="parle" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/ted.svg" alt="ted" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/linkedin.svg" alt="linkedIn" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/wockhardt.svg" alt="wockhardt" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/zageno.svg" alt="zageno" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/casio.svg" alt="casio" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/parle.svg" alt="parle" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/ted.svg" alt="ted" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/linkedin.svg" alt="linkedIn" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/wockhardt.svg" alt="wockhardt" />
            </div>
            <div className={styles.marqueImg}>
              <img src="/homenew/client/zageno.svg" alt="zageno" />
            </div>
            {/* <ul>
              <li>30 day money back guarantee</li>
            </ul>
            <ul>
              <li>100% Satisfaction</li>
            </ul>
            <ul>
              <li>30 day money back guarantee</li>
            </ul>
            <ul>
              <li>100% Satisfaction</li>
            </ul>
            <ul>
              <li>30 day money back guarantee</li>
            </ul>
            <ul>
              <li>100% Satisfaction</li>
            </ul>
            <ul className={styles.marqueblue}>
              <li>30 day money back guarantee</li>
            </ul>
            <ul>
              <li>100% Satisfaction</li>
            </ul> */}
          </div>
        </Marquee>
      </Suspense>

      <TrustData />
    </>
  );
};

export default TrustSec;
