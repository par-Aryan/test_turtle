import React, { Suspense, useRef } from "react";
const Slider = React.lazy(() => import("react-slick"));
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./Testimonials.module.scss";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote:
      "10turtle isn't just a workplace it's a growth platform. The flexible hours and supportive culture have allowed me to balance my personal commitments while advancing my career. The exposure to diverse projects keeps every day interesting!",
    name: "Priya Sharma",
    role: "Senior Web Developer",
    avatar: "P",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The AI-driven tools we use here are exceptional. I've learned more in my first year at 10turtle than I did in three years elsewhere. The performance-based rewards system truly recognizes hard work, and the team feels like family.",
    name: "Rahul Patel",
    role: "UI/UX Designer",
    avatar: "R",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "What I appreciate most is the employee-centric approach. The HR team genuinely cares about our wellbeing and career goals. The festival celebrations and team activities create a vibrant, inclusive atmosphere.",
    name: "Sneha Mehta",
    role: "Project Manager Executive",
    avatar: "S",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "10turtle is a leading IT company based out of Surat and I guess one of those companies where people actually grow in terms of candidature and as an indiviual. I personally love the company. You don't work with CEOs in other companies, but in here you do.",
    name: "Suketu Rohit",
    role: "Business Development Executive",
    avatar: "S",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "As a fresher, 10turtle has been an enlightening experience. Its user-friendly interface simplifies navigation, making complex concepts accessible. The platform's versatility caters to various industries, accommodating diverse needs effortlessly.",
    name: "Veer Makwana",
    role: "WordPress Developer",
    avatar: "V",
    rating: 5,
  },
  {
    id: 6,
    quote:
      "As a developer, I’ve had the pleasure of working with 10turtle  on several projects, and I can confidently say they deliver exceptional service. Their team is highly professional, detail-oriented, and responsive.",
    name: "Nitin Rathod",
    role: "Senior Frontend Developer",
    avatar: "N",
    rating: 5,
  },
  {
    id: 7,
    quote:
      "Working at 10turtle has been incredibly positive. The friendly, cooperative atmosphere makes each day enjoyable. Surrounded by skilled and fun-loving colleagues, I've thrived in a supportive environment that encourages collaboration and personal growth. Thanks to ample resources and guidance, I've significantly developed my skills here.",
    name: "Sanjana Nagpure",
    role: "Senior Graphics Designer",
    avatar: "S",
    rating: 5,
  },
  {
    id: 8,
    quote:
      "I recently had the chance to work with 10turtle, and I’m truly impressed. Their team offers top-notch IT services with a focus on understanding the specific needs of their clients. Whether it's software development or network solutions, their expertise and attention to detail stand out.",
    name: "Gupta",
    role: "Project Executive",
    avatar: "G",
    rating: 5,
  },
  {
    id: 9,
    quote:
      "Great ambiance with a work-friendly atmosphere and cooperative team members",
    name: "Uvais Shaikh",
    role: "Project Manager",
    avatar: "U",
    rating: 5,
  },
  {
    id: 10,
    quote:
      "I am learning a lot in Par Solution! The team support here is excellent. Thank you...10turtle",
    name: "Priyanshi Vaghasiya",
    role: "Graphic Designers",
    avatar: "P",
    rating: 5,
  },
  {
    id: 11,
    quote:
      "Outstanding service! The staff was attentive and helpful, making my experience exceptional.🙂",
    name: "Ashvi Chovatiya",
    role: "Graphic Designers",
    avatar: "A",
    rating: 5,
  },
  {
    id: 12,
    quote:
      "One think of par solution is that this is a friendly & team leader are always their for help.",
    name: "Meet Rathod",
    role: "Graphic Designers",
    avatar: "M",
    rating: 5,
  },
  {
    id: 13,
    quote:
      "Outstanding service and support! consistently delivers exceptional solutions with a team of highly skilled professionals. Highly recommend for any tech needs.",
    name: "Punit Vadhwani",
    role: "Frontend Developer",
    avatar: "P",
    rating: 5,
  },
];

const Testimonials = () => {
  const sliderRef = useRef<any>(null);
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [slidesToShow, setSlidesToShow] = React.useState(3);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (current: number, next: number) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSlidesToShow(1);
      } else if (window.innerWidth <= 1000) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  const isFirstSlide = currentSlide === 0;
  const isLastSlide = currentSlide >= testimonialsData.length - slidesToShow;

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>WHAT OUR TEAM SAYS</h2>
          <p className={styles.subtitle}>Hear From Those Who Know Us Best</p>
        </div>

        <div className={styles.sliderWrapper}>
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Slider ref={sliderRef} {...settings}>
              {testimonialsData.map((testimonial, index) => (
                <div key={testimonial.id} className={styles.slideItem}>
                  <div className={styles.card} data-avatar={index % 3}>
                    <div className={styles.stars}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className={styles.star}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <p className={styles.quote}>{testimonial.quote}</p>
                    <div className={styles.author}>
                      <div className={styles.avatar}>{testimonial.avatar}</div>
                      <div className={styles.authorInfo}>
                        <h4 className={styles.authorName}>
                          {testimonial.name}
                        </h4>
                        <p className={styles.authorRole}>{testimonial.role}</p>
                      </div>
                    </div>
                    <div className={styles.quoteNumber}>
                      {String(testimonial.id).padStart(2, "0")}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </Suspense>
        </div>

        <div className={styles.navigation}>
          <button
            className={styles.navButton}
            onClick={handlePrev}
            disabled={isFirstSlide}
            aria-label="Previous testimonial"
            style={{ opacity: isFirstSlide ? "0.5" : "1" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button
            className={styles.navButton}
            onClick={handleNext}
            disabled={isLastSlide}
            style={{ opacity: isLastSlide ? "0.5" : "1" }}
            aria-label="Next testimonial"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
