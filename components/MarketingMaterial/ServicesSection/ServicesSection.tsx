import React from "react";
import styles from "./ServicesSection.module.scss";
import { Link } from "@remix-run/react";

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
  deliverables: string[];
  link?: string;
}

const services: Service[] = [
  {
    icon: "/marketingmaterial/icon/brochure.svg",
    title: "Brochure Design",
    link: "/service/graphics-design/print-design/brochure-design",
    description:
      "Professional brochures that effectively communicate your brand message and services",
    features: [
      "Tri-fold & Bi-fold Options",
      "Custom Layout Design",
      "Brand Integration",
      "Print-Ready Files",
    ],
    deliverables: [
      "PDF Print Files",
      "Digital Versions",
      "Source Files",
      "Brand Guidelines",
    ],
  },
  {
    icon: "/marketingmaterial/icon/catalog.svg",
    title: "Product Catalogs",
    link: "/service/graphics-design/print-design/catalog-design",
    description:
      "Comprehensive catalogs that showcase your products with detailed specifications",
    features: [
      "Multi-page Layouts",
      "Product Photography",
      "Detailed Specifications",
      "Pricing Tables",
    ],
    deliverables: [
      "Print Catalog",
      "Digital Flipbook",
      "Individual Product Sheets",
      "Price Lists",
    ],
  },
  {
    icon: "/marketingmaterial/icon/presentation.svg",
    title: "Business Presentations",
    link: "/service/graphics-design/presentation/presentation-design",
    description:
      "Compelling presentation decks for sales, investors, and corporate communications",
    features: [
      "Custom Templates",
      "Data Visualization",
      "Animation Effects",
      "Brand Consistency",
    ],
    deliverables: [
      "PowerPoint Files",
      "Keynote Files",
      "PDF Versions",
      "Template Library",
    ],
  },
  {
    icon: "/marketingmaterial/icon/flyer.svg",
    title: "Marketing Flyers",
    link: "/service/graphics-design/print-design/flyer-design",
    description:
      "Eye-catching flyers for events, promotions, and marketing campaigns",
    features: [
      "Event Promotion",
      "Sale Announcements",
      "Service Promotion",
      "Social Media Versions",
    ],
    deliverables: [
      "Print Flyers",
      "Digital Versions",
      "Social Media Formats",
      "Email Headers",
    ],
  },
  {
    icon: "/marketingmaterial/icon/infographic.svg",
    title: "Infographics",
    link: "/service/graphics-design/visual-design/infographic-design",
    description:
      "Visual storytelling through data-driven infographics and charts",
    features: [
      "Data Visualization",
      "Custom Illustrations",
      "Interactive Elements",
      "Multiple Formats",
    ],
    deliverables: [
      "Static Infographics",
      "Animated Versions",
      "Social Media Cuts",
      "Print Versions",
    ],
  },
  {
    icon: "/marketingmaterial/icon/banner.svg",
    title: "Digital Banners",
    link: "/service/graphics-design/marketing-design/social-posts-banners-design",
    description:
      "Engaging digital banners for websites, social media, and online advertising",
    features: [
      "Multiple Sizes",
      "Animated Options",
      "Brand Compliance",
      "Platform Optimization",
    ],
    deliverables: [
      "Web Banners",
      "Social Media Banners",
      "Ad Campaign Assets",
      "Email Banners",
    ],
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>Our Services</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Complete{" "}
            <span className={styles.highlight}>Marketing Material</span>{" "}
            Solutions
          </h2>
          <p className={styles.sectionDescription}>
            From concept to completion, we create impactful marketing materials
            that communicate your message effectively and drive results.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <Link
              to={service.link || "#"}
              key={index}
              className={styles.serviceCard}
            >
              <div>
                <div className={styles.serviceIcon}>
                  <img src={service.icon} alt={service.title} />
                </div>
                <div className={styles.serviceContent}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>
                    {service.description}
                  </p>

                  <div className={styles.featuresSection}>
                    <h4>Features:</h4>
                    <ul className={styles.featureList}>
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className={styles.featureItem}>
                          <span className={styles.checkIcon}>✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.deliverablesSection}>
                    <h4>Deliverables:</h4>
                    <div className={styles.deliverables}>
                      {service.deliverables.map(
                        (deliverable, deliverableIndex) => (
                          <span
                            key={deliverableIndex}
                            className={styles.deliverable}
                          >
                            {deliverable}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
                {/* <div className={styles.serviceHover}>
                <span>View Samples</span>
              </div> */}
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.ctaContainer}>
          <div className={styles.ctaCard}>
            <h3>Need Custom Marketing Materials?</h3>
            <p>
              We create bespoke marketing materials tailored to your specific
              industry, audience, and campaign objectives.
            </p>
            <Link to="/service/graphics-design/marketing-design">
              <button className={styles.ctaButton}>
                View Marketing Design Services
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
