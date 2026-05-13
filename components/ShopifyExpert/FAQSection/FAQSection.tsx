import React, { useState } from "react";
import styles from "./FAQSection.module.scss";

const FAQSection: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: "What are Shopify Experts?",
      answer:
        "Shopify Experts are verified professionals who have been accredited by Shopify for their expertise in designing, developing, and marketing on the Shopify platform. They have demonstrated proven skills and successful track records working with Shopify stores.",
    },
    {
      question: "How to find a Shopify Expert?",
      answer:
        "You can find Shopify Experts through the official Shopify Partner Directory, through referrals, or by researching agencies like 10turtle that have proven expertise and portfolios. Look for partners with official Shopify certifications and positive client reviews.",
    },
    {
      question:
        "How should I choose a Shopify Expert and what should I consider?",
      answer:
        "When choosing a Shopify Expert, consider their portfolio, client testimonials, Shopify certifications, experience in your industry, range of services offered, communication style, and ongoing support options. Also evaluate their technical expertise and understanding of ecommerce best practices.",
    },
    {
      question:
        "What's the difference between Shopify Partners and Shopify Experts?",
      answer:
        "Shopify Partners are developers and agencies registered in the Shopify Partner Program. Shopify Experts are a subset of partners who have been vetted and approved by Shopify for their expertise and are listed in the official Shopify Experts directory.",
    },
    {
      question: "How much does it cost to hire a Shopify Expert?",
      answer:
        "Costs vary depending on project scope, complexity, and the expert's experience level. Projects can range from a few thousand dollars for basic store setup to tens of thousands for complex custom development. Most experts offer free consultations to discuss your needs and provide accurate pricing.",
    },
    {
      question: "What services do Shopify Experts typically provide?",
      answer:
        "Shopify Experts typically provide store design and development, theme customization, app integration, migration services, SEO optimization, performance improvement, ongoing maintenance, marketing services, and strategic consulting for ecommerce growth.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.sectionSubtitle}>
            Get answers to common questions about working with Shopify Experts
          </p>
        </div>

        <div className={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={`${styles.faqQuestion} ${
                  openFAQ === index ? styles.active : ""
                }`}
                onClick={() => toggleFAQ(index)}
              >
                <span className={styles.questionText}>{faq.question}</span>
                <span className={styles.faqIcon}>
                  {openFAQ === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`${styles.faqAnswer} ${
                  openFAQ === index ? styles.open : ""
                }`}
              >
                <div className={styles.answerContent}>{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
