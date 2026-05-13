import React, { Suspense } from "react";
import styles from "./SliderDiv.module.scss";
const Slider = React.lazy(() => import("react-slick"));
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Fade } from "react-awesome-reveal";

const SliderDiv = ({ data }: any) => {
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
      {data.slider &&
        data?.slider?.screens?.length !== 0 &&
        data.slider.screens.filter((item: any) => item.url !== "").length >
          0 && (
          <div className={styles.container}>
            <div className={styles.sliderSubDiv}>
              <div className={styles.sliderHead}>
                <div className={styles.sliderHeadText}>
                  <span className={styles.sliderNum}>
                    {data?.slider?.sectionNumber}
                  </span>
                  <Fade direction="up" triggerOnce={true}>
                    <h3 className={styles.sliderHeading}>
                      {data?.slider?.title}
                    </h3>
                  </Fade>
                </div>
                {/* <div className={styles.sliderHeadBtns}>
                <Fade direction="up" triggerOnce={true}>
                  <button className={styles.sliderBtn}>Pouch Design</button>
                  <button className={styles.sliderBtn}>Jerry can Design</button>
                </Fade>
              </div> */}
              </div>

              <div className={styles.slidingBodyDiv}>
                <Suspense fallback={<div>Loading Marquee...</div>}>
                  <Slider {...sliderSettings}>
                    {data?.slider?.screens.map((slide: any, i: number) => (
                      <div key={i} className={styles.slideItem}>
                        <img
                          key={i}
                          src={`${process.env.PUBLIC_IMAGE_URL}/${slide.url}`}
                          //   src={slide}
                          alt={`${slide?.alt}` || "10turtle case study"}
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </Slider>
                </Suspense>
              </div>
            </div>
          </div>
        )}
    </>
  );
};

export default SliderDiv;
