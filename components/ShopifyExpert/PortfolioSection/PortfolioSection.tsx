import React, { useState } from "react";
import { Link } from "@remix-run/react";
import styles from "./PortfolioSection.module.scss";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  metrics: {
    revenue: string;
    conversion: string;
    speed: string;
  };
  challenge: string;
  solution: string;
  link?: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Fashion E-commerce Store",
    category: "Store Development",
    image: "/shopify/ecom.webp",
    description:
      "Custom Shopify store for premium fashion brand with advanced filtering and AR try-on features.",
    tags: ["Custom Theme", "AR Integration", "Mobile First"],
    metrics: {
      revenue: "+285%",
      conversion: "4.2%",
      speed: "1.9s",
    },
    challenge:
      "Fashion brand needed a premium online presence with advanced product visualization and mobile-first design.",
    solution:
      "Custom Shopify theme with AR try-on, advanced filtering, and optimized mobile experience.",
    link: "/work/e-commerce-ux-ui-design-website-development-the-journey-boutique-llc-discover-timeless-elegance",
  },
  {
    id: 2,
    title: "Beauty Brand Migration",
    category: "Migration",
    image: "/shopify/beauty.webp",
    description:
      "Seamless migration from WooCommerce to Shopify Plus for growing beauty brand.",
    tags: ["Shopify Plus", "Data Migration", "SEO Preservation"],
    metrics: {
      revenue: "+150%",
      conversion: "3.8%",
      speed: "2.1s",
    },
    challenge:
      "Beauty brand outgrew WooCommerce and needed enterprise-level features without losing SEO rankings.",
    solution:
      "Shopify Plus migration with custom apps, preserved SEO, and enhanced checkout flow.",
    link: "/work/ai-technology-automotive-ux-ui-design-website-development-lavender-haze-nail-boutique-website-design",
  },
  {
    id: 3,
    title: "Electronics Marketplace",
    category: "Custom Development",
    image: "/shopify/electronic.webp",
    description:
      "Multi-vendor electronics marketplace with advanced inventory management and B2B features.",
    tags: ["Multi-vendor", "B2B Portal", "Inventory Sync"],
    metrics: {
      revenue: "+320%",
      conversion: "5.1%",
      speed: "1.7s",
    },
    challenge:
      "Electronics retailer needed multi-vendor capabilities with complex B2B pricing and inventory management.",
    solution:
      "Custom Shopify app development with multi-vendor marketplace and automated inventory sync.",
    link: "/work/ux-ui-design-website-development-mobile-as-a-service-a-redesign-journey",
  },
  {
    id: 4,
    title: "Subscription Box Service",
    category: "App Integration",
    image: "/shopify/subscription.jpg",
    description:
      "Subscription-based pet supplies store with custom recurring billing and personalization.",
    tags: ["Subscription Model", "Personalization", "Recurring Billing"],
    metrics: {
      revenue: "+210%",
      conversion: "6.3%",
      speed: "1.8s",
    },
    challenge:
      "Pet supplies company wanted to launch subscription service with personalized product recommendations.",
    solution:
      "Integration with subscription apps, custom personalization engine, and automated billing system.",
    link: "https://uppercasemagazine.com/",
  },
  {
    id: 5,
    title: "Home Decor Optimization",
    category: "Performance",
    image: "/shopify/homedecor.webp",
    description:
      "Performance optimization and conversion rate improvement for home decor retailer.",
    tags: ["Performance", "CRO", "A/B Testing"],
    metrics: {
      revenue: "+180%",
      conversion: "4.7%",
      speed: "1.5s",
    },
    challenge:
      "Home decor store had high traffic but low conversions due to slow loading and poor UX.",
    solution:
      "Comprehensive performance optimization, checkout redesign, and A/B tested improvements.",
    link: "/work/e-commerce-ux-ui-design-website-development-building-my-leckerly-paradiesly-a-custom-e-commerce-experience",
  },
  {
    id: 6,
    title: "International Expansion",
    category: "Localization",
    image: "/shopify/international.webp",
    description:
      "Multi-market expansion for jewelry brand across 8 countries with localized experiences.",
    tags: ["Multi-market", "Currency", "Localization"],
    metrics: {
      revenue: "+400%",
      conversion: "3.9%",
      speed: "2.0s",
    },
    challenge:
      "Jewelry brand needed to expand internationally with localized pricing, shipping, and payment methods.",
    solution:
      "Shopify Markets implementation with currency conversion, localized checkout, and regional apps.",
    link: "/work/e-commerce-ux-ui-design-website-development-the-sugar-papi-a-delightful-online-sweet-shop",
  },
];

const PortfolioSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section className={styles.portfolioSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>🏆 Success Stories</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Proven <span className={styles.highlight}>Shopify Results</span>
          </h2>
          <p className={styles.sectionDescription}>
            See how we've helped businesses grow their revenue and improve
            conversions with our expert Shopify development and optimization
            services.
          </p>
        </div>

        <div className={styles.portfolioGrid}>
          {portfolioItems.map((item) => (
            <div key={item.id} className={styles.portfolioCard}>
              <div className={styles.imageContainer}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.portfolioImage}
                />
                <div className={styles.overlay}>
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <button
                      className={styles.viewButton}
                      // onClick={() => setSelectedItem(item)}
                    >
                      📊 View Case Study
                    </button>
                  </a>
                </div>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDescription}>{item.description}</p>

                {/* <div className={styles.metricsContainer}>
                  <div className={styles.metric}>
                    <span className={styles.metricValue}>
                      {item.metrics.revenue}
                    </span>
                    <span className={styles.metricLabel}>Revenue Growth</span>
                  </div>
                  <div className={styles.metric}>
                    <span className={styles.metricValue}>
                      {item.metrics.conversion}
                    </span>
                    <span className={styles.metricLabel}>Conversion Rate</span>
                  </div>
                  <div className={styles.metric}>
                    <span className={styles.metricValue}>
                      {item.metrics.speed}
                    </span>
                    <span className={styles.metricLabel}>Load Time</span>
                  </div>
                </div> */}

                <div className={styles.tags}>
                  {item.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewWorkSection}>
          <Link to="/work" className={styles.viewWorkButton}>
            👁️ View All Work
          </Link>
        </div>

        <div className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h3>Ready to Grow Your Shopify Store?</h3>
            <p>
              Join our growing list of successful Shopify merchants who've
              transformed their online business with our expertise.
            </p>
            <div className={styles.ctaButtons}>
              <Link to="/contact">
                <button className={styles.ctaButton}>
                  🚀 Start Your Project
                </button>
              </Link>
              {/* <button className={styles.secondaryButton}>
                📞 Free Consultation
              </button> */}
            </div>
          </div>
        </div>
      </div>

      {selectedItem && (
        <div className={styles.modal} onClick={() => setSelectedItem(null)}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={() => setSelectedItem(null)}
            >
              ×
            </button>

            <div className={styles.modalHeader}>
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className={styles.modalImage}
              />
              <div className={styles.modalInfo}>
                <div className={styles.modalCategory}>
                  {selectedItem.category}
                </div>
                <h3 className={styles.modalTitle}>{selectedItem.title}</h3>
                <p className={styles.modalDescription}>
                  {selectedItem.description}
                </p>
              </div>
            </div>

            <div className={styles.modalMetrics}>
              <div className={styles.modalMetric}>
                <span className={styles.modalMetricValue}>
                  {selectedItem.metrics.revenue}
                </span>
                <span className={styles.modalMetricLabel}>Revenue Growth</span>
              </div>
              <div className={styles.modalMetric}>
                <span className={styles.modalMetricValue}>
                  {selectedItem.metrics.conversion}
                </span>
                <span className={styles.modalMetricLabel}>Conversion Rate</span>
              </div>
              <div className={styles.modalMetric}>
                <span className={styles.modalMetricValue}>
                  {selectedItem.metrics.speed}
                </span>
                <span className={styles.modalMetricLabel}>Load Time</span>
              </div>
            </div>

            <div className={styles.modalDetails}>
              <div className={styles.challengeSection}>
                <h4>🎯 The Challenge</h4>
                <p>{selectedItem.challenge}</p>
              </div>

              <div className={styles.solutionSection}>
                <h4>⚡ Our Solution</h4>
                <p>{selectedItem.solution}</p>
              </div>

              <div className={styles.modalTags}>
                <h4>Technologies & Services</h4>
                <div className={styles.tagsContainer}>
                  {selectedItem.tags.map((tag, index) => (
                    <span key={index} className={styles.modalTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
