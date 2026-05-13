import React from "react";
import styles from "./LetsConnect.module.scss";
import { Link } from "@remix-run/react";

const LetsConnect = ({ data }: any) => {
  return (
    <>
      <div className={styles.lest_ConnectMainDiv}>
        <div className={styles.container}>
          <div className={styles.lets_ConnectSubDiv}>
            <div className={styles.lets_ConnectHead}>
              <h3 className={styles.lets_ConnectHeading}>Let’s connect</h3>
              <div className={styles.lets_ConnectDetails}>
                {/* <span className={styles.lets_ConnectDiscuss}>Let’s Discuss</span> */}
                <div className={styles.lets_ConnectText}>
                  <img src="/icons/callicon.svg" alt="callicon" />
                  <Link to="mailto:hey@10turtle.com">hey@10turtle.com</Link>
                </div>
              </div>
            </div>
            <div className={styles.lets_Connect_ImgRightDiv}>
              <img
                src={`${process.env.PUBLIC_IMAGE_URL}/${data?.metadata?.image?.url}`}
                alt="thankyou"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LetsConnect;
