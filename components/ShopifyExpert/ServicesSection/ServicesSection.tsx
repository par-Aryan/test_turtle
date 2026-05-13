import React from "react";
import { Link } from "@remix-run/react";
import styles from "./ServicesSection.module.scss";

const ServicesSection: React.FC = () => {
  const services = [
    {
      id: 1,
      title: "Shopify Store Design",
      subtitle: "Stores designed to engage & convert customers",
      description:
        "Our dedicated UX creative web designers craft unique ideas that push the boundaries of the web and allow your store to stand out from the competition. We produce wireframes before diving into the design to ensure maximum onsite engagement.",
      image: "/shopify/ecommerce.webp",
      link: "/service/uiux/website-design/shopify-website-design",
      features: [
        "Custom UI/UX Design",
        "Mobile-First Approach",
        "Conversion Optimization",
        "Brand Integration",
      ],
    },
    {
      id: 2,
      title: "Shopify Development",
      subtitle:
        "Developing the best, fastest, and most feature-rich user experience",
      description:
        "As experienced Shopify development experts, we place equal commitment on the power of Shopify development and outstanding visual designs. Our developers use best-practice code techniques incorporating SEO, responsiveness, and speed optimization.",
      image: "/shopify/development.webp",
      link: "/service/web-development/website-development/shopify-website-development",
      features: [
        "Custom Theme Development",
        "App Integration",
        "Performance Optimization",
        "SEO-Friendly Code",
      ],
    },
    {
      id: 3,
      title: "Shopify Plus Solutions",
      subtitle: "Enterprise-level Shopify solutions for growing businesses",
      description:
        "Upgrade or migrate to Shopify Plus with our expert team. We help fast-growing businesses leverage Shopify Plus features for scalability, automation, and advanced customization capabilities.",
      image: "/shopify/solution.webp",
      link: "/service/web-development/website-development/shopify-store-setup",
      features: [
        "Enterprise Scalability",
        "Advanced Automation",
        "Custom Checkout",
        "Multi-store Management",
      ],
    },
    {
      id: 4,
      title: "Shopify Migration",
      subtitle: "Seamless migration to Shopify platform",
      description:
        "Migrate your existing store to Shopify or Shopify Plus with zero downtime. We ensure all your data, SEO rankings, and customer information are safely transferred while improving your store's performance.",
      image: "/shopify/migration.webp",
      link: "/service/web-development/website-development",
      features: [
        "Zero Downtime Migration",
        "Data Preservation",
        "SEO Maintenance",
        "Performance Improvement",
      ],
    },
    {
      id: 5,
      title: "Ongoing Support & Maintenance",
      subtitle: "Monthly support to grow your store continuously",
      description:
        "Our monthly support retainer services provide an expert ecommerce team to help you grow while providing support, maintenance & consultation month after month to meet your business needs.",
      image: "/shopify/laptop.webp",
      link: "/service/web-development/website-development/ecommerce-website-development",
      features: [
        "24/7 Technical Support",
        "Regular Updates",
        "Performance Monitoring",
        "Growth Consultation",
      ],
    },
    {
      id: 6,
      title: "Shopify SEO & Marketing",
      subtitle: "Drive traffic and increase conversions",
      description:
        "Our Shopify SEO and marketing services help your store rank higher in search results and convert more visitors into customers through strategic optimization and marketing automation.",
      image: "/shopify/seo.webp",
      link: "/service/digital-marketing/search-engine-optimization-seo/on-page-seo",
      features: [
        "Technical SEO",
        "Content Optimization",
        "Email Marketing",
        "Conversion Rate Optimization",
      ],
    },
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Our Comprehensive Shopify Expert Services
          </h2>
          <p className={styles.sectionSubtitle}>
            From design and development to growth and optimization, we provide
            end-to-end Shopify solutions that drive results for your ecommerce
            business.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.serviceImage}>
                <img
                  src={service.image}
                  alt={service.title}
                  className={styles.serviceImg}
                />
                {/* <div className={styles.serviceOverlay}>
                  <Link to={service.link} className={styles.viewMore}>
                    Learn More
                  </Link>
                </div> */}
              </div>

              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>

                <h4 className={styles.serviceSubtitle}>{service.subtitle}</h4>

                <p className={styles.serviceDescription}>
                  {service.description}
                </p>

                <ul className={styles.featureList}>
                  {service.features.map((feature, index) => (
                    <li key={index} className={styles.featureItem}>
                      <span className={styles.checkIcon}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link to={service.link} className={styles.serviceLink}>
                  Learn More About {service.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
