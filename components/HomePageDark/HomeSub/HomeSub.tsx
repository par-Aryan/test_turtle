import React from "react";
import styles from "./HomeSub.module.scss";

const HomeSub = () => {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.mainCon}>
          <div className={styles.subCon}>
            <h2 className={styles.title}>
              Need a <span className={styles.red}>designer in the morning</span>
              , a{" "}
              <span className={styles.blue}>
                developer in the <br />
                afternoon
              </span>
              , and a{" "}
              <span className={styles.green}>video editor tomorrow?</span>
            </h2>
            <p className={styles.des}>
              With 10turtle, we adapt to your needs—seamlessly and efficiently
            </p>
          </div>
          <div className={styles.subImgDiv}>
            <img
              src="/homedark/turtlesub.svg"
              alt="homeSub"
              className={styles.homeSubImg}
            />
          </div>
          <div className={styles.subDiv}>
            <h2 className={styles.title}>
              One Subscription, Unlimited Possibilities
            </h2>
            <p className={styles.des}>
              Best ROI For Design , Development & Digitization
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeSub;
