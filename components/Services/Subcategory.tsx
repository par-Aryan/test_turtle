import React from "react";
import styles from "./subcategory.module.scss";

const Subcategory = () => {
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
    {
      id: 4,
      title: "Branding",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "From $5,688",
      rating: 4.9,
      reviews: 120,
      image: "/whyturtle/demand.png",
    },
    {
      id: 5,
      title: "Books & Magazines",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "From $5,688",
      rating: 4.5,
      reviews: 140,
      image: "/whyturtle/demand.png",
    },
    {
      id: 6,
      title: "Illustrations",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "From $5,688",
      rating: 4.5,
      reviews: 150,
      image: "/whyturtle/demand.png",
    },
    {
      id: 7,
      title: "Merch",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "From $5,688",
      rating: 4.5,
      reviews: 130,
      image: "/whyturtle/demand.png",
    },
    {
      id: 8,
      title: "Marketing",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "From $5,688",
      rating: 4.5,
      reviews: 140,
      image: "/whyturtle/demand.png",
    },
    {
      id: 9,
      title: "Print & Promotion",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "From $5,688",
      rating: 4.5,
      reviews: 120,
      image: "/whyturtle/demand.png",
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.breadcrumb}>
          <p>
            <span>
              <img src="/service/home.png" alt="home" />
            </span>
          </p>
          /
          <p>
            <span>Services</span>
          </p>
          /
          <p>
            <span> Graphics & Design</span>
          </p>
        </div>
        <h1 className={styles.title}>Logo Design</h1>
        <p className={styles.subtitle}>
          Logo Design at IDTUTIE – Unique, timeless, and impactful logos that
          define your brand's identity.
        </p>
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
              <p className={styles.serviceDescription}>{service.description}</p>

              <div className={styles.serviceDetails}>
                <span className={styles.servicePrice}>{service.price}</span>
                <div className={styles.serviceRating}>
                  <div className={styles.ratingDiv}>
                    <span className={styles.ratingValue}>
                      <img src="/service/rating.png" alt="rate" />
                    </span>
                    <span className={styles.ratingValue}>{service.rating}</span>
                  </div>
                  <span className={styles.ratingReviews}>
                    ({service.reviews})
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subcategory;
