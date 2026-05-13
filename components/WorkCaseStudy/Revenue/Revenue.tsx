import React from "react";
import styles from "./Revenue.module.scss";
import { Fade } from "react-awesome-reveal";

const Revenue = ({ data }: any) => {
  return (
    <>
      {data?.revenue && data?.revenue?.title !== "" && (
        <div className={styles.container}>
          <div className={styles.userFlowSubDiv}>
            <div className={styles.userFlowHead}>
              <span className={styles.userFlowNum}>
                {data?.revenue?.sectionNumber || "005"}
              </span>
              <Fade direction="up" triggerOnce={true}>
                <h3 className={styles.userFlowHeading}>
                  {data?.revenue?.title}
                </h3>
                <p className={styles.userFlowText}>
                  {data?.revenue?.description}
                </p>
              </Fade>
            </div>
            <div className={styles.userFlowBtmImgDiv}>
              <div className={styles.userFlowBtmImgDiv}>
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.revenue?.image?.url}`}
                  alt={
                    `${data?.revenue?.image?.alt}` ||
                    "10turtle case study revenue"
                  }
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Revenue;
