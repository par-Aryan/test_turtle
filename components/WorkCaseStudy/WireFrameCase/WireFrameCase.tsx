import React from "react";
import styles from "./WireFrameCase.module.scss";
import { Fade } from "react-awesome-reveal";

const WireFrameCase = ({ data }: any) => {
  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }
  return (
    <>
      {/* <div className={styles.container}>
        <div className={styles.wireframeSubDiv}>
          <div className={styles.wireframeHead}>
            <span className={styles.wireframeNum}>009</span>
            <h3 className={styles.wireframeHeading}>Wireframe</h3>
            <p className={styles.wireframeText}>
              The Dall wireframe is designed with a clean, user-friendly layout,
              focusing on intuitive navigation and easy access to key features
              like text-to-image generation, remixing, and animation tools. The
              layout prioritizes simplicity and functionality, ensuring a
              seamless user experience.
            </p>
          </div>
          <div className={styles.wireframeBtmDiv}>
            <img src="/casestudy/wireframe.png" alt="typography" />
          </div>
        </div>
      </div> */}
      {data.wireFrame && data?.wireFrame?.sectionNumber && (
        <div className={styles.container}>
          <div className={styles.wireframeSubDiv}>
            <div className={styles.wireframeHead}>
              <span className={styles.wireframeNum}>
                {data?.wireFrame?.sectionNumber}
              </span>
              <Fade direction="up" triggerOnce={true}>
                <h3 className={styles.wireframeHeading}>
                  {data?.wireFrame?.title}
                </h3>
                <p className={styles.wireframeText}>
                  {data?.wireFrame?.description}
                </p>
              </Fade>
            </div>
            <div className={styles.wireframeBtmDiv}>
              {!isMp4Video(data?.wireFrame?.images?.url) ? (
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.wireFrame?.images?.url}`}
                  alt={
                    `${data?.wireFrame?.images?.alt}` || "10turtle case study"
                  }
                  loading="lazy"
                />
              ) : (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  controlsList="nodownload"
                  poster={
                    data?.wireFrame?.images?.thumbUrl
                      ? `${process.env.PUBLIC_IMAGE_URL}/${data?.wireFrame?.images?.thumbUrl}`
                      : "/thumb.png"
                  }
                  className={styles.mainVideo}
                >
                  <source
                    src={
                      data?.wireFrame?.images?.url
                        ? `${process.env.PUBLIC_IMAGE_URL}/${data?.wireFrame?.images?.url}`
                        : "/casestudy/logovideo.mp4"
                    }
                    type="video/mp4"
                    width="100%"
                  />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WireFrameCase;
