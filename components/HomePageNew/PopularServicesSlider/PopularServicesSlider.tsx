import React, { Suspense, useState } from "react";
const Slider = React.lazy(() => import("react-slick"));
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import styles from "./PopularServicesSlider.module.scss";
import { Link } from "@remix-run/react";
import useHydrated from "hooks/useHydrated";

// Custom Arrow Components
const NextArrow = ({ onClick, isLastSlide }: any) => {
  if (isLastSlide) return null;
  return (
    <button className={styles.nextArrow} onClick={onClick} aria-label="Next">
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
    <button
      className={styles.prevArrow}
      onClick={onClick}
      aria-label="Previous"
    >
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

const services = [
  {
    title: "AI Services",
    projects: "150 +",
    image: "/homenew/popservice/aiservices.webp",
    description: "Cutting-edge AI solutions to enhance your business",
    link: "/ai-chatbot-expert",
  },
  {
    title: "Graphic Design",
    projects: "120 +",
    image: "/homenew/popservice/graphicsdesign.webp",
    description: "Creative graphic design services for impactful branding",
    link: "/service/graphics-design",
  },
  {
    title: "Shopify Development",
    projects: "170 +",
    image: "/homenew/popservice/shopify.webp",
    description: "Innovative social media strategies to boost your brand",
    link: "/shopify-expert",
  },

  {
    title: "AI Automation",
    projects: "170 +",
    image: "/homenew/popservice/aiautomation.webp",
    description: "Streamline operations with intelligent AI automation",
    link: "/ai-automation",
  },
  {
    title: "Wordpress Development",
    projects: "170 +",
    image: "/homenew/popservice/wordpress.webp",
    description: "Robust WordPress solutions for dynamic websites",
    link: "/wordpress-expert",
  },
  {
    title: "SEO Services",
    projects: "170 +",
    image: "/homenew/popservice/socialmedia.webp",
    description: "Innovative social media strategies to boost your brand",
    link: "/marketing-material",
  },
  {
    title: "Website Development",
    projects: "190 +",
    image: "/homenew/popservice/website.webp",
    description: "Professional web solutions tailored to your business needs",
    link: "/service/web-development",
  },
  {
    title: "UX/UI Design",
    projects: "110 +",
    image: "/homenew/popservice/uxuidesign.webp",
    description: "User-centric design solutions",
    link: "/service/uiux",
  },
  {
    title: "Mobile App Development",
    projects: "100 +",
    image: "/homenew/popservice/mobileapp.webp",
    description: "Innovative mobile application solutions",
    link: "/service/mobile-app",
  },
  {
    title: "Software Development",
    projects: "150 +",
    image: "/homenew/popservice/software.webp",
    description: "Custom software solutions for complex business challenges",
    link: "/service/custom-software",
  },

  {
    title: "Digital Branding",
    projects: "80 +",
    image: "/homenew/popservice/digital.webp",
    description: "Comprehensive digital branding strategies",
    link: "/service/digital-marketing",
  },

  // {
  //   title: "Ecommerce Marketing",
  //   projects: "120 +",
  //   image: "/homenew/popservice/service4.png",
  //   description: "Comprehensive ecommerce marketing strategies",
  // },

  // {
  //   title: "Cloud Solutions",
  //   projects: "90 +",
  //   image: "/homenew/popservice/cloud.webp",
  //   description: "Robust cloud infrastructure and solutions",
  //   link: "/service/cloud-computing-security",
  // },
];

export default function PopularServicesSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const hydrated = useHydrated();
  const totalSlides = services.length;
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow isLastSlide={currentSlide === totalSlides - 1} />,
    prevArrow: <PrevArrow isFirstSlide={currentSlide === 0} />,
    beforeChange: (oldIndex: any, newIndex: any) => setCurrentSlide(newIndex),
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 950,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 525,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className={styles.bg}>
      <div className={styles.popularServicesContainer}>
        <div className={styles.sectionHeader}>
          <h2>Popular Services</h2>
        </div>
        {hydrated && (
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Slider {...settings}>
              {services.map((service, index) => (
                <Link
                  to={service.link}
                  key={index}
                  className={styles.slideWrapper}
                  // target="_blank"
                >
                  <div className={styles.serviceCard}>
                    <div className={styles.serviceImage}>
                      <img
                        src={service.image}
                        alt={`${service.title}-10turtle`}
                        loading="lazy"
                      />
                      {/* <div className={styles.projectCount}>
                      {service.projects} <p>Projects</p>
                    </div> */}
                      {/* <h3 className={styles.title}>{service.title}</h3> */}
                    </div>
                  </div>
                </Link>
              ))}
            </Slider>
          </Suspense>
        )}
        {/* <div className={styles.heading}>
          <h2>
            Frustrated with Delayed Projects, Endless Back-and-Forth, and
            Overpriced Freelancers?
          </h2>
          <p>Why hire a full team when you can have it all in one place?</p>
        </div> */}
      </div>
    </div>
  );
}
