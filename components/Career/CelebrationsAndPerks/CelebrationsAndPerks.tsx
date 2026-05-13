import React, { useState } from "react";
import styles from "./CelebrationsAndPerks.module.scss";

interface PhotoItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  category: "celebration" | "perk";
}

const CelebrationsAndPerks: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "celebration" | "perk"
  >("all");
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  // Sample data - replace with actual photos
  const photoData: PhotoItem[] = [
    {
      id: 1,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Team Birthday Celebration",
      title: "Birthday Celebrations",
      description:
        "We celebrate every team member's special day with cake, decorations, and team bonding.",
      category: "celebration",
    },
    {
      id: 2,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Festival Celebration",
      title: "Festival Parties",
      description:
        "Join us for vibrant festival celebrations that bring our diverse team together.",
      category: "celebration",
    },
    {
      id: 3,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Achievement Celebration",
      title: "Achievement Milestones",
      description:
        "Celebrating project successes, promotions, and professional milestones together.",
      category: "celebration",
    },
    {
      id: 4,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Flexible Workspace",
      title: "Flexible Work Environment",
      description:
        "Choose your ideal workspace - from standing desks to cozy corners, we have it all.",
      category: "perk",
    },
    {
      id: 5,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Gaming Zone",
      title: "Recreation & Gaming Zone",
      description:
        "Unwind with games, pool table, and entertainment area for stress-free breaks.",
      category: "perk",
    },
    {
      id: 6,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Learning Resources",
      title: "Learning & Development",
      description:
        "Access to courses, books, conferences, and continuous learning opportunities.",
      category: "perk",
    },
    {
      id: 7,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Team Outing",
      title: "Team Outings",
      description:
        "Regular team outings, adventures, and bonding activities outside the office.",
      category: "celebration",
    },
    {
      id: 8,
      src: "https://parsolution.net/contactUs/Janmastami.png",
      alt: "Wellness Program",
      title: "Health & Wellness",
      description:
        "Yoga sessions, health checkups, mental health support, and wellness programs.",
      category: "perk",
    },
  ];

  const filteredPhotos =
    activeFilter === "all"
      ? photoData
      : photoData.filter((photo) => photo.category === activeFilter);

  const openModal = (photo: PhotoItem) => {
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <section className={styles.celebrationsAndPerks}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Life at 10turtle</h2>
          <p className={styles.sectionSubtitle}>
            Discover our unique celebrations and amazing perks that make working
            here special
          </p>
        </div>

        <div className={styles.filterTabs}>
          <button
            className={`${styles.filterBtn} ${
              activeFilter === "all" ? styles.active : ""
            }`}
            onClick={() => setActiveFilter("all")}
          >
            All
          </button>
          <button
            className={`${styles.filterBtn} ${
              activeFilter === "celebration" ? styles.active : ""
            }`}
            onClick={() => setActiveFilter("celebration")}
          >
            Celebrations
          </button>
          <button
            className={`${styles.filterBtn} ${
              activeFilter === "perk" ? styles.active : ""
            }`}
            onClick={() => setActiveFilter("perk")}
          >
            Perks & Benefits
          </button>
        </div>

        <div className={styles.photoGrid}>
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className={styles.photoCard}
              onClick={() => openModal(photo)}
            >
              <div className={styles.photoWrapper}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  //   onError={(e) => {
                  //     // Fallback image if photo doesn't exist
                  //     (e.target as HTMLImageElement).src = '/images/placeholder-career.jpg';
                  //   }}
                />
                <div className={styles.photoOverlay}>
                  <div className={styles.photoContent}>
                    <h3>{photo.title}</h3>
                    <p>{photo.description}</p>
                    <span
                      className={`${styles.categoryTag} ${
                        styles[photo.category]
                      }`}
                    >
                      {photo.category === "celebration"
                        ? "🎉 Celebration"
                        : "✨ Perk"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for larger view */}
        {selectedPhoto && (
          <div className={styles.photoModal} onClick={closeModal}>
            <div
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.modalClose} onClick={closeModal}>
                ×
              </button>
              <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
              <div className={styles.modalInfo}>
                <h3>{selectedPhoto.title}</h3>
                <p>{selectedPhoto.description}</p>
                <span
                  className={`${styles.categoryTag} ${
                    styles[selectedPhoto.category]
                  }`}
                >
                  {selectedPhoto.category === "celebration"
                    ? "🎉 Celebration"
                    : "✨ Perk"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CelebrationsAndPerks;
