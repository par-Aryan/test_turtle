import React, { Suspense } from "react";
const Marquee = React.lazy(() => import("react-fast-marquee"));
import styles from "./TestimonialMarquee.module.scss"; // Import your CSS styles
import useHydrated from "hooks/useHydrated";

const TestimonialMarquee = () => {
  const hydrated = useHydrated();
  const testimonials = [
    {
      name: "Eleanor Vance",
      role: "CEO, Lumina Solutions",
      avatar: "/whyturtles/review/m1.webp",
      quote:
        "10turtle completely revolutionized our online presence. Their strategic approach to web development and their keen eye for user experience have been instrumental in our growth. We've seen a significant increase in engagement since partnering with them.",
    },
    {
      name: "David Chen",
      role: "Head of Marketing, Apex Innovations",
      avatar: "/whyturtles/review/m2.webp",
      quote:
        "The team at 10turtle is exceptional. Their creative solutions for our digital marketing campaigns exceeded all expectations. They truly understand how to connect with target audiences and deliver measurable results.",
    },
    {
      name: "Sophia Rodriguez",
      role: "Lead Designer, Aura Creative Studio",
      avatar: "/whyturtles/review/l1.webp",
      quote:
        "As a creative agency ourselves, we're discerning about partnerships. 10turtle's graphic design and UI/UX services are top-notch. Their ability to translate our vision into stunning visuals is remarkable.",
    },
    {
      name: "Marcus Bellweather",
      role: "CTO, Zenith Tech",
      avatar: "/whyturtles/review/m3.webp",
      quote:
        "10turtle's expertise in custom software development is unparalleled. They delivered a complex solution on time and within budget, demonstrating a deep understanding of our technical requirements and business goals.",
    },
    {
      name: "Isabella Rossi",
      role: "Social Media Manager, Bloom Botanics",
      avatar: "/whyturtles/review/l2.webp",
      quote:
        "Working with 10turtle has been a game-changer for our social media strategy. Their insightful analysis and creative content ideas have significantly boosted our brand's reach and engagement.",
    },
    {
      name: "Kevin Nguyen",
      role: "Product Manager, Velocity Systems",
      avatar: "/whyturtles/review/m4.webp",
      quote:
        "The mobile app development services provided by 10turtle were outstanding. They guided us through every step, ensuring a seamless user experience and a robust, scalable application.",
    },
    {
      name: "Chloe Davies",
      role: "Founder, Harmony Health",
      avatar: "/whyturtles/review/m5.webp",
      quote:
        "10turtle's AI services have allowed us to automate key processes, leading to significant efficiency gains. Their innovative solutions are tailored to our unique needs, and their support is always responsive.",
    },
    {
      name: "Liam O'Connell",
      role: "Director of Operations, Sterling Enterprises",
      avatar: "/whyturtles/review/l3.webp",
      quote:
        "The team at 10turtle is incredibly skilled in video and animation. They produced high-quality promotional videos that perfectly captured our brand's essence and message.",
    },
    {
      name: "Ava Miller",
      role: "Brand Strategist, Horizon Group",
      avatar: "/whyturtles/review/l4.webp",
      quote:
        "10turtle's strategic guidance has been invaluable. They helped us refine our brand identity and messaging, ensuring consistency and impact across all platforms.",
    },
    {
      name: "Ethan Brooks",
      role: "Lead Developer, Quantum Loop Solutions",
      avatar: "/whyturtles/review/m6.webp",
      quote:
        "We were impressed by 10turtle's proficiency in Blockchain & Web3 technologies. They provided expert consultation and development, helping us navigate this complex landscape with confidence.",
    },
  ];

  const firstRowTestimonials = testimonials.slice(0, 5);
  const secondRowTestimonials = testimonials.slice(3, 5);
  const thirdRowTestimonials = testimonials.slice(5, 10);

  const TestimonialCard = ({ testimonial }: any) => (
    <div className={styles.testimonialCard}>
      <div className={styles.cardContent}>
        <div className={styles.userInfo}>
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className={styles.avatar}
          />
          <div className={styles.userDetails}>
            <h4 className={styles.userName}>{testimonial.name}</h4>
            <p className={styles.userRole}>{testimonial.role}</p>
          </div>
        </div>
        <p className={styles.quote}>"{testimonial.quote}"</p>
      </div>
    </div>
  );
  const TestimonialCard1 = ({ testimonial }: any) => (
    <div className={styles.testimonialCard1}>
      <div className={styles.cardContent}>
        <div className={styles.userInfo}>
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className={styles.avatar}
          />
          <div className={styles.userDetails}>
            <h4 className={styles.userName}>{testimonial.name}</h4>
            <p className={styles.userRole}>{testimonial.role}</p>
          </div>
        </div>
        <p className={styles.quote}>"{testimonial.quote}"</p>
      </div>
    </div>
  );
  const TrustedSection = () => (
    <div className={styles.trustedSection}>
      <h2 className={styles.trustedTitle}>TRUSTED BY THOUSANDS</h2>
      <p className={styles.trustedSubtitle}>
        With a 4.8/5 star rating, 10turtle has been a game-changer for numerous
        brands and agencies
      </p>
    </div>
  );

  const middleData = [
    {
      name: "Jacob Lee",
      role: "Senior Engineer, Forge Technologies",
      avatar: "/whyturtles/review/l5.webp",
      quote:
        "1The custom software solutions developed by 10turtle have been incredibly robust and efficient. They’ve solved complex problems for us and empowered our team with powerful tools.",
    },
    {
      sec: true,
    },
    {
      name: "Charlotte Green",
      role: "Head of Innovation, FutureScape Labs",
      avatar: "/whyturtles/review/l6.webp",
      quote:
        "10turtle's ability to understand and implement emerging technologies, like their work in AI, is truly impressive. They are a forward-thinking partner that helps us stay ahead of the curve.",
    },
  ];

  return (
    <div className={styles.container}>
      {/* First Row - Left Marquee */}
      <div className={styles.marqueeRow}>
        {hydrated && (
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Marquee
              direction="left"
              speed={40}
              gradient={false}
              pauseOnHover={true}
            >
              {firstRowTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`first-${index}`}
                  testimonial={testimonial}
                />
              ))}
              {/* Duplicate for seamless loop */}
              {firstRowTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`first-dup-${index}`}
                  testimonial={testimonial}
                />
              ))}
            </Marquee>
          </Suspense>
        )}
      </div>

      {/* Second Row - Static/Fixed */}
      <div className={styles.staticRow}>
        {middleData.map((testimonial, index) =>
          testimonial.sec === true ? (
            <TrustedSection />
          ) : (
            <TestimonialCard1
              key={`static-${index}`}
              testimonial={testimonial}
            />
          ),
        )}
      </div>

      {/* Third Row - Right Marquee */}
      <div className={styles.marqueeRow}>
        {hydrated && (
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Marquee
              direction="right"
              speed={45}
              gradient={false}
              pauseOnHover={true}
            >
              {thirdRowTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`third-${index}`}
                  testimonial={testimonial}
                />
              ))}
              {/* Duplicate for seamless loop */}
              {thirdRowTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`third-dup-${index}`}
                  testimonial={testimonial}
                />
              ))}
            </Marquee>
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default TestimonialMarquee;
