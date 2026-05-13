import React from "react";
import styles from "./ThankyouCase.module.scss";

const ThankYouCase = ({ data }: any) => {
  return (
    <>
      {/* <div className={styles.thankyouMainDiv}>
        <div className={styles.container}>
          <div className={styles.thankyouSubDiv}>
            <div className={styles.thankyouHead}>
              <h3 className={styles.thankyouHeading}>Thanks for scrolling</h3>
              <div className={styles.thankyouDetails}>
                <span className={styles.thankyouDiscuss}>Let’s Discuss</span>
                <div className={styles.thankyouText}>
                  <img src="/icons/callicon.svg" alt="callicon" />
                  <a>genxi.io/dall/ai-art-generator</a>
                </div>
              </div>
            </div>
            <div className={styles.thankyouImgRightDiv}>
              <img src="/casestudy/thankyou.png" alt="thankyou" />
            </div>
          </div>
        </div>
      </div> */}

      <div className={styles.thankyouMainDiv}>
        <div className={styles.container}>
          <div className={styles.thankyouSubDiv}>
            <div className={styles.thankyouHead}>
              <h3 className={styles.thankyouHeading}>Thanks for scrolling</h3>
              <div className={styles.thankyouDetails}>
                <span className={styles.thankyouDiscuss}>Let’s Discuss</span>
                <div className={styles.thankyouText}>
                  <img src="/icons/callicon.svg" alt="callicon" />
                  <a
                    href={
                      data?.metadata?.projectUrl
                        ? data?.metadata?.projectUrl
                        : "/"
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {data?.metadata?.projectUrl}
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.thankyouImgRightDiv}>
              <img
                src={`${process.env.PUBLIC_IMAGE_URL}/${data?.metadata?.image?.url}`}
                alt="thankyou"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThankYouCase;
