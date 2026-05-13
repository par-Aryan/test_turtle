import React from "react";
import styles from "./LogoCase.module.scss";
import { Fade } from "react-awesome-reveal";

const LogoCase = ({ data }: any) => {
  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }
  // console.log(isMp4Video(data?.logo?.images[1]?.url));
  return (
    <>
      {data?.logo && data?.logo?.title && (
        <div className={styles.container}>
          <div className={styles.logoSubDiv}>
            <div className={styles.logoHead}>
              <span className={styles.logoNum}>
                {data?.logo?.sectionNumber || "006"}
              </span>
              <Fade direction="up" triggerOnce={true}>
                <h3 className={styles.logoHeading}>{data?.logo?.title}</h3>
                <p className={styles.logoText}>{data?.logo?.description}</p>
              </Fade>
            </div>
            <div className={styles.logoBtmImgDiv}>
              {data?.logo?.video?.url !== "" ? (
                <div className={styles.logoImgDiv}>
                  <video
                    autoPlay
                    muted
                    loop
                    controls
                    controlsList="nodownload"
                    poster={
                      data?.logo?.video?.thumbUrl
                        ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.video?.thumbUrl}`
                        : "/thumb.png"
                    }
                    className={styles.mainVideo}
                  >
                    <source
                      src={
                        data?.logo
                          ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.video?.url}`
                          : "/casestudy/logovideo.mp4"
                      }
                      type="video/mp4"
                      width="100%"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : null}

              <div className={styles.logoBothImageDiv}>
                {Array.isArray(data?.logo?.images) &&
                  data?.logo?.images.length > 0 &&
                  data?.logo?.images[0]?.url && (
                    <div className={styles.logoImgLeftDiv}>
                      {!isMp4Video(data?.logo?.images[0]?.url) ? (
                        <img
                          src={`${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[0]?.url}`}
                          alt={
                            data?.logo?.images[0]?.alt || "10turtle case study"
                          }
                          loading="lazy"
                        />
                      ) : (
                        <video
                          autoPlay
                          muted
                          loop
                          controls
                          controlsList="nodownload"
                          poster={
                            data?.logo?.images[0]?.thumbUrl
                              ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[0]?.thumbUrl}`
                              : "/thumb.png"
                          }
                          className={styles.mainVideo}
                        >
                          <source
                            src={
                              data?.logo?.images[0]?.url
                                ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[0]?.url}`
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
                {Array.isArray(data?.logo?.images) &&
                  data?.logo?.images.length > 0 &&
                  data?.logo?.images[1]?.url && (
                    <div className={styles.logoImgRightDiv}>
                      {!isMp4Video(data?.logo?.images[1]?.url) ? (
                        <img
                          src={`${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[1]?.url}`}
                          alt={
                            data?.logo?.images[1]?.alt || "10turtle case study"
                          }
                          loading="lazy"
                        />
                      ) : (
                        <video
                          autoPlay
                          muted
                          loop
                          className={styles.mainVideo}
                          poster={
                            data?.logo?.images[1]?.thumbUrl
                              ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[1]?.thumbUrl}`
                              : "/thumb.png"
                          }
                        >
                          <source
                            src={
                              data?.logo?.images[1]?.url
                                ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[1]?.url}`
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

              {Array.isArray(data?.logo?.images) &&
                data?.logo?.images.length > 2 &&
                data?.logo?.images[2]?.url && (
                  <div className={styles.logoImgDiv}>
                    {!isMp4Video(data?.logo?.images[2]?.url) ? (
                      <img
                        src={`${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[2]?.url}`}
                        alt={
                          data?.logo?.images[2]?.alt || "10turtle case study"
                        }
                        loading="lazy"
                      />
                    ) : (
                      <video
                        autoPlay
                        muted
                        loop
                        className={styles.mainVideo}
                        poster={
                          data?.logo?.images[2]?.thumbUrl
                            ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[2]?.thumbUrl}`
                            : "/thumb.png"
                        }
                      >
                        <source
                          src={
                            data?.logo?.images[2]?.url
                              ? `${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.images[2]?.url}`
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

              {data?.logo?.logo1ImageBanner &&
                data?.logo?.logo1ImageBanner?.url && (
                  <div className={styles.userFlowBtmImgDiv}>
                    <div className={styles.userFlowBtmImgDiv}>
                      <img
                        src={`${process.env.PUBLIC_IMAGE_URL}/${data?.logo?.logo1ImageBanner?.url}`}
                        alt={
                          `${data?.logo?.logo1ImageBanner?.alt}` ||
                          "10turtle case study revenue"
                        }
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}

              {/* {data?.logo?.img?.url !== "" ? (
              <div className={styles.logoImgDiv}>
               <img
                  src={"/casestudy/typography2.png"}
                  alt="logoleft"
                  loading="lazy"
                />
              </div>
            ) : null} */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LogoCase;
