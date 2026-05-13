import React from "react";
import styles from "./ServicesSection.module.scss";

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: "🛠",
      title: "Custom WordPress Development",
      description:
        "We build bespoke WordPress websites tailored to your unique business needs and branding. Our designs are responsive, ensuring your site looks great on any device.",
      features: [
        "Custom Theme Development",
        "Responsive Design",
        "Performance Optimization",
        "SEO Integration",
      ],
    },
    {
      icon: "🌍",
      title: "Theme Development & Customization",
      description:
        "We develop custom themes from scratch or customize existing themes to match your brand identity and functional requirements, ensuring a cohesive and engaging user experience.",
      features: [
        "Custom Theme Creation",
        "Theme Modification",
        "Brand Integration",
        "User Experience Design",
      ],
    },
    {
      icon: "🔄",
      title: "Plugin Development & Integration",
      description:
        "Need specific functionalities? We create and integrate custom plugins to extend the capabilities of your WordPress site, ensuring it meets your exact needs.",
      features: [
        "Custom Plugin Development",
        "Third-party Integration",
        "API Development",
        "Functionality Extension",
      ],
    },
    {
      icon: "🚀",
      title: "Website Migration",
      description:
        "Moving to WordPress from another platform? We handle the entire migration process seamlessly, ensuring all your data is safely transferred without any downtime.",
      features: [
        "Platform Migration",
        "Data Transfer",
        "Zero Downtime",
        "Content Preservation",
      ],
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "A fast website is crucial for user experience and SEO. We optimize your WordPress site for speed and performance, ensuring quick load times and smooth navigation.",
      features: [
        "Speed Optimization",
        "Database Optimization",
        "Image Compression",
        "Caching Implementation",
      ],
    },
    {
      icon: "🔒",
      title: "Security & Maintenance",
      description:
        "We provide ongoing maintenance and security services to keep your WordPress site secure and up-to-date, protecting it from potential threats and ensuring it runs smoothly.",
      features: [
        "Security Monitoring",
        "Regular Updates",
        "Backup Services",
        "Malware Protection",
      ],
    },
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>🛠 Our WordPress Services</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Comprehensive WordPress{" "}
            <span className={styles.highlight}>Solutions</span>
          </h2>

          <p className={styles.sectionDescription}>
            From custom development to ongoing maintenance, we provide
            end-to-end WordPress services to help your business succeed online.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <span>{service.icon}</span>
              </div>

              <h3 className={styles.serviceTitle}>{service.title}</h3>

              <p className={styles.serviceDescription}>{service.description}</p>

              <ul className={styles.serviceFeatures}>
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.feature}>
                    <span className={styles.checkIcon}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
