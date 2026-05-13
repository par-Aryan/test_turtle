import React, { useState } from "react";
import styles from "./FAQSection.module.scss";
import { Link } from "@remix-run/react";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const FAQSection: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const faqs: FAQ[] = [
    // Design Process
    {
      id: "design-process-1",
      question: "What information do you need to start my design project?",
      answer:
        "We need your brand guidelines (logo, colors, fonts), content/text for the material, any specific requirements or preferences, target audience information, and examples of designs you like. The more details you provide, the better we can tailor the design to your needs.",
      category: "design",
    },
    {
      id: "design-process-2",
      question: "How many revision rounds are included in each package?",
      answer:
        "Each package includes a specific number of revision rounds (2-5 depending on the tier), but we also offer unlimited minor tweaks until you're completely satisfied. Major design changes beyond the included revisions can be accommodated for an additional fee.",
      category: "design",
    },
    {
      id: "design-process-3",
      question: "Can you match my existing brand guidelines?",
      answer:
        "Absolutely! We specialize in maintaining brand consistency across all marketing materials. Just provide us with your brand guidelines, style guide, or existing materials, and we'll ensure perfect alignment with your brand identity.",
      category: "design",
    },
    {
      id: "design-process-4",
      question: "Do you provide custom illustrations or use stock images?",
      answer:
        "We offer both options depending on your needs and budget. Our premium packages include custom illustrations, while standard packages may use high-quality stock imagery. We can also integrate your existing photos and graphics into the design.",
      category: "design",
    },

    // Delivery & Timeline
    {
      id: "delivery-1",
      question: "What file formats will I receive?",
      answer:
        "You'll receive multiple formats including print-ready PDFs (CMYK, 300 DPI), web-optimized JPG/PNG files, and editable source files (AI, PSD, or INDD). Social media versions and specific size variations are also included where applicable.",
      category: "delivery",
    },
    {
      id: "delivery-2",
      question: "How fast can you deliver my marketing materials?",
      answer:
        "Delivery times range from 12 hours (rush orders) to 5 days depending on complexity and package tier. Rush delivery is available for most projects at an additional fee. We also offer same-day delivery for simple flyers and single-page designs.",
      category: "delivery",
    },
    {
      id: "delivery-3",
      question:
        "Do you provide print specifications and vendor recommendations?",
      answer:
        "Yes! All print-ready files come with detailed specifications including paper recommendations, finishing options, and print settings. We can also recommend trusted print vendors and assist with print coordination if needed.",
      category: "delivery",
    },
    {
      id: "delivery-4",
      question: "Can I get my design optimized for different sizes?",
      answer:
        "Absolutely! We provide multiple size variations for each design, including standard print sizes, digital formats, and social media dimensions. This ensures your design looks perfect across all platforms and applications.",
      category: "delivery",
    },

    // Pricing & Payment
    {
      id: "pricing-1",
      question: "Are there any hidden fees or additional costs?",
      answer:
        "No hidden fees! Our pricing is completely transparent. The only additional costs might be for rush delivery, extra revision rounds beyond what's included, or significant scope changes after project approval.",
      category: "pricing",
    },
    {
      id: "pricing-2",
      question: "Do you offer discounts for bulk orders?",
      answer:
        "Yes! We offer attractive discounts for bulk orders, ongoing design partnerships, and multi-project packages. Contact us for a custom quote if you need multiple marketing materials or have ongoing design needs.",
      category: "pricing",
    },
    {
      id: "pricing-3",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, bank transfers, and business checks. Payment is typically split 50% upfront and 50% upon completion, though we can accommodate other arrangements for larger projects.",
      category: "pricing",
    },
    {
      id: "pricing-4",
      question: "Is there a money-back guarantee?",
      answer:
        "Yes! We offer a 100% satisfaction guarantee. If you're not happy with the final design, we'll work with you until it's perfect or provide a full refund within 7 days of project completion.",
      category: "pricing",
    },

    // Technical & Print
    {
      id: "technical-1",
      question: "Do you handle international print specifications?",
      answer:
        "Yes! We're familiar with print standards worldwide including US, European, and Asian specifications. We can prepare your files according to your local print requirements and paper sizes.",
      category: "technical",
    },
    {
      id: "technical-2",
      question: "Can you convert my design for digital use?",
      answer:
        "Absolutely! Every print design can be optimized for digital use including web versions, email marketing, social media posts, and digital advertising. We ensure color and resolution optimization for screen display.",
      category: "technical",
    },
    {
      id: "technical-3",
      question: "Do you provide vector versions of designs?",
      answer:
        "Yes, vector versions are included in most packages where applicable. This allows for infinite scalability without quality loss, perfect for large format printing, signage, or future modifications.",
      category: "technical",
    },
    {
      id: "technical-4",
      question: "What if I need to make changes after the project is complete?",
      answer:
        "We offer post-completion support for minor edits. For larger changes, we provide ongoing maintenance packages at discounted rates. Having the source files makes future modifications much more affordable.",
      category: "technical",
    },
  ];

  const categories = [
    { id: "all", label: "All Questions", icon: "❓" },
    { id: "design", label: "Design Process", icon: "🎨" },
    { id: "delivery", label: "Delivery & Files", icon: "📦" },
    { id: "pricing", label: "Pricing & Payment", icon: "💰" },
    { id: "technical", label: "Technical & Print", icon: "⚙️" },
  ];

  const filteredFAQs =
    activeCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  const toggleFAQ = (id: string) => {
    setActiveItem(activeItem === id ? "" : id);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>Have Questions?</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Frequently Asked <span className={styles.highlight}>Questions</span>
          </h2>
          <p className={styles.sectionDescription}>
            Everything you need to know about our marketing material design
            services. Can't find what you're looking for? Contact our support
            team.
          </p>
        </div>

        <div className={styles.categoryTabs}>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`${styles.categoryButton} ${
                activeCategory === category.id ? styles.active : ""
              }`}
              onClick={() => {
                setActiveCategory(category.id);
                setActiveItem("");
              }}
            >
              <span className={styles.categoryIcon}>{category.icon}</span>
              <span className={styles.categoryLabel}>{category.label}</span>
            </button>
          ))}
        </div>

        <div className={styles.faqContainer}>
          <div className={styles.faqList}>
            {filteredFAQs.map((faq) => (
              <div
                key={faq.id}
                className={`${styles.faqItem} ${
                  activeItem === faq.id ? styles.active : ""
                }`}
              >
                <button
                  className={styles.faqQuestion}
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={activeItem === faq.id}
                >
                  <span className={styles.questionText}>{faq.question}</span>
                  <span className={styles.toggleIcon}>
                    {activeItem === faq.id ? "-" : "+"}
                  </span>
                </button>

                <div className={styles.faqAnswer}>
                  <div className={styles.answerContent}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.helpCard}>
            <div className={styles.helpIcon}>💬</div>
            <div className={styles.helpContent}>
              <h3 className={styles.helpTitle}>Still have questions?</h3>
              <p className={styles.helpText}>
                Our design experts are here to help! Get personalized answers
                and discuss your specific project requirements.
              </p>
              <div className={styles.helpActions}>
                {/* <button className={styles.chatButton}>
                  <span>Live Chat</span>
                  <span className={styles.chatIcon}>💬</span>
                </button> */}
                <Link to="/contact" className={styles.callCenter}>
                  <button className={styles.callButton}>
                    <span>Schedule Call</span>
                    <span className={styles.callIcon}>📞</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>2,500+</div>
              <div className={styles.statLabel}>Projects Completed</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>98%</div>
              <div className={styles.statLabel}>Client Satisfaction</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24hr</div>
              <div className={styles.statLabel}>Average Delivery</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Design Awards</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
