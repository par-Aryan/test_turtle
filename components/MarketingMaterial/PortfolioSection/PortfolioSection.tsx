import React, { useState } from "react";
import { Link } from "@remix-run/react";
import styles from "./PortfolioSection.module.scss";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  link: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Corporate Brochure Design",
    link: "/work/brochure-designthe-healthy-dispatcher-training-leadership",
    category: "Brochure",
    image: "/marketingmaterial/KeiDiscounts.webp",
    description:
      "Modern tri-fold brochure for tech company showcasing services and capabilities.",
    tags: ["Print Design", "Corporate", "Tri-fold"],
  },
  {
    id: 2,
    title: "Product Catalog Layout",
    link: "/work/print-design-tech-software-casio-where-every-drive-becomes-an-experience",
    category: "Catalog",
    image: "/marketingmaterial/casio.webp",
    description:
      "Comprehensive product catalog with detailed specifications and pricing.",
    tags: ["Catalog", "Product", "Multi-page"],
  },
  {
    id: 3,
    title: "Business Presentation",
    link: "/work/corporate-presentation-design-rck-the-design-behind-the-strategy",
    category: "Presentation",
    image: "/marketingmaterial/RCKPresentation.webp",
    description:
      "Professional presentation deck for investor pitch and company overview.",
    tags: ["PowerPoint", "Business", "Investor"],
  },
  {
    id: 4,
    title: "Event Promotion Flyer",
    link: "/work/banner-graphic-design-step-one-foods-realfood-real-science-real-people",
    category: "Flyer",
    image: "/marketingmaterial/StepOneFoods.webp",
    description:
      "Eye-catching flyer design for music festival and promotional events.",
    tags: ["Event", "Promotion", "Colorful"],
  },
  {
    id: 5,
    title: "Real Estate Brochure",
    link: "/work/brochure-design-lab1-concept-kitchen-brochure-design",
    category: "Brochure",
    image: "/marketingmaterial/TCM.webp",
    description:
      "Luxury real estate brochure featuring property highlights and amenities.",
    tags: ["Real Estate", "Luxury", "Photography"],
  },
  {
    id: 6,
    title: "Fashion Catalog Design",
    link: "/work/ecommerce-design-tcm",
    category: "Catalog",
    image: "/marketingmaterial/FashionCatalog.webp",
    description:
      "Elegant fashion catalog showcasing seasonal collections and lookbooks.",
    tags: ["Fashion", "Seasonal", "Lookbook"],
  },
];

const PortfolioSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section className={styles.portfolioSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span>Our Portfolio</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Creative{" "}
            <span className={styles.highlight}>Marketing Materials</span>
          </h2>
          <p className={styles.sectionDescription}>
            Explore our diverse portfolio of marketing materials that have
            helped businesses communicate effectively and drive results.
          </p>
        </div>

        <div className={styles.portfolioGrid}>
          {portfolioItems.map((item) => (
            <div key={item.id} className={styles.portfolioCard}>
              <div className={styles.imageContainer}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.portfolioImage}
                />
                <div className={styles.overlay}>
                  <Link to={item.link} target="_blank">
                    <button
                      className={styles.viewButton}
                      // onClick={() => setSelectedItem(item)}
                    >
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.categoryTag}>{item.category}</div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDescription}>{item.description}</p>
                <div className={styles.tags}>
                  {item.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewWorkSection}>
          <Link to="/work" className={styles.viewWorkButton}>
            👁️ View All Work
          </Link>
        </div>

        <div className={styles.ctaSection}>
          <h3>Ready to Create Amazing Marketing Materials?</h3>
          <p>
            Let's work together to create marketing materials that capture
            attention and drive results for your business.
          </p>
          <Link to="/contact">
            <button className={styles.ctaButton}>Start Your Project</button>
          </Link>
        </div>
      </div>

      {selectedItem && (
        <div className={styles.modal} onClick={() => setSelectedItem(null)}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={() => setSelectedItem(null)}
            >
              ×
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className={styles.modalImage}
            />
            <div className={styles.modalDetails}>
              <h3>{selectedItem.title}</h3>
              <p>{selectedItem.description}</p>
              <div className={styles.modalTags}>
                {selectedItem.tags.map((tag, index) => (
                  <span key={index} className={styles.modalTag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
