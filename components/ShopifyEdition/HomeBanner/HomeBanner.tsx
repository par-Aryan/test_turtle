import React from "react";
import styles from "./HomeBanner.module.scss";

const HomeBanner = () => {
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
    { name: "Technology", link: "#developer", number: "XII" },
  ];

  return (
    <div className={styles.heroContent}>
      <div className={styles.menuBox}>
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
                <a href={item.link} className={styles.menuLink}>
                  {item.name}
                </a>
                <span className={styles.menuNumber}>{item.number}</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default HomeBanner;
