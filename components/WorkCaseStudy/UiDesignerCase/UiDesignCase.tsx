import React from "react";
import styles from "./UiDesignCase.module.scss";
import { Fade } from "react-awesome-reveal";

const UiDesignCase = ({ data }: any) => {
  return (
    <>
      {/* <div className={styles.uidesignSubDiv}>
          <div className={styles.container}>
            <div className={styles.uidesignHead}>
              <span className={styles.uidesignNum}>010</span>
              <h3 className={styles.uidesignHeading}>UI Design</h3>
              <p className={styles.uidesignText}>
                The Dall UI design is sleek and modern, with vibrant color accents
                and intuitive controls, ensuring a visually engaging experience.
                It combines a minimalist aesthetic with functional elements to
                make complex AI tools accessible to users of all skill levels.
              </p>
            </div>
          </div>
          <div className={styles.uidesignBtmDiv}>
            <div className={styles.uidesignImgLeftDiv}>
              <img src="/casestudy/ui1.png" alt="ui1" />
            </div>
            <div className={styles.uidesignImgRightDiv}>
              <img src="/casestudy/ui2.png" alt="ui2" />
            </div>
          </div>
        </div> */}

      {data.uiDesign && (
        <div className={styles.uidesignSubDiv}>
          <div className={styles.container}>
            <div className={styles.uidesignHead}>
              <span className={styles.uidesignNum}>
                {data?.category === "graphics" ? "009" : "010"}
              </span>
              <Fade direction="up" triggerOnce={true}>
                <h3 className={styles.uidesignHeading}>
                  {data?.uiDesign?.title}
                </h3>
                <p className={styles.uidesignText}>
                  {data?.uiDesign?.description}
                </p>
              </Fade>
            </div>
          </div>
          <div className={styles.uidesignBtmDiv}>
            <img
              src={`${process.env.PUBLIC_IMAGE_URL}/${data?.uiDesign?.screens?.url}`}
              width={"100%"}
              alt="10turtle"
              loading="lazy"
            />
            {/* <div className={styles.uidesignImgLeftDiv}>
              <img src="/casestudy/ui1.png" alt="ui1" />
            </div>
            <div className={styles.uidesignImgRightDiv}>
              <img src="/casestudy/ui2.png" alt="ui2" />
            </div> */}
          </div>
        </div>
      )}
    </>
  );
};

export default UiDesignCase;
