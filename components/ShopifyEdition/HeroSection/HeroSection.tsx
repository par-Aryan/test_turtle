import React, { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HeroSection.module.scss";

// gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const menuBoxRef = useRef(null);
  const heroRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const menuItems = [
    { name: "Brand Strategy", link: "#sidekick", number: "I" },
    { name: "Creative Direction", link: "#agentic", number: "II" },
    { name: "Digital Presence", link: "#online", number: "III" },
    { name: "Experiential", link: "#retail", number: "IV" },
    { name: "Campaigns", link: "#marketing", number: "V" },
    { name: "Conversion", link: "#checkout", number: "VI" },
    { name: "Operations", link: "#operations", number: "VII" },
    { name: "Community", link: "#shop-app", number: "VIII" },
    { name: "Partnerships", link: "#b2b", number: "IX" },
    { name: "Insights", link: "#finance", number: "X" },
    { name: "Global Rollout", link: "#shipping", number: "XI" },
    // { name: "Technology", link: "#developer", number: "XII" },
  ];

  useEffect(() => {
    if (!isClient) return;
    // Disabled to prevent conflicts with GalaxyComponent
    // return;

    const initAnimation = async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      const menuBox = menuBoxRef.current;
      const hero = heroRef.current;
      const subtitle = hero?.querySelector(`.${styles.subtitle}`);

      if (!menuBox || !hero) return;

      // Create timeline for scroll animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          // markers: true, // Uncomment for debugging
        },
      });

      // Animate border opacity to 0 and move content to left
      tl.to(menuBox, {
        border: "none",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "85vh",
        position: "fixed",
        top: "15vh",
        left: 0,
        ease: "none",
      });

      tl.to(subtitle, {
        opacity: 0,
        // duration: 0.5,
        ease: "power1.out",
      });
    };

    initAnimation();

    // Cleanup
    // return () => {
    //   ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    // };
  }, [isClient]);

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.heroContent}>
        <div ref={menuBoxRef} className={styles.menuBox}>
          <div className={styles.header}>
            <h1 className={styles.title}>
              Creative
              <br />
              Br<span className={styles.aiText}>ai</span>nding
              <br />
              Agency
            </h1>
          </div>

          <div className={styles.subtitle}>
            <p>Global strategy, storytelling, and design systems.</p>
            <p>Built for ambitious brands across every market.</p>
          </div>

          <nav className={styles.nav}>
            <ul className={styles.menuList}>
              {menuItems.map((item, index) => (
                <li key={index} className={styles.menuItem}>
                  <p className={styles.menuLink}>{item.name}</p>
                  <span className={styles.menuNumber}>{item.number}</span>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
