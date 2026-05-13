import React from "react";
import styles from "./UserFlowCase.module.scss";
import { Fade } from "react-awesome-reveal";

const UserFlowCase = ({ data }: any) => {
  return (
    <>
      {/* <div className={styles.container}>
        <div className={styles.userFlowSubDiv}>
          <div className={styles.userFlowHead}>
            <span className={styles.userFlowNum}>005</span>
            <h3 className={styles.userFlowHeading}>User Flow</h3>
            <p className={styles.userFlowText}>
              Dall offers a seamless user flow where users select a feature,
              input prompts or upload content, and customize results
              effortlessly. With instant previews and easy export options, the
              app transforms ideas into visuals in just a few steps.
            </p>
          </div>
          <div className={styles.userFlowBtmImgDiv}>
            <div className={styles.userFlowBtmImgDiv}>
              <img src="/casestudy/userflow.png" alt="userflow" />
            </div>
          </div>
        </div>
      </div> */}
      {data?.userFlow && data?.userFlow?.title !== "" && (
        <div className={styles.container}>
          <div className={styles.userFlowSubDiv}>
            <div className={styles.userFlowHead}>
              <span className={styles.userFlowNum}>
                {data?.userFlow?.sectionNumber || "005"}
              </span>
              <Fade direction="up" triggerOnce={true}>
                <h3 className={styles.userFlowHeading}>
                  {data?.userFlow?.title}
                </h3>
                <p className={styles.userFlowText}>
                  {data?.userFlow?.description}
                </p>
              </Fade>
            </div>
            <div className={styles.userFlowBtmImgDiv}>
              <div className={styles.userFlowBtmImgDiv}>
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.userFlow?.image?.url}`}
                  alt={`${data?.userFlow?.image?.alt}` || "10turtle case study"}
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

export default UserFlowCase;
