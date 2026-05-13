import React, { useState } from "react";
import styles from "./FAQSection.module.scss";

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is an AI chatbot and how does it work?",
      answer:
        "An AI chatbot is a software application that uses artificial intelligence, natural language processing (NLP), and machine learning to understand and respond to user queries in natural language. It analyzes user input, identifies intent, and provides contextually relevant responses based on its training data and algorithms.",
    },
    {
      question: "How long does it take to develop a custom AI chatbot?",
      answer:
        "The development timeline varies based on complexity and requirements. A basic chatbot can be developed in 2-4 weeks, while more complex enterprise solutions with advanced features and integrations may take 8-12 weeks. We provide a detailed timeline after understanding your specific needs.",
    },
    {
      question: "Can the chatbot integrate with our existing systems?",
      answer:
        "Yes! Our chatbots can seamlessly integrate with various systems including CRM platforms (Salesforce, HubSpot), e-commerce platforms (Shopify, WooCommerce), helpdesk software (Zendesk, Freshdesk), databases, APIs, and other business tools you're currently using.",
    },
    {
      question: "What languages does your AI chatbot support?",
      answer:
        "Our chatbots support multiple languages including English, Spanish, French, German, Italian, Portuguese, Chinese, Japanese, and more. We can configure the chatbot to detect and respond in the user's preferred language automatically.",
    },
    {
      question: "How accurate are your AI chatbots?",
      answer:
        "Our chatbots typically achieve 85-95% accuracy in understanding user intent and providing relevant responses. The accuracy improves over time through continuous learning from real interactions. We also implement confidence thresholds to escalate complex queries to human agents when needed.",
    },
    {
      question: "What kind of support do you provide after deployment?",
      answer:
        "We provide comprehensive post-deployment support including 24/7 technical assistance, regular performance monitoring, continuous training and optimization, feature updates, and monthly analytics reports. We also offer different maintenance packages based on your needs.",
    },
    {
      question: "How secure is the data handled by the chatbot?",
      answer:
        "We implement enterprise-grade security measures including end-to-end encryption, secure data storage, GDPR and HIPAA compliance (when required), regular security audits, and strict access controls. All data handling complies with industry standards and regulations.",
    },
    {
      question: "Can the chatbot handle voice interactions?",
      answer:
        "Yes! We can develop voice-enabled chatbots with speech recognition and natural voice synthesis capabilities. These chatbots can understand spoken language, process it, and respond with natural-sounding voice output, perfect for hands-free interactions.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>FAQs</span>
          <h2 className={styles.sectionTitle}>
            Frequently Asked <span className={styles.highlight}>Questions</span>
          </h2>
          <p className={styles.sectionDescription}>
            Find answers to common questions about our AI chatbot development
            services.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${
                openIndex === index ? styles.active : ""
              }`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
              >
                <span className={styles.questionText}>{faq.question}</span>
                <span className={styles.toggleIcon}>
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
