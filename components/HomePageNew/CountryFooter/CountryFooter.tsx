// components/CountrySelector/CountrySelector.js
import ScrollContainer from "react-indiana-drag-scroll";
import styles from "./CountryFooter.module.scss";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "@remix-run/react";
import convertToUrl from "utils/convertToUrl";

const CountryFooter = () => {
  const countries = [
    {
      name: "Surat, India",
      icon: "/homenew/countryfooter/india.svg",
      link: "https://10turtle.com",
      text: "Our operational heartbeat & HQ",
      address: "9th floor AMPC, Krushi Bazar, Ring Road Surat", // Dummy address
    },
    {
      name: "Chicago, USA",
      icon: "homenew/countryfooter/us.svg",
      link: null,
      text: "Building partnerships across America",
      address: "Walnut st Watseka IL", // Dummy address
    },
    {
      name: "New Jersey, USA",
      icon: "homenew/countryfooter/canada.svg",
      link: null,
      text: "At the center of our US network",
      address: "Blosson Circle Dayton , NJ", // Dummy address
    },
    {
      name: "Toronto, Canada",
      icon: "homenew/countryfooter/uk.svg",
      link: null,
      text: "Expanding our reach with creative collaboration",
      address: "Cambridge ON", // Dummy address
    },
    {
      name: "Dubai, UAE",
      icon: "homenew/countryfooter/uae.svg",
      link: null,
      text: "Connecting with global brands",
      address: "Building 8, Dubai media city, Dubai, UAE", // Dummy address
    },
  ];

  const [activeCategory, setActiveCategory] = useState<any>(null);
  const [activeSubCategory, setActiveSubCategory] = useState<any>({
    flagImage: "",
    location: "",
  });

  const getCountry = () => {
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/agent/getUniqCountry`,
    })
      .then((res) => {
        console.log("data which get from log in", res.data);
        let data = [{ flagImage: "", location: "All" }, ...res.data.data];
        setActiveCategory(res.data.data);
      })
      .catch((error: any) => {
        console.log(error);
        //   toast.error(error.response.data.message || "Something went wrong");
      });
  };

  useEffect(() => {
    getCountry();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.subCon}>
        <div className={styles.logo}>
          <img src="/logo.png" alt="10turtle logo" />
        </div>

        <div className={styles.countriesGrid}>
          {countries.map((country, index) =>
            country.link ? (
              <Link to={country.link} key={index}>
                <div key={index} className={styles.countryCard}>
                  <div className={styles.cardInner}>
                    {/* Front of the card */}
                    <div className={styles.cardFront}>
                      <div className={styles.skyline}>
                        <div className={styles.skylinePlaceholder}>
                          <img
                            src={country.icon}
                            alt={`${country.name} 10turtle`}
                          />
                        </div>
                      </div>
                      <h3 className={styles.countryName}>{country.name}</h3>
                      <p className={styles.countryName1}>{country.text}</p>
                    </div>
                    {/* Back of the card */}
                    <div className={styles.cardBack}>
                      <div className={styles.addressContent}>
                        <div className={styles.skyline}>
                          <div className={styles.skylinePlaceholder}>
                            <img
                              src={country.icon}
                              alt={`${country.name} 10turtle`}
                            />
                          </div>
                        </div>
                        <h3 className={styles.countryName}>{country.name}</h3>
                        <div className={styles.addressInfo}>
                          {/* <p className={styles.addressLabel}>Address:</p> */}
                          <p className={styles.addressText}>
                            {country.address}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ) : (
              <div key={index} className={styles.countryCard}>
                <div className={styles.cardInner}>
                  {/* Front of the card */}
                  <div className={styles.cardFront}>
                    <div className={styles.skyline}>
                      <div className={styles.skylinePlaceholder}>
                        <img
                          src={country.icon}
                          alt={`${country.name} 10turtle`}
                        />
                      </div>
                    </div>
                    <h3 className={styles.countryName}>{country.name}</h3>
                    <p className={styles.countryName1}>{country.text}</p>
                  </div>
                  {/* Back of the card */}
                  <div className={styles.cardBack}>
                    <div className={styles.addressContent}>
                      <div className={styles.skyline}>
                        <div className={styles.skylinePlaceholder}>
                          <img
                            src={country.icon}
                            alt={`${country.name} 10turtle`}
                          />
                        </div>
                      </div>
                      <h3 className={styles.countryName}>{country.name}</h3>
                      <div className={styles.addressInfo}>
                        {/* <p className={styles.addressLabel}>Address:</p> */}
                        <p className={styles.addressText}>{country.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
      <div className={styles.subcon1}>
        <h3 className={styles.title}>Partner Presence</h3>
        <nav className={styles.mainNavigation}>
          <ScrollContainer className={styles.scrollContainer}>
            <div className={styles.categoryList}>
              {activeCategory &&
                activeCategory?.map((subCategory: any, index: number) => (
                  <a
                    key={index}
                    href={`/growthpartner?country=${convertToUrl(
                      subCategory.location,
                    )}`}
                    className={`${styles.categoryItem} ${
                      activeSubCategory?.location === subCategory.location
                        ? styles.active
                        : ""
                    }`}
                  >
                    {subCategory.flagImage && (
                      <img
                        src={subCategory.flagImage}
                        alt={subCategory.location}
                        className={styles.flagIcon}
                      />
                    )}
                    {subCategory.location}
                  </a>
                ))}
            </div>
          </ScrollContainer>
        </nav>
      </div>
    </div>
  );
};

export default CountryFooter;
