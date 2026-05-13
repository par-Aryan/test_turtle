import React from "react";
import styles from "./OverView.module.scss";
import { Fade } from "react-awesome-reveal";

const OverView = ({ data }: any) => {
  return (
    <>
      {/* <div className={styles.container}>
        <div className={styles.overviewSubDiv}>
          <div className={styles.overviewHead}>
            <span className={styles.overviewNum}>001</span>
            <h3 className={styles.overviewHeading}>Overview</h3>
            <p className={styles.overviewText}>
              Dall is a cutting-edge mobile application that leverages AI to
              revolutionize creativity. With features like Text-to-Image, Remix
              Image, Animate Image, and Text-to-Video generation, Dall empowers
              users to bring their ideas to life effortlessly. Designed for both
              professionals and enthusiasts, the app offers a seamless and
              intuitive experience for creating stunning visuals and animations.
            </p>
          </div>
          <div className={styles.overviewImageDiv}>
            <div className={styles.overviewLeftImgDiv}>
              <img src="/casestudy/overviewleft.png" alt="overviewleft" />
            </div>
            <div className={styles.overviewRightImgDiv}>
              <img src="/casestudy/overviewright.png" alt="overviewright" />
            </div>
          </div>
        </div>
      </div> */}
      {data?.overview && data?.overview?.sectionNumber && (
        <div className={styles.container}>
          <div className={styles.overviewSubDiv}>
            <div className={styles.overviewHead}>
              <span className={styles.overviewNum}>
                {data?.overview?.sectionNumber}
              </span>
              <Fade direction="up" triggerOnce={true}>
                <h3 className={styles.overviewHeading}>
                  {data?.overview?.title}
                </h3>
              </Fade>
              <Fade direction="up" triggerOnce={true}>
                <p className={styles.overviewText}>
                  {data?.overview?.description}
                </p>
              </Fade>
            </div>
            <div className={styles.overviewImageDiv}>
              <div className={styles.overviewLeftImgDiv}>
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.overview?.images[0]?.url}`}
                  alt={
                    `${data?.overview?.images[0]?.alt}` || "10turtle case study"
                  }
                  loading="lazy"
                />
              </div>
              <div className={styles.overviewRightImgDiv}>
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.overview?.images[1]?.url}`}
                  alt={
                    `${data?.overview?.images[1]?.alt}` || "10turtle case study"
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

export default OverView;
