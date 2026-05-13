import React from "react";
import styles from "./ProSolCase.module.scss";
import { Fade } from "react-awesome-reveal";

const ProSolCase = ({ data }: any) => {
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
        <div className={styles.proSolSubDiv}>
          <div className={styles.proSolUpDiv}>
            <div className={styles.proSolUpLeftDiv}>
              <div className={styles.proSolDetail}>
                <p>Industry</p>
                <span>Mobile</span>
              </div>
              <div className={styles.proSolDetail}>
                <p>What we did</p>
                <span>User Research</span>
                <span>UI UX Designing</span>
                <span>Design Audit</span>
              </div>
              <div className={styles.proSolDetail}>
                <p>Platform</p>
                <span>Mobile Application</span>
              </div>
            </div>
            <div className={styles.proSolUpRightDiv}>
              <div className={styles.proSolRightDetailDiv}>
                <span className={styles.proSolNum}>002</span>
                <h3 className={styles.proSolHeading}>Problem</h3>
                <p className={styles.proSolText}>
                  Traditional design tools often require technical expertise,
                  making it challenging for non-designers to create high-quality
                  visuals and animations. Additionally, the time and cost
                  involved in generating custom content can be prohibitive for
                  many users.
                </p>
              </div>
              <div className={styles.proSolDetailDiv}>
                <span className={styles.proSolNum}>003</span>
                <h3 className={styles.proSolHeading}>Solution</h3>
                <p className={styles.proSolText}>
                  Dall harnesses the power of AI to streamline the creative
                  process, allowing users to generate images, animations, and
                  videos from simple text prompts. The app offers an intuitive,
                  user-friendly interface, enabling anyone, regardless of design
                  experience, to produce professional-level content quickly and
                  affordably. By eliminating the barriers of traditional design
                  tools, Dall empowers users to bring their ideas to life with
                  ease and efficiency.
                </p>
              </div>
            </div>
          </div>
          <div className={styles.proSolBtmImgDiv}>
            <img src="/casestudy/prosol.png" alt="prosol" />
          </div>
        </div>
      </div> */}

      {data?.problem?.title && data?.solution?.title && (
        <div className={styles.container}>
          <div className={styles.proSolSubDiv}>
            <div className={styles.proSolUpDiv}>
              <div className={styles.proSolUpLeftDiv}>
                <Fade direction="up" triggerOnce={true}>
                  <div className={styles.proSolDetail}>
                    <p>Industry</p>
                    <span>{data?.projectDetails?.industry}</span>
                  </div>
                  <div className={styles.proSolDetail}>
                    <p>What we did</p>
                    {data?.sidebar?.whatWeDid?.map((val: string, i: number) => (
                      <span key={i}>{val}</span>
                    ))}

                    {/* <span>User Research</span>
                    <span>UI UX Designing</span>
                    <span>Design Audit</span> */}
                  </div>
                  <div className={styles.proSolDetail}>
                    <p>Platform</p>
                    <span></span>
                    <span>
                      {data?.sidebar?.platform?.type &&
                      data?.sidebar?.platform?.type.length !== 0
                        ? data?.sidebar?.platform?.type
                        : "-"}
                    </span>
                  </div>
                </Fade>
              </div>
              <div className={styles.proSolUpRightDiv}>
                <Fade direction="right" triggerOnce={true}>
                  <div className={styles.proSolRightDetailDiv}>
                    <span className={styles.proSolNum}>002</span>
                    <h3 className={styles.proSolHeading}>
                      {data?.problem?.title}
                    </h3>
                    <p className={styles.proSolText}>
                      {data?.problem?.description}
                    </p>
                  </div>
                </Fade>
                <Fade direction="right" triggerOnce={true}>
                  <div className={styles.proSolDetailDiv}>
                    <span className={styles.proSolNum}>003</span>
                    <h3 className={styles.proSolHeading}>
                      {data?.solution?.title}
                    </h3>
                    <p className={styles.proSolText}>
                      {data?.solution?.description}
                    </p>
                  </div>
                </Fade>
              </div>
            </div>

            {data?.showcase?.url && (
              <div className={styles.proSolBtmImgDiv}>
                {!isMp4Video(data?.showcase?.url) ? (
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.showcase?.url}`}
                    alt={`${data?.showcase?.alt}` || "10turtle case study"}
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
                      data?.showcase?.thumbUrl
                        ? `${process.env.PUBLIC_IMAGE_URL}/${data?.showcase?.thumbUrl}`
                        : "/thumb.png"
                    }
                    className={styles.mainVideo}
                  >
                    <source
                      src={
                        data?.showcase?.url
                          ? `${process.env.PUBLIC_IMAGE_URL}/${data?.showcase?.url}`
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
        </div>
      )}
    </>
  );
};

export default ProSolCase;
