"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import style from "./HomeSlider.module.scss";
import { Link } from "@remix-run/react";

const HomeSlider = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: false,
    pauseOnFocus: false,
  };

  return (
    <>
      {/* <h1 style={{ display: "none" }}>
        Streamline Your Workflow with 10turtle
      </h1> */}
      <div className={style.sliderWrapper}>
        <Slider {...settings}>
          <div className={style.bgImg}>
            {/* <img src="/slider/slide.png" alt="10turtle" /> */}
            <video autoPlay muted loop className={style.video}>
              <source
                src="/homeslider/first.mp4"
                type="video/mp4"
                width="100%"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className={style.bgImg}>
            {/* <img src="/slider/slide1.png" alt="10turtle" /> */}
            <video autoPlay muted loop className={style.video}>
              <source
                src="/homeslider/second.mp4"
                type="video/mp4"
                width="100%"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className={style.bgImg}>
            {/* <img src="/slider/slide2.png" alt="10turtle" /> */}
            <video autoPlay muted loop className={style.video}>
              <source
                src="/homeslider/third.mp4"
                type="video/mp4"
                width="100%"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className={style.bgImg}>
            {/* <img src="/slider/slide2.png" alt="10turtle" /> */}
            <video autoPlay muted loop className={style.video}>
              <source
                src="/homeslider/fourth.mp4"
                type="video/mp4"
                width="100%"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className={style.bgImg}>
            {/* <img src="/slider/slide2.png" alt="10turtle" /> */}
            <video autoPlay muted loop className={style.video}>
              <source
                src="/homeslider/fifth.mp4"
                type="video/mp4"
                width="100%"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          {/* <div className={style.bgImg}>
            <img src="/slider/slide3.png" alt="10turtle" />
            <video autoPlay muted loop className={style.video}>
              <source src="/slider/slide1.mp4" type="video/mp4" width="100%" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className={style.bgImg}>
            <img src="/slider/slide4.png" alt="10turtle" />
            <video autoPlay muted loop className={style.video}>
              <source src="/slider/slide.mp4" type="video/mp4" width="100%" />
              Your browser does not support the video tag.
            </video>
          </div> */}
        </Slider>

        <div className={style.heroContainer}>
          {/* <div className={style.heading}>
            <h2>
              Frustrated with Delayed Projects, Endless Back-and-Forth, and
              Overpriced Freelancers?
            </h2>
            <p>Why Hire a Full Team When You Can Have It All in One Place?</p>
          </div> */}
          <div className={style.portfolioButton}>
            <Link to="/pricing">
              <button>Subscribe Now</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeSlider;
