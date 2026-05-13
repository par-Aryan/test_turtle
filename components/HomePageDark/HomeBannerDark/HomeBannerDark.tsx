import React from "react";
import styles from "./HomeBannerDark.module.scss";
import Link from "next/link";
import Marquee from "react-fast-marquee";

const HomeBannerDark = () => {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.mainCon}>
          <div className={styles.turtleDiv}>
            <img
              src="/homedark/hometurtle.svg"
              alt="10turtle"
              className={styles.turtleImg}
            />
          </div>
          <div>
            <h1 className={styles.title}>
              Tired of Delayed Projects <br />
              Get Things Done Smarter.
            </h1>
            <p className={styles.des}>
              Design | Develop | Digitize-A Global Brand Agency
            </p>

            <div className={styles.btnFlex}>
              <button className={styles.btn}>Start Your Journey</button>
              <Link href="/contact">
                <button className={styles.contactBtn}>Contact Us</button>
              </Link>
            </div>
          </div>

          <div className={styles.line}>
            <img
              src="/homedark/lineturtle.png"
              alt="line"
              className={styles.lineImg}
            />
          </div>
        </div>
        <Marquee
          direction="left"
          speed={50}
          delay={1}
          style={{ minWidth: "0px !important" }}
          gradient={false}
          onCycleComplete={() => {
            // The delay prop will handle the pause
          }}
        >
          <div className={styles.marqueFlex}>
            <ul className={styles.marquered}>
              <li>In-house teams drain your budget for occasional needs.</li>
            </ul>
            <ul className={styles.marqueblue}>
              <li>Freelancers bring delays and miscommunication.</li>
            </ul>
            <ul className={styles.marquegreen}>
              <li>Multiple providers complicate your workflow.</li>
            </ul>
            <ul className={styles.marquered}>
              <li>In-house teams drain your budget for occasional needs.</li>
            </ul>
            <ul className={styles.marqueblue}>
              <li>Freelancers bring delays and miscommunication.</li>
            </ul>
            <ul className={styles.marquegreen}>
              <li>Multiple providers complicate your workflow.</li>
            </ul>
          </div>
        </Marquee>
      </div>
    </>
  );
};

export default HomeBannerDark;
