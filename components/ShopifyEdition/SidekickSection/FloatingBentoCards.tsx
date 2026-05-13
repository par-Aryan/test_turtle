import React, { useState, useEffect, useRef } from "react";
import styles from "./FloatingBentoCards.module.scss";

export default function FloatingBentoCards() {
  const [mousePosition, setMousePosition] = useState<any>({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<any>(null);
  const [isInteractive, setIsInteractive] = useState<any>(false);
  const containerRef = useRef<any>(null);

  useEffect(() => {
    const handleMouseMove = (e: any) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);
    return () => container?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const cards = [
    {
      id: 1,
      text: "Build a brand positioning framework for our next global launch.",
      x: 20,
      y: 40,
      width: 280,
    },
    {
      id: 2,
      text: "Draft a campaign narrative that adapts to US, EU, and APAC audiences.",
      x: 48,
      y: 22,
      width: 300,
    },
    {
      id: 3,
      text: "Create a visual identity toolkit for social, web, and paid channels.",
      x: 65,
      y: 55,
      width: 320,
    },
    {
      id: 4,
      text: "Plan an experiential activation concept for an international product debut.",
      x: 70,
      y: 15,
      width: 300,
    },
    {
      id: 5,
      text: "Generate a cross-channel creative brief for our next quarter roadmap.",
      x: 35,
      y: 68,
      width: 260,
    },
    {
      id: 6,
      text: "Build an audience sentiment dashboard for campaign optimization.",
      x: 15,
      y: 15,
      width: 240,
    },
    {
      id: 7,
      text: "Set up localization checkpoints for all regional brand assets.",
      x: 52,
      y: 72,
      width: 220,
    },
    {
      id: 8,
      text: "Design a loyalty story arc for community and creator programs.",
      x: 75,
      y: 78,
      width: 240,
    },
  ];

  const calculateDistance = (x1: any, y1: any, x2: any, y2: any) =>
    Math.hypot(x2 - x1, y2 - y1);

  const getCardTransform = (card: any) => {
    if (!isInteractive || !containerRef.current)
      return { x: 0, y: 0, scale: 1, rotate: 0 };

    const cardX = (card.x / 100) * containerRef.current.offsetWidth;
    const cardY = (card.y / 100) * containerRef.current.offsetHeight;

    const distance = calculateDistance(
      mousePosition.x,
      mousePosition.y,
      cardX,
      cardY,
    );
    const influence = Math.max(0, 1 - distance / 350);

    return {
      x: (mousePosition.x - cardX) * influence * 0.05,
      y: (mousePosition.y - cardY) * influence * 0.05,
      scale: 1 + influence * 0.02,
      rotate: (mousePosition.x - cardX) * influence * 0.008,
    };
  };

  return (
    <div className={styles.wrapper}>
      <div
        ref={containerRef}
        className={styles.container}
        onMouseEnter={() => setIsInteractive(true)}
        onMouseLeave={() => setIsInteractive(false)}
      >
        {cards.map((card) => {
          const t = getCardTransform(card);
          const hovered = hoveredCard === card.id;

          return (
            <div
              key={card.id}
              className={styles.cardWrapper}
              style={{
                left: `${card.x}%`,
                top: `${card.y}%`,
                width: `${card.width}px`,
                transform: `
                  translate(calc(-50% + ${t.x}px), calc(-50% + ${t.y}px))
                  scale(${hovered ? 1.05 : t.scale})
                  rotate(${t.rotate}deg)
                `,
                zIndex: hovered ? 50 : 10,
              }}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div
                className={`${styles.card} ${hovered ? styles.cardHover : ""}`}
              >
                <p
                  className={`${styles.text} ${
                    hovered ? styles.textHover : ""
                  }`}
                >
                  {card.text}
                </p>

                <div className={styles.footer}>
                  <div
                    className={`${styles.icon} ${
                      hovered ? styles.iconLeftHover : ""
                    }`}
                  >
                    ✦
                  </div>
                  <div
                    className={`${styles.icon} ${styles.iconRight} ${
                      hovered ? styles.iconRightHover : ""
                    }`}
                  >
                    ▶
                  </div>
                </div>

                {hovered && <div className={styles.overlay} />}
              </div>
            </div>
          );
        })}

        {isInteractive && (
          <div
            className={styles.cursor}
            style={{ left: mousePosition.x, top: mousePosition.y }}
          />
        )}

        <div className={styles.blobPurple} />
        <div className={styles.blobBlue} />
      </div>
    </div>
  );
}
