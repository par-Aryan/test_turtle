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
    traffic: string;
    speed: string;
    leads: string;
  };
  challenge: string;
  solution: string;
  url?: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Corporate Website Redesign",
    category: "Custom Development",
    image: "/wordpress/casestudy.webp",
    description:
      "Complete WordPress redesign for Fortune 500 company with custom post types and advanced integrations.",
    tags: ["Custom Theme", "Gutenberg Blocks", "API Integration"],
    metrics: {
      traffic: "+340%",
      speed: "1.6s",
      leads: "+220%",
    },
    challenge:
      "Large corporation needed a scalable WordPress solution with custom functionality and enterprise-level security.",
    solution:
      "Custom WordPress theme with headless architecture, custom Gutenberg blocks, and advanced caching solutions.",
    url: "/work/ai-technology-ux-ui-design-website-development-pines-edge-a-serene-and-immersive-retreat-experience-blending-nature-with-luxury",
  },
  {
    id: 2,
    title: "Educational Platform Migration",
    category: "WooCommerce",
    image: "/wordpress/casestudy1.webp",
    description:
      "WordPress LMS platform with WooCommerce integration for online course sales and student management.",
    tags: ["LMS Integration", "WooCommerce", "Student Portal"],
    metrics: {
      traffic: "+180%",
      speed: "2.0s",
      leads: "+150%",
    },
    challenge:
      "Educational institution needed to migrate from proprietary LMS to WordPress with e-commerce capabilities.",
    solution:
      "Custom WordPress LMS with WooCommerce integration, student dashboards, and automated certificate generation.",
    url: "/work/ai-technology-marketing-branding-ux-ui-design-website-development-the-unda-dog-authentic-digital-marketing-for-real-engagement",
  },
  {
    id: 3,
    title: "Healthcare Practice Website",
    category: "HIPAA Compliance",
    image: "/wordpress/casestudy2.webp",
    description:
      "HIPAA-compliant WordPress website for medical practice with patient portal and appointment booking.",
    tags: ["HIPAA Compliance", "Patient Portal", "Appointment System"],
    metrics: {
      traffic: "+120%",
      speed: "1.8s",
      leads: "+300%",
    },
    challenge:
      "Medical practice required HIPAA-compliant WordPress solution with secure patient communication features.",
    solution:
      "Secure WordPress installation with encrypted patient portal, secure forms, and HIPAA-compliant hosting.",
    url: "/work/ux-ui-design-website-development-gap-life-redefining-growth-and-purpose-beyond-the-conventional",
  },
  {
    id: 4,
    title: "Real Estate Platform",
    category: "Custom Functionality",
    image: "/wordpress/casestudy3.webp",
    description:
      "Advanced real estate WordPress platform with property listings, IDX integration, and lead management.",
    tags: ["IDX Integration", "Property Search", "Lead Management"],
    metrics: {
      traffic: "+265%",
      speed: "1.9s",
      leads: "+380%",
    },
    challenge:
      "Real estate agency needed comprehensive property management system with MLS integration and lead tracking.",
    solution:
      "Custom WordPress platform with IDX integration, advanced property search, and automated lead nurturing system.",
    url: "/work/ai-technology-education-training-ux-ui-design-website-development-narke-hydraulik-a-website-redesign-for-enhanced-service-accessibility",
  },
  {
    id: 5,
    title: "Nonprofit Organization Site",
    category: "Donation Platform",
    image: "/wordpress/casestudy4.webp",
    description:
      "WordPress website for nonprofit with donation system, volunteer management, and event registration.",
    tags: ["Donation System", "Volunteer Portal", "Event Management"],
    metrics: {
      traffic: "+200%",
      speed: "1.7s",
      leads: "+450%",
    },
    challenge:
      "Nonprofit organization needed integrated platform for donations, volunteer coordination, and event management.",
    solution:
      "WordPress multisite with custom donation platform, volunteer dashboard, and automated event registration system.",
    url: "/work/ai-technology-e-commerce-ux-ui-design-website-development-halo-notebook-a-smart-personalized-writing-experience",
  },
  {
    id: 6,
    title: "Restaurant Chain Website",
    category: "Multisite Network",
    image: "/wordpress/casestudy5.webp",
    description:
      "WordPress multisite network for restaurant chain with location-specific menus and online ordering.",
    tags: ["Multisite Network", "Online Ordering", "Location Management"],
    metrics: {
      traffic: "+310%",
      speed: "1.5s",
      leads: "+280%",
    },
    challenge:
      "Restaurant chain needed centralized management system with location-specific content and online ordering capabilities.",
    solution:
      "WordPress multisite network with centralized admin, location-specific menus, and integrated online ordering system.",
    url: "/work/ai-technology-health-wellness-ux-ui-design-website-development-yu-nutrition-your-guide-to-a-healthier-balanced-lifestyle",
  },
];

const PortfolioSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section className={styles.portfolioSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>🚀 Success Stories</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Expert <span className={styles.highlight}>WordPress Solutions</span>
          </h2>
          <p className={styles.sectionDescription}>
            Discover how we've transformed businesses with custom WordPress
            development, from simple websites to complex enterprise platforms.
          </p>
        </div>

        <div className={styles.portfolioGrid}>
          {portfolioItems.map((item) => (
            <div key={item.id} className={styles.portfolioCard}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <div className={styles.imageContainer}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={styles.portfolioImage}
                  />
                  <div className={styles.overlay}>
                    <button className={styles.viewButton}>
                      📊 View Case Study
                    </button>
                  </div>
                </div>
              </a>

              <div className={styles.cardContent}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDescription}>{item.description}</p>

                {/* <div className={styles.metricsContainer}>
                  <div className={styles.metric}>
                    <span className={styles.metricValue}>
                      {item.metrics.traffic}
                    </span>
                    <span className={styles.metricLabel}>Traffic Growth</span>
                  </div>
                  <div className={styles.metric}>
                    <span className={styles.metricValue}>
                      {item.metrics.speed}
                    </span>
                    <span className={styles.metricLabel}>Load Time</span>
                  </div>
                  <div className={styles.metric}>
                    <span className={styles.metricValue}>
                      {item.metrics.leads}
                    </span>
                    <span className={styles.metricLabel}>Lead Increase</span>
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
            <h3>Ready to Transform Your WordPress Site?</h3>
            <p>
              Join hundreds of businesses who've achieved remarkable growth with
              our expert WordPress development services.
            </p>
            <div className={styles.ctaButtons}>
              <Link to="/contact">
                <button className={styles.ctaButton}>
                  🚀 Start Your Project
                </button>
              </Link>
              {/* <button className={styles.secondaryButton}>
                📞 Free Strategy Call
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
                  {selectedItem.metrics.traffic}
                </span>
                <span className={styles.modalMetricLabel}>Traffic Growth</span>
              </div>
              <div className={styles.modalMetric}>
                <span className={styles.modalMetricValue}>
                  {selectedItem.metrics.speed}
                </span>
                <span className={styles.modalMetricLabel}>Load Time</span>
              </div>
              <div className={styles.modalMetric}>
                <span className={styles.modalMetricValue}>
                  {selectedItem.metrics.leads}
                </span>
                <span className={styles.modalMetricLabel}>Lead Increase</span>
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
