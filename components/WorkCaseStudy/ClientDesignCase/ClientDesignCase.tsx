import React from "react";
import styles from "./ClientDesign.module.scss";
import { Fade } from "react-awesome-reveal";

const ClientDesign = ({ data }: any) => {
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
        <div className={styles.clientDesignSubDiv}>
          <div className={styles.clientHead}>
            <div className={styles.clientHeadUp}>
              <span className={styles.clientNum}>004</span>
              <h3 className={styles.clientHeading}>Client’s design vision</h3>
            </div>
            <div className={styles.clientHeadBtm}>
              <h5 className={styles.clientSubHeading}>
                How Did the Client Want the Design?
              </h5>
              <p className={styles.clientText}>
                The client envisions Dall as an intuitive and innovative
                platform that democratizes creativity through AI technology. The
                design should be sleek, modern, and minimalistic, focusing on
                accessibility for
              </p>
            </div>
          </div>
          <div className={styles.clientImgDiv}>
            <img src="/casestudy/clientdesign.png" alt="clientdesign" />
          </div>
        </div>
      </div> */}

      {data?.designVision?.title &&
        data?.designVision?.images?.length !== 0 && (
          <div className={styles.container}>
            <div className={styles.clientDesignSubDiv}>
              <div className={styles.clientHead}>
                <div className={styles.clientHeadUp}>
                  <span className={styles.clientNum}>
                    {data?.designVision?.sectionNumber || "004"}
                  </span>
                  <Fade direction="up" triggerOnce={true}>
                    <h3 className={styles.clientHeading}>
                      {data?.designVision?.title}
                    </h3>
                  </Fade>
                </div>
                <div className={styles.clientHeadBtm}>
                  <Fade direction="right" triggerOnce={true}>
                    <h5 className={styles.clientSubHeading}>
                      {data?.designVision?.subtitle}
                    </h5>
                    <p className={styles.clientText}>
                      {data?.designVision?.description}
                    </p>
                  </Fade>
                </div>
              </div>
              <div className={styles.clientBtmImgDiv}>
                <div className={styles.logoImgDiv}>
                  {!isMp4Video(data?.designVision?.images[0]?.url) ? (
                    <img
                      src={`${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[0]?.url}`}
                      alt={
                        `${data?.designVision?.images[0]?.alt}` ||
                        "10turtle case study"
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
                        data?.designVision?.images[0]?.thumbUrl
                          ? `${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[0]?.thumbUrl}`
                          : "/thumb.png"
                      }
                      className={styles.mainVideo}
                    >
                      <source
                        src={
                          data?.designVision?.images[0]?.url
                            ? `${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[0]?.url}`
                            : "/casestudy/logovideo.mp4"
                        }
                        type="video/mp4"
                        width="100%"
                      />
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
                {data?.designVision?.images[1]?.url && (
                  <div className={styles.logoBothImageDiv}>
                    {data?.designVision?.images[1]?.url && (
                      <div className={styles.logoImgLeftDiv}>
                        {!isMp4Video(data?.designVision?.images[1]?.url) ? (
                          <img
                            src={`${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[1]?.url}`}
                            alt={
                              `${data?.designVision?.images[1]?.alt}` ||
                              "10turtle case study"
                            }
                          />
                        ) : (
                          <video
                            autoPlay
                            muted
                            playsInline
                            controls
                            controlsList="nodownload"
                            poster={
                              data?.designVision?.images[1]?.thumbUrl
                                ? `${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[1]?.thumbUrl}`
                                : "/thumb.png"
                            }
                            loop
                            className={styles.mainVideo}
                          >
                            <source
                              src={
                                data?.designVision?.images[1]?.url
                                  ? `${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[1]?.url}`
                                  : "/casestudy/logovideo.mp4"
                              }
                              type="video/mp4"
                              width="100%"
                            />
                            Your browser does not support the video tag.
                          </video>
                        )}
                      </div>
                    )}
                    {data?.designVision?.images[2]?.url && (
                      <div className={styles.logoImgRightDiv}>
                        {!isMp4Video(data?.designVision?.images[2]?.url) ? (
                          <img
                            src={`${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[2]?.url}`}
                            alt={
                              `${data?.designVision?.images[2]?.alt}` ||
                              "10turtle case study"
                            }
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
                              data?.designVision?.images[2]?.thumbUrl
                                ? `${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[2]?.thumbUrl}`
                                : "/thumb.png"
                            }
                            className={styles.mainVideo}
                          >
                            <source
                              src={
                                data?.designVision?.images[2]?.url
                                  ? `${process.env.PUBLIC_IMAGE_URL}/${data?.designVision?.images[2]?.url}`
                                  : "/casestudy/logovideo.mp4"
                              }
                              type="video/mp4"
                              width="100%"
                            />
                            Your browser does not support the video tag.
                          </video>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
    </>
  );
};

export default ClientDesign;
