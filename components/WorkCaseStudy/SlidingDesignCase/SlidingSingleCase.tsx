import React from "react";
import styles from "./SlidingSingleCase.module.scss";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Fade } from "react-awesome-reveal";

const SlidingSingleCase = ({ data }: any) => {
  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }
  // console.log(data?.uiDesign?.screens);
  const sliderSettings = {
    // dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const slides = [
    "/images/slide1.png",
    "/images/slide2.png",
    "/images/slide3.png",
  ];

  return (
    <>
      {data?.uiDesign && data?.uiDesign?.title && (
        <div className={styles.container}>
          <div className={styles.sliderSubDiv}>
            <div className={styles.sliderHead}>
              <div className={styles.sliderHeadText}>
                <span className={styles.sliderNum}>
                  {data?.uiDesign?.sectionNumber || "010"}
                </span>
                <Fade direction="up" triggerOnce={true}>
                  <h3 className={styles.sliderHeading}>
                    {data?.uiDesign?.title}
                  </h3>
                  <p className={styles.uidesignText}>
                    {data?.uiDesign?.description || ""}
                  </p>
                </Fade>
              </div>
              {/* <div className={styles.sliderHeadBtns}>
                <Fade direction="up" triggerOnce={true}>
                  <button className={styles.sliderBtn}>Pouch Design</button>
                  <button className={styles.sliderBtn}>Jerry can Design</button>
                </Fade>
              </div> */}
            </div>

            {data?.uiDesign?.screens?.url && (
              <div className={styles.slidingBtmDiv}>
                {!isMp4Video(data?.uiDesign?.screens?.url) ? (
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.uiDesign?.screens?.url}`}
                    width={"100%"}
                    alt={
                      `${data?.uiDesign?.screens?.alt}` || "10turtle case study"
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
                      data?.uiDesign?.screens?.thumbUrl
                        ? `${process.env.PUBLIC_IMAGE_URL}/${data?.uiDesign?.screens?.thumbUrl}`
                        : "/thumb.png"
                    }
                    className={styles.mainVideo}
                  >
                    <source
                      src={
                        data?.uiDesign?.screens?.url
                          ? `${process.env.PUBLIC_IMAGE_URL}/${data?.uiDesign?.screens?.url}`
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

export default SlidingSingleCase;
