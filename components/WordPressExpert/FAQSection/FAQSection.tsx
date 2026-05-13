import React, { useState } from "react";
import styles from "./FAQSection.module.scss";

const FAQSection: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is WordPress Development?",
      answer:
        "WordPress Development involves creating, customizing, and maintaining websites using the WordPress platform. This includes designing themes, developing plugins, and ensuring the site functions smoothly.",
    },
    {
      question: "Why should I choose WordPress for my website?",
      answer:
        "WordPress is a versatile, user-friendly, and highly customizable content management system (CMS) that powers over 40% of all websites globally. It offers a wide range of themes and plugins, making it easy to build a unique and functional website.",
    },
    {
      question:
        "Can 10turtle customize a WordPress theme for my specific needs?",
      answer:
        "Yes, 10turtle offers theme customization services to tailor your website's design and functionality to your specific requirements, ensuring it aligns with your brand identity and goals.",
    },
    {
      question: "Does 10turtle provide WordPress plugin development?",
      answer:
        "Absolutely. We develop custom plugins to add unique features and functionalities to your WordPress website, enhancing its performance and user experience.",
    },
    {
      question: "How secure is a WordPress website?",
      answer:
        "WordPress is highly secure when properly maintained. We implement best security practices, regular updates, and monitoring to protect your site from threats and vulnerabilities.",
    },
    {
      question: "Will my WordPress website be mobile-friendly?",
      answer:
        "Yes, all our WordPress websites are designed to be fully responsive, ensuring they look and function perfectly on all devices, including smartphones and tablets.",
    },
    {
      question: "How long does it take to develop a WordPress website?",
      answer:
        "The timeline for developing a WordPress website varies depending on the project's complexity and requirements. Typically, it can take anywhere from a few weeks to a few months.",
    },
    {
      question:
        "Does 10turtle offer ongoing maintenance and support for WordPress websites?",
      answer:
        "Yes, we provide ongoing maintenance and support services to keep your WordPress website updated, secure, and running smoothly.",
    },
    {
      question: "Can 10turtle migrate my existing website to WordPress?",
      answer:
        "Yes, we offer migration services to transfer your existing website to WordPress, ensuring a seamless transition with minimal downtime and no loss of data.",
    },
    {
      question: "How much does it cost to develop a WordPress website?",
      answer:
        "The cost of developing a WordPress website depends on various factors, including the project's complexity, design requirements, and additional features. Contact us for a customized quote based on your specific needs.",
    },
    {
      question: "Will my WordPress website be optimized for SEO?",
      answer:
        "Yes, we follow best practices for search engine optimization (SEO) to ensure your WordPress website ranks well in search engine results, driving more organic traffic to your site.",
    },
    {
      question:
        "Can 10turtle integrate third-party services with my WordPress website?",
      answer:
        "Yes, we can integrate various third-party services and APIs with your WordPress website to enhance its functionality and provide a seamless user experience.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>❓ FAQ</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Frequently Asked <span className={styles.highlight}>Questions</span>
          </h2>

          <p className={styles.sectionDescription}>
            Find answers to commonly asked questions about WordPress and its
            features.
          </p>
        </div>

        <div className={styles.faqContainer}>
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <button
                  className={`${styles.faqQuestion} ${
                    openFAQ === index ? styles.active : ""
                  }`}
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  <span className={styles.faqIcon}>
                    {openFAQ === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`${styles.faqAnswer} ${
                    openFAQ === index ? styles.open : ""
                  }`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <span>💬</span>
            </div>
            <h3>Still have questions?</h3>
            <p>
              Our team is here to help you with any questions you might have
              about WordPress development.
            </p>
            <a href="/contact" className={styles.contactButton}>
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
