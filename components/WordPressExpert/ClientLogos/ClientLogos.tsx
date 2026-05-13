import React from "react";
import styles from "./ClientLogos.module.scss";

const ClientLogos: React.FC = () => {
  const clientLogos = [
    { name: "Samsung", logo: "/logos/1.png" },
    { name: "BBC", logo: "/logos/2.png" },
    { name: "Cambridge", logo: "/logos/3.png" },
    { name: "Nike", logo: "/logos/4.png" },
    { name: "Apple", logo: "/logos/5.png" },
    { name: "Google", logo: "/logos/6.png" },
    { name: "Microsoft", logo: "/logos/7.png" },
    { name: "Amazon", logo: "/logos/8.png" },
  ];

  return (
    <section className={styles.clientLogosSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          Trusted by leading brands worldwide
        </h2>

        <div className={styles.logoGrid}>
          {clientLogos.map((client, index) => (
            <div key={index} className={styles.logoItem}>
              <img
                src={client.logo}
                alt={`${client.name} - WordPress Client`}
                className={styles.clientLogo}
              />
            </div>
          ))}
        </div>

        {/* Infinite scroll animation */}
        <div className={styles.scrollingLogos}>
          <div className={styles.scrollTrack}>
            {[...clientLogos, ...clientLogos].map((client, index) => (
              <div key={index} className={styles.scrollLogoItem}>
                <img
                  src={client.logo}
                  alt={`${client.name} - WordPress Client`}
                  className={styles.scrollLogo}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
