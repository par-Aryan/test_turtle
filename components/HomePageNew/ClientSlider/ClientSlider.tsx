import React, { Suspense, useState, useMemo } from "react";
const Slider = React.lazy(() => import("react-slick"));
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./ClientSlider.module.scss";

function ClientSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const originalClientReviews = [
    {
      name: "Abbas T",
      designation: "Founder",
      video: "/pricings/Abbas-PixeledInk.mp4",
      thumbnail: "/pricings/Abbas-PixeledInk.webp",
    },
    {
      name: "Alex H",
      designation: "Creative Director",
      video: "/pricings/Alex-DeLucaDigital.mp4",
      thumbnail: "/pricings/Alex-DeLucaDigital.webp",
    },
    {
      name: "Scarlet L",
      designation: "Product Manager",
      video: "/pricings/Arya-MoreauSystems.mp4",
      thumbnail: "/pricings/Arya-MoreauSystems.webp",
    },
    {
      name: "Angelina R",
      designation: "CMO",
      video: "/pricings/client-4.mp4",
      thumbnail: "/pricings/client-4.webp",
    },
    {
      name: "George S",
      designation: "CEO",
      video: "/pricings/george-shada.mp4",
      thumbnail: "/pricings/george-shada.webp",
    },
    {
      name: "Chintan Gandhi",
      designation: "Owner",
      video: "/pricings/Chintan Gandhi.mp4",
      thumbnail: "/pricings/Chintan Gandhi.webp",
    },
    {
      name: "Pedro Aidar",
      designation: "CEO",
      video: "/pricings/Pedro Aidar.mp4",
      thumbnail: "/pricings/Pedro Aidar.webp",
    },
    // {
    //   name: "Ashli H",
    //   designation: "CEO",
    //   video: "/pricings/Ashli-Beskilled.mp4",
    //   thumbnail: "/pricings/Ashli-Beskilled.webp",
    // },
    {
      name: "Benjamin M",
      designation: "Head of Marketing",
      video: "/pricings/Benjaminn-IvanovDigital.mp4",
      thumbnail: "/pricings/Benjaminn-IvanovDigital.webp",
    },
    // {
    //   name: "Daniel F",
    //   designation: "CTO",
    //   video: "/pricings/DanielMercer-OrtegaLogic.mp4",
    //   thumbnail: "/pricings/DanielMercer-OrtegaLogic.webp",
    // },
    {
      name: "David R",
      designation: "Project Lead",
      video: "/pricings/David-IvanovDigital.mp4",
      thumbnail: "/pricings/David-IvanovDigital.webp",
    },
    {
      name: "Chang X",
      designation: "COO",
      video: "/pricings/Gordon-DataPlus.mp4",
      thumbnail: "/pricings/Gordon-DataPlus.webp",
    },
    {
      name: "Henrick W",
      designation: "UX Lead",
      video: "/pricings/Henrick-IvanovDigital.mp4",
      thumbnail: "/pricings/Henrick-IvanovDigital.webp",
    },
    {
      name: "James A",
      designation: "VP of Strategy",
      video: "/pricings/JamesWhitmore-DelacroixTechnologies.mp4",
      thumbnail: "/pricings/JamesWhitmore-DelacroixTechnologies.webp",
    },
    {
      name: "Sally P",
      designation: "Founder",
      video: "/pricings/sally-palmer.mp4",
      thumbnail: "/pricings/sally-palmer.webp",
    },
    // {
    //   name: "Jenn K",
    //   designation: "Marketing Manager",
    //   video: "/pricings/Jenn-BrünnTech.mp4",
    //   thumbnail: "/pricings/Jenn-BrünnTech.webp",
    // },
    // {
    //   name: "Jenny T",
    //   designation: "Founder",
    //   video: "/pricings/Jenny-SalsasFashion.mp4",
    //   thumbnail: "/pricings/Jenny-SalsasFashion.webp",
    // },
    // {
    //   name: "Jhon G",
    //   designation: "Tech Lead",
    //   video: "/pricings/Jhon-CodeNova.mp4",
    //   thumbnail: "/pricings/Jhon-CodeNova.webp",
    // },
    // {
    //   name: "Josh K",
    //   designation: "Managing Partner",
    //   video: "/pricings/Josh-AlessioCodeworks.mp4",
    //   thumbnail: "/pricings/Josh-AlessioCodeworks.webp",
    // },
    // {
    //   name: "Karim D",
    //   designation: "CTO",
    //   video: "/pricings/Karim-Zalmanix.mp4",
    //   thumbnail: "/pricings/Karim-Zalmanix.webp",
    // },
    // {
    //   name: "Lara Y",
    //   designation: "IT Director",
    //   video: "/pricings/Lara-AppleInfotech.mp4",
    //   thumbnail: "/pricings/Lara-AppleInfotech.webp",
    // },
    {
      name: "Laura R",
      designation: "Operations Head",
      video: "/pricings/Laura-Techsyde.mp4",
      thumbnail: "/pricings/Laura-Techsyde.webp",
    },
    // {
    //   name: "Mark P",
    //   designation: "Founder & CEO",
    //   video: "/pricings/MarkDavis-BrightPathSolutions.mp4",
    //   thumbnail: "/pricings/MarkDavis-BrightPathSolutions.webp",
    // },
    // {
    //   name: "Marry S",
    //   designation: "Lead Developer",
    //   video: "/pricings/Mena-ByteNest.mp4",
    //   thumbnail: "/pricings/Mena-ByteNest.webp",
    // },
    // {
    //   name: "Michelle L",
    //   designation: "Digital Strategist",
    //   video: "/pricings/Michelle-ReachinNetworks.mp4",
    //   thumbnail: "/pricings/Michelle-ReachinNetworks.webp",
    // },
    // {
    //   name: "Patrick T",
    //   designation: "Founder",
    //   video: "/pricings/Patrick-SmartChatAI.mp4",
    //   thumbnail: "/pricings/Patrick-SmartChatAI.webp",
    // },
    // {
    //   name: "Renya Q",
    //   designation: "Innovation Manager",
    //   video: "/pricings/Renya-NextEasy.mp4",
    //   thumbnail: "/pricings/Renya-NextEasy.webp",
    // },
    // {
    //   name: "Sam W",
    //   designation: "Senior Engineer",
    //   video: "/pricings/sam-KozlovSoft.mp4",
    //   thumbnail: "/pricings/sam-KozlovSoft.webp",
    // },
    {
      name: "Wang C",
      designation: "Co-Founder",
      video: "/pricings/wang-LarsenInnovations.mp4",
      thumbnail: "/pricings/wang-LarsenInnovations.webp",
    },
  ];

  // Shuffle array function
  const shuffleArray = (array: any) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Memoize shuffled reviews to prevent re-shuffling on re-renders
  const clientReviews = useMemo(() => shuffleArray(originalClientReviews), []);

  // Custom arrow components
  const NextArrow = ({ onClick, isLastSlide }: any) => {
    if (isLastSlide) return null;
    return (
      <button className={styles.nextArrow} onClick={onClick}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 18L15 12L9 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    );
  };

  const PrevArrow = ({ onClick, isFirstSlide }: any) => {
    if (isFirstSlide) return null;
    return (
      <button className={styles.prevArrow} onClick={onClick}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    );
  };

  const totalSlides = clientReviews.length;

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    beforeChange: (current: any, next: any) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 1599,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 350,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className={styles.clientSectionDiv}>
      <div className={styles.clientHeadingDiv}>
        <div className={styles.headingLeftDiv}>
          <span>What our clients say</span>
        </div>
      </div>
      <div className={styles.clientSliderDiv}>
        <div className={styles.clientSliderText}>
          <p className={styles.text}>
            <span>4000+</span> <br />
            Companies <br />
            Chose 10turtle! <br />
            Be the next
          </p>
        </div>

        <div className={styles.clientVideoDiv}>
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Slider {...settings}>
              {clientReviews.map((item, index) => (
                <div key={index} className={styles.clientReviewCard}>
                  <div className={styles.videoContainer}>
                    {/* <video
                      src={item.video}
                      loop
                      // muted
                      className={styles.video}
                      onMouseOver={(e: any) => e.target.play()}
                      onMouseOut={(e: any) => e.target.pause()}
                    /> */}
                    <video
                      className={styles.video}
                      onMouseOver={(e: any) => e.target.play()}
                      onMouseOut={(e: any) => e.target.pause()}
                      // autoPlay
                      playsInline
                      preload="none"
                      loop
                      poster={item.thumbnail}
                      // preload="auto"
                    >
                      <source src={`${item.video}`} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <div className={styles.clientInfoDiv}>
                      <div className={styles.clientName}>
                        <span>{item.name}</span>
                      </div>
                      <div className={styles.clientDesignation}>
                        <span>{item.designation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </Suspense>
        </div>
      </div>
    </div>
  );
}

export default ClientSlider;
