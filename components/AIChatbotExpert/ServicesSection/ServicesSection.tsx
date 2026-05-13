import React from "react";
import styles from "./ServicesSection.module.scss";

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Sales & Lead Generation Chatbots",
      description:
        "Turn website visitors into qualified leads automatically — with lead qualification, product recommendations, appointment booking, CRM integration, follow-up automation, multi-language support, and seamless handoff to your sales team.",
      icon: "💰",
      features: [
        "Lead Qualification – Ask the right questions to identify high-value prospects",
        "Product Recommendations – Suggest products based on needs and preferences",
        "Appointment Booking – Schedule demos and consultations automatically",
        "Pricing Information – Provide quotes and pricing details conversationally",
        "CRM Integration – Automatically log leads and conversations",
        "Follow-up Automation – Trigger email sequences based on chat interactions",
        "Multi-language Support – Engage global audiences in their language",
        "Handoff to Human – Seamless transfer to sales team when needed",
      ],
    },
    {
      title: "Customer Support Chatbots",
      description:
        "Reduce support tickets while improving customer satisfaction — with 24/7 availability, knowledge base integration, ticket creation, order tracking, returns guidance, troubleshooting, escalation logic, and sentiment analysis.",
      icon: "💬",
      features: [
        "24/7 Availability – Instant answers anytime, anywhere",
        "Knowledge Base Integration – Pull answers from your documentation",
        "Ticket Creation – Auto-create support tickets for complex issues",
        "Order Tracking – Check order status and shipping information",
        "Returns & Refunds – Guide customers through return processes",
        "Troubleshooting – Step-by-step problem resolution",
        "Escalation Logic – Route complex issues to human agents",
        "Sentiment Analysis – Detect frustrated customers and prioritize",
      ],
    },
    {
      title: "E-commerce Shopping Assistants",
      description:
        "Increase conversions with AI-powered shopping guidance — including product discovery, size and fit recommendations, cart recovery, upsell and cross-sell, promotional offers, and checkout assistance.",
      icon: "🛍️",
      features: [
        "Product Discovery – Help customers find the right products",
        "Size & Fit Guidance – Reduce returns with accurate recommendations",
        "Comparison Shopping – Compare products side-by-side",
        "Upsell & Cross-sell – Suggest complementary products",
        "Cart Recovery – Re-engage customers who abandon carts",
        "Inventory Checks – Real-time stock availability",
        "Promotional Offers – Apply discounts and special offers",
        "Checkout Assistance – Guide through purchase process",
      ],
    },
    {
      title: "Internal Business Chatbots",
      description:
        "Empower your team with AI assistants that boost productivity — covering HR queries, IT help desk, knowledge management, onboarding, meeting scheduling, data retrieval, and workflow automation.",
      icon: "💼",
      features: [
        "HR Assistant – Answer employee questions about policies, benefits, PTO",
        "IT Help Desk – Troubleshoot common technical issues",
        "Knowledge Management – Search company documentation instantly",
        "Onboarding Assistant – Guide new employees through onboarding",
        "Meeting Scheduler – Book meetings and manage calendars",
        "Data Retrieval – Query databases and generate reports conversationally",
        "Workflow Automation – Trigger business processes via chat",
        "Training & Learning – Interactive learning experiences",
      ],
    },
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Our AI Chatbot Solutions</span>
          <h2 className={styles.sectionTitle}>
            Complete <span className={styles.highlight}>Chatbot Solutions</span>{" "}
            for Every Need
          </h2>
          <p className={styles.sectionDescription}>
            From sales to support, we build intelligent chatbots that handle
            your most important business conversations.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{service.icon}</span>
                </div>
                <div className={styles.cardTitleWrapper}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>
                    {service.description}
                  </p>
                </div>
              </div>
              <ul className={styles.featureList}>
                {service.features.map((feature, idx) => (
                  <li key={idx} className={styles.featureItem}>
                    <span className={styles.checkIcon}>✓</span>
                    <span className={styles.featureText}>{feature}</span>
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
