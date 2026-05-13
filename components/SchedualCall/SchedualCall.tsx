import React from "react";
import styles from "./SchedualCall.module.scss";
import { InlineWidget } from "react-calendly";

const SchedualCall = () => {
  return (
    <>
      <div className={styles.priceMainDiv}>
        <div className={styles.priceContainer}>
          <div className={styles.priceSubDiv}>
            <div className={styles.priceHead}>
              <h1>Book a Call & Plan Your Next Project 🚀</h1>
              <p>
                Book a call with our experts to discuss your project needs and
                find the perfect solution. Whether it’s design, development, or
                marketing, we’re here to bring your ideas to life! 🚀
              </p>
            </div>
            <InlineWidget
              url="https://calendly.com/10turtle-com/30min?month=2025-01"
              styles={{
                height: "700px",
                width: "100%",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SchedualCall;
