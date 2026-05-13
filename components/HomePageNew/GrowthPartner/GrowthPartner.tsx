// components/BusinessPartners.tsx
import React from "react";
import styles from "./GrowthPartner.module.scss";
import { Link } from "@remix-run/react";

interface Partner {
  name: string;
  country: string;
  position?: string; // Optional property for position
  countryCode: string;
  image: string;
}

const partners: Partner[] = [
  // {
  //   name: "Moeed Ahmad",
  //   position: "Brand Design, Motion Design",
  //   country: "UAE",
  //   countryCode: "/homenew/partner/uae.png",
  //   image: "/homenew/partner/1.jpeg",
  // },
  {
    name: "Carma Spence",
    position: "Brand Design, Motion Design",
    country: "USA",
    countryCode: "/homenew/partner/usa.png",
    image: "/homenew/partner/carma.jfif",
  },
  {
    name: "Clovis Kambu Mulah",
    position: "Business Development Manager",
    country: "USA",
    countryCode: "/homenew/partner/usa.png",
    image: "/homenew/partner/22.jpeg",
  },
  // {
  //   name: "Mosharraf Hassan",
  //   position: "Senior Partnership Manager",
  //   country: "UAE",
  //   countryCode: "/homenew/partner/uae.png",
  //   image: "/homenew/partner/33.jpeg",
  // },
  {
    name: "Nafiseh Azizi",
    position: "Senior Partnership Manager",
    country: "Malaysia",
    countryCode: "/homenew/partner/malasiya.png",
    image: "/homenew/partner/nafiseh.jpg",
  },
  {
    name: "Marko Medjeral",
    position: "Global Partnership Director",
    country: "Singapore",
    countryCode: "/homenew/partner/singapore.png",
    image: "/homenew/partner/44.jpeg",
  },
  {
    name: "Salim Albitar",
    position: "International Partnership Manager",
    country: "UAE",
    countryCode: "/homenew/partner/uae.png",
    image: "/homenew/partner/55.jpeg",
  },
];

const GrowthPartner: React.FC = () => {
  return (
    <section className={styles.businessPartners}>
      <h2 className={styles.title}>MEET OUR BUSINESS GROWTH PARTNER</h2>

      <div className={styles.partnerGrid}>
        {partners.map((partner) => (
          <Link
            to="/growthpartner"
            key={partner.name}
            className={styles.partnerCard}
          >
            <div>
              <div className={styles.imageWrapper}>
                <img
                  src={partner.image}
                  alt={partner.name}
                  className={styles.partnerImage}
                />
              </div>
              <div className={styles.partnerInfo}>
                <p className={styles.partnerName}>{partner.name}</p>
                <p className={styles.position}>{partner.position}</p>
                <div className={styles.countryTag}>
                  <img
                    src={`${partner.countryCode}`}
                    alt={partner.country}
                    className={styles.flagIcon}
                  />

                  <span>{partner.country}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className={styles.btndiv}>
        <Link to="/growthpartner">
          <button className={styles.btn}>View All</button>
        </Link>
      </div>
    </section>
  );
};

export default GrowthPartner;
