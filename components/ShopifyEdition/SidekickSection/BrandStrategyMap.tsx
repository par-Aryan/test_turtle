import { useEffect, useRef, useState } from "react";
import styles from "./BrandStrategyMap.module.scss";

type RouteItem = {
  name: string;
  badge: string | null;
  x: number; // percentage
  y: number; // percentage
  description: string;
  emojis: string[];
};

const routes: RouteItem[] = [
  {
    name: "/positioning-audit",
    badge: "↑1",
    x: 10,
    y: 68,
    description:
      "Audit our market position to identify white-space opportunities and sharpen competitive differentiation.",
    emojis: ["🔥", "🍂", "❤️"],
  },
  {
    name: "/brand-identity-refresh",
    badge: "↑1",
    x: 86,
    y: 26,
    description:
      "Create a high-impact visual identity refresh for global campaign rollouts.",
    emojis: ["👼", "🎨"],
  },
  {
    name: "/channel-strategy",
    badge: null,
    x: 34,
    y: 35,
    description:
      "Optimize channel mix using performance data, audience behavior, and strategic brand priorities.",
    emojis: ["🦗", "👼"],
  },
  {
    name: "/campaign-storyline",
    badge: "↑1",
    x: 3,
    y: 31,
    description:
      "Design a unified campaign storyline for social, paid, web, and lifecycle communications.",
    emojis: ["✉️", "📧"],
  },
  {
    name: "/audience-cohorts",
    badge: "↑1",
    x: 16,
    y: 19,
    description:
      "Identify high-value audience cohorts and define tailored messaging for each segment.",
    emojis: ["🔄", "💫"],
  },
  {
    name: "/content-inventory",
    badge: null,
    x: 57,
    y: 25,
    description:
      "Map existing brand assets and identify content gaps for upcoming regional launches.",
    emojis: ["📦", "✅"],
  },
  {
    name: "/offer-narrative",
    badge: "↑1",
    x: 23,
    y: 60,
    description:
      "Craft offer messaging that protects brand value while improving campaign conversion.",
    emojis: ["💰", "🎯"],
  },
  {
    name: "/social-creative",
    badge: "↑1",
    x: 82,
    y: 61,
    description:
      "Generate on-brand social concepts tailored for platform behavior and audience intent.",
    emojis: ["📱", "✨", "💬"],
  },
  {
    name: "/re-engagement-flow",
    badge: null,
    x: 33,
    y: 23,
    description:
      "Design a re-engagement journey that reconnects dormant audiences with compelling brand stories.",
    emojis: ["🎯", "💌"],
  },
  {
    name: "/performance-snapshot",
    badge: "↑1",
    x: 65,
    y: 13,
    description:
      "Generate executive-ready summaries of campaign impact, brand reach, and growth momentum.",
    emojis: ["📊", "📈"],
  },
  {
    name: "/campaign-deep-dive",
    badge: "↑1",
    x: 59,
    y: 41,
    description:
      "Analyze campaign-level performance to identify the creative and messaging levers driving results.",
    emojis: ["🔍", "📦"],
  },
  {
    name: "/brand-themes",
    badge: "↑1",
    x: 53,
    y: 53,
    description:
      "Create strategic brand themes that guide quarterly campaigns and content programming.",
    emojis: ["📚", "🎨"],
  },
  {
    name: "/new-audience",
    badge: null,
    x: 43,
    y: 61,
    description:
      "Design first-impression journeys that convert new visitors into loyal brand advocates.",
    emojis: ["🆕", "⭐"],
  },
  {
    name: "/seasonal-playbook",
    badge: "↑1",
    x: 49,
    y: 77,
    description:
      "Build seasonal campaign playbooks that keep your brand timely, relevant, and memorable.",
    emojis: ["🎁", "🎄"],
  },
  {
    name: "/offer-bundles",
    badge: null,
    x: 1,
    y: 52,
    description:
      "Package products and stories into compelling offers aligned with audience motivations.",
    emojis: ["📦", "🤝"],
  },
  {
    name: "/discoverability",
    badge: null,
    x: 16,
    y: 9,
    description:
      "Improve organic visibility through search-led content strategy and semantic brand messaging.",
    emojis: ["🔍", "📈"],
  },
  {
    name: "/conversion-friction",
    badge: null,
    x: 88,
    y: 38,
    description:
      "Identify and resolve friction points in key journeys to improve conversion and retention.",
    emojis: ["🛒", "⚠️"],
  },
  {
    name: "/launch-calendar",
    badge: null,
    x: 83,
    y: 4,
    description:
      "Coordinate launch calendars, deliverables, and dependencies across global teams.",
    emojis: ["🎉", "📅"],
  },
  {
    name: "/market-expansion",
    badge: null,
    x: 73,
    y: 71,
    description:
      "Plan expansion strategies for new regions with localized positioning and rollout support.",
    emojis: ["🌍", "✈️"],
  },
  {
    name: "/signature-drops",
    badge: null,
    x: 7,
    y: 9,
    description:
      "Design signature brand drops and moments that create urgency and cultural relevance.",
    emojis: ["⭐", "🎨"],
  },
];

