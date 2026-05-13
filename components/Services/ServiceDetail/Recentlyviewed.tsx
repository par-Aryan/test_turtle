import React from "react";
import styles from "./recentlyviewed.module.scss";
const services = [
  {
    id: 1,
    title: "Logo Design",
    description:
      "Get the perfect minimal & impactful logo design for your business.",
    price: "From $5,688",
    rating: 4.8,
    reviews: 199,
    image: "/whyturtle/demand.png",
  },
  {
    id: 2,
    title: "Packaging Design",
    description:
      "Get the perfect minimal & impactful logo design for your business.",
    price: "From $5,688",
    rating: 4.5,
    reviews: 108,
    image: "/whyturtle/demand.png",
  },
  {
    id: 3,
    title: "Advertisements",
    description:
      "Get the perfect minimal & impactful logo design for your business.",
    price: "Fixed $3,520",
    rating: 4.5,
    reviews: 168,
    image: "/whyturtle/demand.png",
  },
];

const Recentlyviewed = () => {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.title}>Recently Viewed</p>
          <button>View More</button>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.imageContainer}>
                <img
                  src={service.image}
                  alt={service.title}
                  className={styles.serviceImage}
                />
              </div>
              <div className={styles.serviceInfo}>
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <p className={styles.serviceDescription}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Recentlyviewed;
