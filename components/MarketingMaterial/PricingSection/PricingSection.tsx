import React, { useState } from "react";
import styles from "./PricingSection.module.scss";

interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  features: string[];
  badge?: string;
  popular?: boolean;
  deliverables: string[];
}

const PricingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState("brochure");

  const pricingData: Record<string, PricingTier[]> = {
    brochure: [
      {
        id: "bi-fold",
        name: "Bi-Fold Brochure",
        description: "Perfect for product launches and service introductions",
        price: "$149",
        originalPrice: "$199",
        features: [
          "2-Panel Professional Design",
          "High-Resolution Graphics",
          "Print-Ready Files (PDF)",
          "3 Revision Rounds",
          "24-Hour Delivery",
          "Source Files Included",
        ],
        deliverables: ["Print PDF", "Web JPG", "Editable Source"],
      },
      {
        id: "tri-fold",
        name: "Tri-Fold Brochure",
        description: "Comprehensive information display with maximum impact",
        price: "$199",
        originalPrice: "$249",
        badge: "Most Popular",
        popular: true,
        features: [
          "6-Panel Premium Design",
          "Custom Illustrations",
          "Print & Digital Versions",
          "5 Revision Rounds",
          "12-Hour Rush Delivery",
          "Brand Guidelines Compliance",
          "Multiple Format Export",
        ],
        deliverables: [
          "Print PDF",
          "Web JPG",
          "Social Media Versions",
          "Source Files",
        ],
      },
      {
        id: "z-fold",
        name: "Z-Fold Brochure",
        description:
          "Creative fold design for storytelling and brand narrative",
        price: "$179",
        originalPrice: "$229",
        features: [
          "6-Panel Creative Layout",
          "Sequential Story Design",
          "Premium Print Quality",
          "4 Revision Rounds",
          "18-Hour Delivery",
          "Multiple Size Options",
        ],
        deliverables: ["Print PDF", "Web Version", "Source Files"],
      },
    ],
    catalog: [
      {
        id: "mini-catalog",
        name: "Mini Catalog",
        description: "Compact product showcase for quick reference",
        price: "$299",
        originalPrice: "$399",
        features: [
          "8-12 Pages Design",
          "Product Grid Layout",
          "Professional Photography Integration",
          "3 Revision Rounds",
          "48-Hour Delivery",
          "Print-Ready Files",
        ],
        deliverables: ["Print PDF", "Digital Flipbook", "Individual Page JPGs"],
      },
      {
        id: "standard-catalog",
        name: "Standard Catalog",
        description: "Comprehensive product catalog with detailed information",
        price: "$599",
        originalPrice: "$799",
        badge: "Best Value",
        popular: true,
        features: [
          "16-24 Pages Design",
          "Advanced Product Layouts",
          "Custom Infographics",
          "5 Revision Rounds",
          "72-Hour Delivery",
          "Interactive PDF Features",
          "E-commerce Integration Ready",
        ],
        deliverables: [
          "Print PDF",
          "Interactive PDF",
          "Web Catalog",
          "Source Files",
        ],
      },
      {
        id: "premium-catalog",
        name: "Premium Catalog",
        description: "Luxury catalog design with premium finishing options",
        price: "$999",
        originalPrice: "$1299",
        features: [
          "32+ Pages Design",
          "Premium Photography",
          "Custom Illustrations",
          "Unlimited Revisions",
          "5-Day Delivery",
          "Multiple Format Outputs",
          "Brand Style Guide",
        ],
        deliverables: [
          "Print PDF",
          "Interactive PDF",
          "Web Catalog",
          "Mobile App Ready",
          "Source Files",
        ],
      },
    ],
    presentation: [
      {
        id: "pitch-deck",
        name: "Pitch Deck",
        description: "Investor-ready presentation with compelling visuals",
        price: "$399",
        originalPrice: "$499",
        features: [
          "15-20 Slide Design",
          "Custom Charts & Graphs",
          "Animation Effects",
          "3 Revision Rounds",
          "48-Hour Delivery",
          "PowerPoint & Keynote",
        ],
        deliverables: ["PowerPoint", "PDF", "Keynote", "Web Version"],
      },
      {
        id: "corporate-presentation",
        name: "Corporate Presentation",
        description:
          "Professional business presentation for meetings and conferences",
        price: "$299",
        originalPrice: "$399",
        badge: "Popular",
        popular: true,
        features: [
          "25-30 Slide Design",
          "Brand Consistency",
          "Interactive Elements",
          "4 Revision Rounds",
          "36-Hour Delivery",
          "Master Template Included",
        ],
        deliverables: ["PowerPoint", "PDF", "Template Files", "Speaker Notes"],
      },
      {
        id: "sales-presentation",
        name: "Sales Presentation",
        description: "Conversion-focused presentation for sales teams",
        price: "$449",
        originalPrice: "$599",
        features: [
          "20-25 Slide Design",
          "Sales-Focused Content",
          "Call-to-Action Integration",
          "5 Revision Rounds",
          "24-Hour Delivery",
          "A/B Testing Versions",
        ],
        deliverables: [
          "PowerPoint",
          "PDF",
          "Sales Script",
          "Follow-up Templates",
        ],
      },
    ],
    flyer: [
      {
        id: "single-sided",
        name: "Single-Sided Flyer",
        description: "Eye-catching single-page promotional material",
        price: "$79",
        originalPrice: "$99",
        features: [
          "Single-Page Design",
          "High-Impact Graphics",
          "Print-Ready Files",
          "2 Revision Rounds",
          "12-Hour Delivery",
          "Multiple Sizes",
        ],
        deliverables: ["Print PDF", "Web JPG", "Social Media Versions"],
      },
      {
        id: "double-sided",
        name: "Double-Sided Flyer",
        description: "Maximum information capacity with front and back design",
        price: "$129",
        originalPrice: "$159",
        badge: "Recommended",
        popular: true,
        features: [
          "Front & Back Design",
          "Cohesive Layout",
          "QR Code Integration",
          "3 Revision Rounds",
          "18-Hour Delivery",
          "Bulk Print Optimization",
        ],
        deliverables: [
          "Print PDF",
          "Web Version",
          "QR Code Variants",
          "Source Files",
        ],
      },
      {
        id: "premium-flyer",
        name: "Premium Flyer",
        description: "Luxury flyer design with special finishing effects",
        price: "$199",
        originalPrice: "$249",
        features: [
          "Premium Design Treatment",
          "Special Effects & Finishes",
          "Custom Photography",
          "4 Revision Rounds",
          "24-Hour Delivery",
          "Print Specification Guide",
        ],
        deliverables: [
          "Print PDF",
          "Digital Version",
          "Print Specs",
          "Source Files",
        ],
      },
    ],
  };

  const tabData = [
    { id: "brochure", label: "Brochures", icon: "📋" },
    { id: "catalog", label: "Catalogs", icon: "📚" },
    { id: "presentation", label: "Presentations", icon: "📊" },
    { id: "flyer", label: "Flyers", icon: "📄" },
  ];

  return (
    <section className={styles.pricingSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>Transparent Pricing</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Choose Your <span className={styles.highlight}>Design Package</span>
          </h2>
          <p className={styles.sectionDescription}>
            Professional marketing materials at affordable prices. All packages
            include unlimited revisions until you're 100% satisfied with the
            final design.
          </p>
        </div>

        <div className={styles.pricingTabs}>
          {tabData.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tabButton} ${
                activeTab === tab.id ? styles.active : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className={styles.tabIcon}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.pricingGrid}>
          {pricingData[activeTab]?.map((tier) => (
            <div
              key={tier.id}
              className={`${styles.pricingCard} ${
                tier.popular ? styles.popular : ""
              }`}
            >
              {tier.badge && (
                <div className={styles.cardBadge}>{tier.badge}</div>
              )}

              <div className={styles.cardHeader}>
                <h3 className={styles.tierName}>{tier.name}</h3>
                <p className={styles.tierDescription}>{tier.description}</p>

                <div className={styles.priceSection}>
                  <div className={styles.priceContainer}>
                    <span className={styles.currentPrice}>{tier.price}</span>
                    {tier.originalPrice && (
                      <span className={styles.originalPrice}>
                        {tier.originalPrice}
                      </span>
                    )}
                  </div>
                  <span className={styles.priceNote}>One-time payment</span>
                </div>
              </div>

              <div className={styles.featuresSection}>
                <h4 className={styles.featuresTitle}>What's Included:</h4>
                <ul className={styles.featuresList}>
                  {tier.features.map((feature, index) => (
                    <li key={index} className={styles.featureItem}>
                      <span className={styles.checkIcon}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.deliverablesSection}>
                <h4 className={styles.deliverablesTitle}>You'll Receive:</h4>
                <div className={styles.deliverablesList}>
                  {tier.deliverables.map((deliverable, index) => (
                    <span key={index} className={styles.deliverableTag}>
                      {deliverable}
                    </span>
                  ))}
                </div>
              </div>

              <button className={styles.selectButton}>
                <span>Get Started</span>
                <span className={styles.buttonIcon}>→</span>
              </button>
            </div>
          ))}
        </div>

        <div className={styles.guaranteeSection}>
          <div className={styles.guaranteeCard}>
            <div className={styles.guaranteeIcon}>🛡️</div>
            <div className={styles.guaranteeContent}>
              <h3 className={styles.guaranteeTitle}>
                100% Satisfaction Guarantee
              </h3>
              <p className={styles.guaranteeText}>
                Not happy with your design? We'll work with you until it's
                perfect, or provide a full refund within 7 days of project
                completion.
              </p>
            </div>
            <div className={styles.guaranteeStats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>98%</span>
                <span className={styles.statLabel}>Client Satisfaction</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>24hr</span>
                <span className={styles.statLabel}>Average Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