export default function BrandStrategyMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hoverCardRef = useRef<HTMLDivElement | null>(null);
  const routeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const currentHoverRef = useRef<HTMLDivElement | null>(null);

  const [currentRoute, setCurrentRoute] = useState<RouteItem | null>(null);
  const [isCardVisible, setIsCardVisible] = useState(false);

  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    mouseRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const animateRoutes = () => {
      routeRefs.current.forEach((route) => {
        if (!route) return;

        const rect = route.getBoundingClientRect();
        const routeCenterX = rect.left + rect.width / 2;
        const routeCenterY = rect.top + rect.height / 2;

        const dx = mouseRef.current.x - routeCenterX;
        const dy = mouseRef.current.y - routeCenterY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const maxDistance = 250;

        if (distance < maxDistance && distance > 80) {
          const force = (maxDistance - distance) / maxDistance;
          const pushX = -(dx / distance) * force * 100;
          const pushY = -(dy / distance) * force * 100;
          route.style.transform = `translate(${pushX}px, ${pushY}px)`;
        } else {
          route.style.transform = "translate(0, 0)";
        }

        if (route === currentHoverRef.current && hoverCardRef.current) {
          updateCardPosition(route);
        }
      });

      rafId = window.requestAnimationFrame(animateRoutes);
    };

    rafId = window.requestAnimationFrame(animateRoutes);

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const updateCardPosition = (element: HTMLElement) => {
    const hoverCard = hoverCardRef.current;
    if (!hoverCard) return;

    const rect = element.getBoundingClientRect();
    const cardWidth = 320;
    const cardHeight = 200;

    let cardX = rect.left;
    let cardY = rect.bottom + 20;

    // Adjust horizontal position if card goes off screen
    if (cardX + cardWidth > window.innerWidth) {
      cardX = Math.max(20, window.innerWidth - cardWidth - 20);
    }
    if (cardX < 20) {
      cardX = 20;
    }

    // Adjust vertical position if card goes off screen
    if (cardY + cardHeight > window.innerHeight) {
      cardY = rect.top - cardHeight - 20;
    }
    if (cardY < 20) {
      cardY = 20;
    }

    hoverCard.style.left = `${cardX}px`;
    hoverCard.style.top = `${cardY}px`;
  };

  const spawnEmojis = (x: number, y: number, emojis: string[]) => {
    if (!emojis || emojis.length === 0) return;

    emojis.forEach((emoji, index) => {
      window.setTimeout(() => {
        const emojiEl = document.createElement("div");
        emojiEl.className = styles.emojiFloat;
        emojiEl.textContent = emoji;

        const offsetX = (index - (emojis.length - 1) / 2) * 35;
        emojiEl.style.left = `${x + offsetX}px`;
        emojiEl.style.top = `${y}px`;

        document.body.appendChild(emojiEl);

        window.setTimeout(() => {
          emojiEl.remove();
        }, 1200);
      }, index * 120);
    });
  };

  const showCard = (element: HTMLDivElement, route: RouteItem) => {
    setCurrentRoute(route);
    setIsCardVisible(true);

    currentHoverRef.current = element;
    updateCardPosition(element);

    const rect = element.getBoundingClientRect();
    spawnEmojis(rect.left + rect.width / 2, rect.top - 10, route.emojis);
  };

  const hideCard = () => {
    setIsCardVisible(false);
    setCurrentRoute(null);
    currentHoverRef.current = null;
  };

  return (
    <div ref={containerRef} className={styles.container}>
      {routes.map((route, index) => (
        <div
          key={route.name}
          ref={(el) => {
            routeRefs.current[index] = el;
          }}
          className={styles.routeItem}
          style={{ left: `${route.x}%`, top: `${route.y}%` }}
          onMouseEnter={(event) => {
            if (event.currentTarget) {
              showCard(event.currentTarget, route);
            }
          }}
          onMouseLeave={hideCard}
        >
          <span className={styles.routeName}>{route.name}</span>
          {route.badge && (
            <span className={styles.routeBadge}>{route.badge}</span>
          )}
        </div>
      ))}

      <div
        ref={hoverCardRef}
        className={`${styles.hoverCard} ${
          isCardVisible ? styles.hoverCardVisible : ""
        }`}
      >
        {currentRoute && (
          <>
            <div className={styles.cardTitle}>{currentRoute.name}</div>
            <div className={styles.cardDescription}>
              {currentRoute.description}
            </div>
            <div className={styles.cardFooter}>
              <div className={styles.sidekickLogo}>S</div>
              <span>Try it with Strategy Studio</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// import { useEffect, useRef, useState } from "react";
// import styles from "./BrandStrategyMap.module.scss";

// type RouteItem = {
//   name: string;
//   badge: string | null;
//   x: number;
//   y: number;
//   description: string;
//   emojis: string[];
// };

// const routes: RouteItem[] = [
//   {
//     name: "/return-patterns",
//     badge: "↑1",
//     x: 130,
//     y: 410,
//     description:
//       "Analyze my returns and refunds to find patterns that are costing me money.",
//     emojis: ["🔥", "🍂", "❤️"],
//   },
//   {
//     name: "/brand-image",
//     badge: "↑1",
//     x: 1115,
//     y: 155,
//     description:
//       "Create a beautiful lifestyle image for Instagram featuring my top products.",
//     emojis: ["👼", "🎨"],
//   },
//   {
//     name: "/marketing-mix",
//     badge: null,
//     x: 435,
//     y: 210,
//     description:
//       "Help me optimize my ad spend by analyzing channel performance.",
//     emojis: ["🦗", "👼"],
//   },
//   {
//     name: "/email-campaign",
//     badge: "↑1",
//     x: 35,
//     y: 185,
//     description:
//       "Design and launch targeted email campaigns to boost engagement.",
//     emojis: ["✉️", "📧"],
//   },
//   {
//     name: "/retention-check",
//     badge: "↑1",
//     x: 203,
//     y: 117,
//     description: "Understand which customers are likely to churn and why.",
//     emojis: ["🔄", "💫"],
//   },
//   {
//     name: "/inventory-check",
//     badge: null,
//     x: 733,
//     y: 152,
//     description: "Get insights on stock levels and reorder recommendations.",
//     emojis: ["📦", "✅"],
//   },
//   {
//     name: "/discount-strategy",
//     badge: "↑1",
//     x: 300,
//     y: 360,
//     description: "Optimize your promotional calendar and discount codes.",
//     emojis: ["💰", "🎯"],
//   },
//   {
//     name: "/social-posts",
//     badge: "↑1",
//     x: 1150,
//     y: 368,
//     description: "Generate engaging social media content for your brand.",
//     emojis: ["📱", "✨", "💬"],
//   },
//   {
//     name: "/win-back",
//     badge: null,
//     x: 428,
//     y: 136,
//     description: "Re-engage customers who haven't purchased in a while.",
//     emojis: ["🎯", "💌"],
//   },
//   {
//     name: "/monthly-snapshot",
//     badge: "↑1",
//     x: 835,
//     y: 76,
//     description: "Get a comprehensive overview of your business performance.",
//     emojis: ["📊", "📈"],
//   },
//   {
//     name: "/product-deep-dive",
//     badge: "↑1",
//     x: 757,
//     y: 244,
//     description: "Analyze individual product performance and opportunities.",
//     emojis: ["🔍", "📦"],
//   },
//   {
//     name: "/build-collections",
//     badge: "↑1",
//     x: 685,
//     y: 320,
//     description: "Create curated product collections that drive sales.",
//     emojis: ["📚", "🎨"],
//   },
//   {
//     name: "/new-buyer",
//     badge: null,
//     x: 555,
//     y: 369,
//     description: "Optimize the experience for first-time customers.",
//     emojis: ["🆕", "⭐"],
//   },
//   {
//     name: "/gift-guide",
//     badge: "↑1",
//     x: 632,
//     y: 463,
//     description: "Create seasonal gift guides that inspire purchases.",
//     emojis: ["🎁", "🎄"],
//   },
//   {
//     name: "/bundle-finder",
//     badge: null,
//     x: 9,
//     y: 313,
//     description: "Discover which products work well together.",
//     emojis: ["📦", "🤝"],
//   },
//   {
//     name: "/seo-optimization",
//     badge: null,
//     x: 201,
//     y: 54,
//     description: "Improve your store's visibility in search results.",
//     emojis: ["🔍", "📈"],
//   },
//   {
//     name: "/checkout-drops",
//     badge: null,
//     x: 1136,
//     y: 231,
//     description: "Identify and fix issues causing cart abandonment.",
//     emojis: ["🛒", "⚠️"],
//   },
//   {
//     name: "/promo-setup",
//     badge: null,
//     x: 1075,
//     y: 22,
//     description: "Configure and schedule promotional campaigns.",
//     emojis: ["🎉", "📅"],
//   },
//   {
//     name: "/go-global",
//     badge: null,
//     x: 940,
//     y: 429,
//     description: "Expand your business to international markets.",
//     emojis: ["🌍", "✈️"],
//   },
//   {
//     name: "/editions",
//     badge: null,
//     x: 95,
//     y: 52,
//     description: "Manage limited edition and seasonal products.",
//     emojis: ["⭐", "🎨"],
//   },
// ];

// export default function BrandStrategyMap() {
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const hoverCardRef = useRef<HTMLDivElement | null>(null);
//   const routeRefs = useRef<Array<HTMLDivElement | null>>([]);
//   const currentHoverRef = useRef<HTMLDivElement | null>(null);

//   const [currentRoute, setCurrentRoute] = useState<RouteItem | null>(null);
//   const [isCardVisible, setIsCardVisible] = useState(false);

//   const mouseRef = useRef({ x: 0, y: 0 });
//   const cursorPosRef = useRef({ x: 0, y: 0 });

//   useEffect(() => {
//     if (typeof window === "undefined") return undefined;

//     mouseRef.current = {
//       x: window.innerWidth / 2,
//       y: window.innerHeight / 2,
//     };
//     cursorPosRef.current = { ...mouseRef.current };

//     const handleMouseMove = (event: MouseEvent) => {
//       mouseRef.current = { x: event.clientX, y: event.clientY };
//     };

//     document.addEventListener("mousemove", handleMouseMove);

//     return () => {
//       document.removeEventListener("mousemove", handleMouseMove);
//     };
//   }, []);

//   useEffect(() => {
//     let rafId = 0;

//     const animateRoutes = () => {
//       routeRefs.current.forEach((route) => {
//         if (!route) return;

//         const rect = route.getBoundingClientRect();
//         const routeCenterX = rect.left + rect.width / 2;
//         const routeCenterY = rect.top + rect.height / 2;

//         const dx = mouseRef.current.x - routeCenterX;
//         const dy = mouseRef.current.y - routeCenterY;
//         const distance = Math.sqrt(dx * dx + dy * dy);

//         const maxDistance = 250;

//         if (distance < maxDistance && distance > 80) {
//           const force = (maxDistance - distance) / maxDistance;
//           const pushX = -(dx / distance) * force * 100;
//           const pushY = -(dy / distance) * force * 100;
//           route.style.transform = `translate(${pushX}px, ${pushY}px)`;
//         } else {
//           route.style.transform = "translate(0, 0)";
//         }

//         if (route === currentHoverRef.current && hoverCardRef.current) {
//           updateCardPosition(route);
//         }
//       });

//       rafId = window.requestAnimationFrame(animateRoutes);
//     };

//     rafId = window.requestAnimationFrame(animateRoutes);

//     return () => window.cancelAnimationFrame(rafId);
//   }, []);

//   const updateCardPosition = (element: HTMLElement) => {
//     const hoverCard = hoverCardRef.current;
//     if (!hoverCard) return;

//     const rect = element.getBoundingClientRect();
//     let cardX = rect.left;
//     let cardY = rect.bottom + 20;

//     if (cardX + 380 > window.innerWidth) {
//       cardX = window.innerWidth - 400;
//     }

//     if (cardY + 200 > window.innerHeight) {
//       cardY = rect.top - 220;
//     }

//     hoverCard.style.left = `${cardX}px`;
//     hoverCard.style.top = `${cardY}px`;
//   };

//   const spawnEmojis = (x: number, y: number, emojis: string[]) => {
//     if (!emojis || emojis.length === 0) return;

//     emojis.forEach((emoji, index) => {
//       window.setTimeout(() => {
//         const emojiEl = document.createElement("div");
//         emojiEl.className = styles.emojiFloat;
//         emojiEl.textContent = emoji;

//         const offsetX = (index - (emojis.length - 1) / 2) * 35;
//         emojiEl.style.left = `${x + offsetX}px`;
//         emojiEl.style.top = `${y}px`;

//         document.body.appendChild(emojiEl);

//         window.setTimeout(() => {
//           emojiEl.remove();
//         }, 1200);
//       }, index * 120);
//     });
//   };

//   const showCard = (element: HTMLDivElement, route: RouteItem) => {
//     // setIsCursorHover(true);
//     setCurrentRoute(route);
//     setIsCardVisible(true);

//     currentHoverRef.current = element;
//     updateCardPosition(element);

//     const rect = element.getBoundingClientRect();
//     spawnEmojis(rect.left + rect.width / 2, rect.top - 10, route.emojis);
//   };

//   const hideCard = () => {
//     // setIsCursorHover(false);
//     setIsCardVisible(false);
//     setCurrentRoute(null);
//     currentHoverRef.current = null;
//   };

//   return (
//     <div ref={containerRef} className={styles.container}>
//       {routes.map((route, index) => (
//         <div
//           key={route.name}
//           ref={(el) => {
//             routeRefs.current[index] = el;
//           }}
//           className={styles.routeItem}
//           style={{ left: route.x, top: route.y }}
//           data-orig-x={route.x}
//           data-orig-y={route.y}
//           onMouseEnter={(event) => {
//             if (event.currentTarget) {
//               showCard(event.currentTarget, route);
//             }
//           }}
//           onMouseLeave={hideCard}
//         >
//           <span className={styles.routeName}>{route.name}</span>
//           {route.badge && (
//             <span className={styles.routeBadge}>{route.badge}</span>
//           )}
//         </div>
//       ))}

//       <div
//         ref={hoverCardRef}
//         className={`${styles.hoverCard} ${
//           isCardVisible ? styles.hoverCardVisible : ""
//         }`}
//       >
//         {currentRoute && (
//           <>
//             <div className={styles.cardTitle}>{currentRoute.name}</div>
//             <div className={styles.cardDescription}>
//               {currentRoute.description}
//             </div>
//             <div className={styles.cardFooter}>
//               <div className={styles.sidekickLogo}>S</div>
//               <span>Try it with Sidekick</span>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }
