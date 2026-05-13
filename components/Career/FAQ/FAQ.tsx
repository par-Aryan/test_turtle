import React, { useState } from "react";
import styles from "./FAQ.module.scss";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const faqs: FAQItem[] = [
    {
      question: "What is the selection process timeline?",
      answer:
        "Our hiring process typically takes 2-3 weeks from application to offer, depending on the role and candidate availability.",
    },
    {
      question: "Do you hire freshers?",
      answer:
        "Yes! We have dedicated programs for fresh graduates and offer internships that can lead to full-time positions.",
    },
    {
      question: "What technologies does 10turtle work with?",
      answer:
        "We work with a modern tech stack including the latest web technologies, mobile platforms, cloud solutions, and AI-driven tools. We're always adopting emerging technologies to stay ahead.",
    },
    {
      question: "How does the flexible working hours policy work?",
      answer:
        "We offer flexible start and end times to accommodate your personal schedule while ensuring team collaboration and project deadlines are met.",
    },
    {
      question: "What kind of projects will I work on?",
      answer:
        "You'll get diverse project exposure across different industries including e-commerce, healthcare, education, fintech, and more. Each project offers unique challenges and learning opportunities.",
    },
    {
      question: "How are performance rewards determined?",
      answer:
        "Performance is evaluated monthly based on project delivery, innovation, teamwork, and individual contributions. Outstanding performers receive recognition through our monthly awards program.",
    },
    {
      question: "Can I work remotely?",
      answer:
        "Yes, we offer flexible work arrangements including work-from-home options based on role requirements and team needs.",
    },
    {
      question: "What makes 10turtle's culture different?",
      answer:
        "Our AI-driven workplace, employee-centric HR practices, supportive team culture, and genuine focus on work-life balance set us apart. We celebrate diversity, encourage innovation, and invest in your growth.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>FREQUENTLY ASKED QUESTIONS</h2>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${
                expandedIndex === index ? styles.expanded : ""
              }`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
              >
                <span className={styles.questionText}>{faq.question}</span>
                <span className={styles.iconWrapper}>
                  <svg
                    className={styles.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>
              {expandedIndex === index && (
                <div className={styles.faqAnswer}>
                  <p className={styles.answerText}>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>Still Have questions?</p>
          <a
            href="https://wa.me/+919106428617"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className={styles.contactButton}>Contact HR Team</button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
