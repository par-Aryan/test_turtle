import React, { Suspense, useRef } from "react";
import style from "./About.module.scss";
import Brand from "./Brand/Brand";
// import Slider from "react-slick";
const Slider = React.lazy(() => import("react-slick"));
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import ClientSlider from "components/HomePageNew/ClientSlider/ClientSlider";

function About() {
  const sliderRef = useRef<any>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    arrows: false,

    slidesToShow: 2,
    responsive: [
      {
        breakpoint: 2000, // From 1200px and below
        settings: {
          slidesToScroll: 1,
          infinite: true,
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1199, // From 1200px and below
        settings: {
          slidesToScroll: 1,
          infinite: true,

          slidesToShow: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const capabilitiesData = [
    {
      title: "Branding",
      items: [
        "Brand Strategy",
        "Brand Architecture",
        "Verbal Identity",
        "Visual Identity",
        "Brand Guidelines",
        "Brand Experiences",
      ],
    },
    {
      title: "Digital Products",
      items: [
        "Consumer & Enterprise Software",
        "User Research & Testing",
        "CX, UX & Interaction Design",
        "UI Design",
        "Motion Design",
        "Design Systems",
      ],
    },
    {
      title: "Websites",
      items: [
        "Content Strategy",
        "Web Design",
        "Interactive Experiences",
        "Content Production",
        "Frontend & Backend Development",
        "CMS Implementation",
      ],
    },
    {
      title: "Branding",
      items: [
        "Brand Strategy",
        "Brand Architecture",
        "Verbal Identity",
        "Visual Identity",
        "Brand Guidelines",
        "Brand Experiences",
      ],
    },
    {
      title: "Content",
      items: [
        "Art Direction",
        "Illustration & Graphic Design",
        "Iconography",
        "Animation",
        "Photo & Video",
        "3D",
      ],
    },
    {
      title: "Development",
      items: [
        "Technology Consulting",
        "Architecture Planning",
        "Mobile App Development",
        "Frontend Web Development",
        "Backend Development & API Integration",
        "Emerging Tech (AI, AR/VR, Wearables, Web3)",
      ],
    },
  ];

  const testimonials = [
    {
      id: 1,
      text: "I’ve worked with different freelance agencies in the past, but their work didn’t satisfy me the way 10turtle did. I am extremely happy I chose 10turtle. I look forward to working with you again.",
      author: "SCOTT",
      position: "Head of Operations",
    },
    {
      id: 2,
      text: "I was looking for a graphic design service, and that is when I came across 10turtle. Working with their team was a lot of fun; they did everything they could for me. The overall design turned out to be excellent. I liked it. Highly Recommend.",
      author: "BRANDA",
      position: "Chief of Marketing",
    },
    {
      id: 3,
      text: "I Am very happy with the presentation design slides I received. They are on point, attractive, and engaging too. Everyone was really happy with the presentation. Thank You, 10turtle.",
      author: "BRITTANY",
      position: "Vice precedent",
    },
    {
      id: 3,
      text: "I reached out to 10turtle for web redesign consultancy, and the creative team was exceptionally friendly. After providing the details, they offered me several ideas for it. Thanks a lot, 10turtle team!",
      author: "CHARLES",
      position: "CEO",
    },
  ];

  return (
    <div className={style.aboutMain}>
      <div className={style.aboutContainer}>
        <div className={style.aboutSub}>
          <div className={style.turtleStoryDiv}>
            <div className={style.storyHeadingDiv}>
              <h2>The Story of 10turtle</h2>
            </div>
            <div className={style.storyDescDiv}>
              <p>
                In a world where trends shift in the blink of an eye, 10turtle
                stands for something greater:
                <span> the power of timeless transformation.</span>
              </p>
              <p>
                The turtle, an enduring symbol of resilience and wisdom, thrives
                across oceans and continents, adapting without losing its
                essence. Its journey isn’t about speed but about thoughtful
                persistence and decisive purpose. Paired with the number
                &ldquo;10&rdquo;, representing excellence and completion, our
                name embodies a profound commitment to building brands that not
                only stand out today but endure for generations.
              </p>
              <p>
                At 10turtle, we redefine what it means to create a global brand.
                Our approach is anchored in a belief that every brand has the
                potential to transform its industry, provided it is built with
                clarity, strategy, and authenticity.
              </p>
            </div>
          </div>

          <div className={style.turtleLogoVid}>
            {/* <video
              src="/turtlelogoanimation.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls
              poster="/thumb.png"
              className={style.bannerVideo}
            /> */}
            <video
              className={style.bannerVideo}
              autoPlay
              muted // <-- add this
              playsInline
              loop
              controls={true}
              poster="/thumb.png"
              preload="auto"
              controlsList="nodownload"
            >
              <source src="/turtlelogoanimation.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className={style.turtleExpDiv}>
            <div className={style.turtleExpIn} ref={ref}>
              {inView && (
                <h3>
                  <CountUp start={0} end={78} duration={3} />
                </h3>
              )}
              <p>Global Team Members</p>
            </div>
            <div className={style.turtleExpIn} ref={ref}>
              {inView && (
                <h3>
                  <CountUp start={0} end={14} duration={5} />
                </h3>
              )}

              <p>Years In Business</p>
            </div>
            <div className={style.turtleExpIn} ref={ref}>
              {inView && (
                <h3>
                  <CountUp start={0} end={500} duration={2} />+
                </h3>
              )}

              <p>Project Completed</p>
            </div>
          </div>
        </div>
      </div>

      <div className={style.whyTurtleMain}>
        <div className={style.whyTurtleContainer}>
          <div className={style.whyTurtleSub}>
            <div className={style.whyTurtleHeading}>
              <h3>Why 10turtle?</h3>
            </div>
            <div className={style.whyTurtleDesc}>
              <div className={style.whyTurtledescSection}>
                <h4>We Think Beyond the Shell</h4>
                <p>
                  Like the turtle carries its home, we create brands that carry
                  their essence everywhere — adaptable yet unmistakable. Our
                  designs and strategies transcend trends, ensuring your brand
                  thrives in any market, culture, or context.
                </p>
              </div>

              <div className={style.whyTurtledescSection}>
                <h4>We Master the Art of Patience</h4>
                <p>
                  Great brands aren’t rushed; they are crafted with precision
                  and care. From in-depth discovery to flawless execution, we
                  take the time to understand your business at its core,
                  ensuring every element aligns with your vision.
                </p>
              </div>

              <div className={style.whyTurtledescSection}>
                <h4>We Lead with Strategy, Not Just Creativity</h4>
                <p>
                  Creativity is only as powerful as the strategy behind it. At
                  10turtle, we align every design choice, every message, and
                  every campaign with a singular goal: driving long-term impact
                  for your brand.
                </p>
              </div>

              <div className={style.whyTurtledescSection}>
                <h4>We Empower Your Legacy:</h4>
                <p>
                  A turtle’s shell evolves to protect and define it through
                  time. Similarly, we design brands that not only adapt to
                  change but set the standard for what’s next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={style.ourMissionMain}>
        <div className={style.ourMissionContainer}>
          <div className={style.ourMissionSub}>
            <div className={style.missionDescDiv}>
              <div className={style.missionDetailDiv}>
                <div className={style.missionImg}>
                  <img src="/icons/ourmission.svg" alt="ourmission" />
                </div>
                <div className={style.missionDetails}>
                  <h3>Our Mission</h3>
                  <p>
                    &ldquo;To ignite transformation through purpose-driven
                    innovation, inspiring individuals and organizations to
                    achieve their highest potential while fostering creativity,
                    connection, and sustainability in every endeavor.&rdquo;
                  </p>
                </div>
              </div>

              <div className={style.missionDetailDiv}>
                <div className={style.missionImg}>
                  <img src="/icons/ourvision.svg" alt="ourmission" />
                </div>
                <div className={style.missionDetails}>
                  <h3>Our Vision</h3>
                  <p>
                    &ldquo;To create a harmonious world where technology, art,
                    and humanity converge, empowering communities to thrive and
                    paving the way for a more enlightened and connected
                    future.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className={style.companyMissionImg}>
              <img src="/missionlogo.png" alt="companylogo" />
            </div>
          </div>
        </div>
      </div>

      <div className={style.capabilitiesMain}>
        <div className={style.turtlebgDiv}>
          <img src="/turtlebg2.svg" alt="10turtlebg" />
        </div>
        <div className={style.capabilitiesContainer}>
          <div className={style.capabilitiesSub}>
            <div className={style.capabilitiesHeading}>
              <h3>Capabilities</h3>
            </div>

            <div className={style.capabilitiesCategoriesDiv}>
              {capabilitiesData.map((category, index) => (
                <div className={style.category} key={index}>
                  <h4>{category.title}</h4>
                  <div className={style.categorydesc}>
                    {category.items.map((item, itemIndex) => (
                      <p key={itemIndex}>{item}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Brand />
      </div>
      <ClientSlider />

      {/* <div className={style.testinomialMain}>
        <div className={style.testinomialContainer}>
          <div className={style.testinomialSub}>
            <div className={style.testinomialCardsDiv}>
              <div className={style.testcarddiv}>
                <Suspense fallback={<div>Loading Slider...</div>}>
                  <Slider ref={sliderRef} {...settings}>
                    {testimonials.map((testimonial) => (
                      <div
                        key={testimonial.id}
                        className={style.testinomialcard}
                      >
                        <div className={style.testinomialcardInner}>
                          <div className={style.cardTop}>
                            <div className={style.cardImg}>
                              <img
                                src="/icons/testinomiallogo.svg"
                                alt="testimonial logo"
                              />
                            </div>
                            <div className={style.testinomialdesc}>
                              <p>{testimonial.text}</p>
                            </div>
                          </div>

                          <div className={style.cardUserDetail}>
                            <h4>{testimonial.author}</h4>
                            <p>{testimonial.position}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </Suspense>
              </div>
              <div className={style.sliderBtnDiv}>
                <button
                  onClick={() => sliderRef.current.slickPrev()}
                  className={style.prevButton}
                >
                  <FaArrowLeftLong />
                </button>

                <button
                  onClick={() => sliderRef.current.slickNext()}
                  className={style.nextButton}
                >
                  <FaArrowRightLong />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default About;
