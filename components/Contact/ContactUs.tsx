import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./ContactUs.module.scss";
import Map from "./Map";
import ContactUs1 from "./ContactUs1";
import { Link } from "@remix-run/react";

const ContactUs = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    customPaging: (i: number) => <button className={styles.customDot}></button>,
  };

  const slides = [
    "/images/slide1.png",
    "/images/slide2.png",
    "/images/slide3.png",
  ];
  return (
    <>
      <div className={styles.contactMainDiv}>
        {/* <h1 style={{ display: "none" }}>Let&apos;s Talk 10turtle</h1> */}
        <div className={styles.contactContainer}>
          <div className={styles.contactSubDiv}>
            <div className={styles.contactLeftDiv}>
              <div className={styles.contactleftUpDiv}>
                <h1>Let&apos;s Talk</h1>
                <p>
                  We&apos;d love to learn more about you and what we can design
                  and build together.
                </p>
              </div>
              <div className={styles.contactleftBtmDiv}>
                <div className={styles.contactDetails}>
                  <div className={styles.contactLeftDetail}>
                    <p>Become a Client</p>
                    <Link to="mailto:hey@10turtle.com">
                      <span>hey@10turtle.com</span>
                    </Link>
                  </div>
                  <div className={styles.contactRightDetail}>
                    <p>Work at 10turtle</p>
                    <Link to="mailto:jobs@10turtle.com">
                      <span>jobs@10turtle.com</span>
                    </Link>
                  </div>
                </div>
                <div className={styles.contactAiBtns}>
                  <Link to="https://wa.me/+916352275847" target="_blank">
                    <div className={styles.contactBtnDiv}>
                      <p>Connect on WhatsApp</p>
                      <img src="/icons/wbblack.svg" alt="whatsapp" />
                    </div>
                  </Link>
                  <Link to="mailto:hey@10turtle.com" target="_blank">
                    <div className={styles.contactBtnDiv}>
                      <p>Connect with Email Chat</p>
                      <img src="/icons/human.svg" alt="aichat" />
                    </div>
                  </Link>
                </div>
                <div className={styles.contactSocialIcons}>
                  <Link to={"/pricing"}>
                    <button className={styles.subscribeBtn}>
                      Subscribe now
                    </button>
                  </Link>
                  <Link
                    to={"https://calendly.com/10turtle-com/30min?month=2025-01"}
                  >
                    <button className={styles.btn}>Book a call</button>
                  </Link>
                </div>
              </div>
            </div>
            <div className={styles.contactRightDiv}>
              {/* <div className={styles.contactRightSliderDiv}>
                <Slider {...sliderSettings}>
                  {slides.map((slide, index) => (
                    <div key={index} className={styles.slideItem}>
                      <img src={slide} alt={`slide-${index + 1}`} />
                    </div>
                  ))}
                </Slider>
              </div> */}
              <Map />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
