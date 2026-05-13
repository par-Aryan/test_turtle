// components/BusinessPartners.tsx
import React, { useEffect, useState } from "react";
import { useSearchParams } from "@remix-run/react";
import styles from "./GrowthPartnerPage.module.scss";
import axios from "axios";
import GrowthPartnerPopup from "./GrowthPartnerPopup";
import ScrollContainer from "react-indiana-drag-scroll";
import convertToUrl from "utils/convertToUrl";

interface Partner {
  name: string;
  country: string;
  position?: string;
  countryCode: string;
  image: string;
}

const GrowthPartnerPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<any>([]);
  const [selectedPartner, setSelectedPartner] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState<any>(null);
  const [activeSubCategory, setActiveSubCategory] = useState<any>(null); // Initialize as null
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false); // Track initialization

  // Function to convert URL format back to readable format
  const convertFromUrl = (urlString: string) => {
    return urlString
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const getData = (location?: string) => {
    // Use the passed location or activeSubCategory location
    const targetLocation = location || activeSubCategory?.location;

    const apiUrl =
      targetLocation === "All"
        ? `${process.env.VITE_BASE_URL}/agent`
        : `${process.env.VITE_BASE_URL}/agent?country=${targetLocation}`;

    axios({
      method: "get",
      url: apiUrl,
    })
      .then((res) => {
        console.log("data which get from API", res.data);
        setData(res.data.data);
      })
      .catch((error: any) => {
        console.log(error);
        // toast.error(error.response.data.message || "Something went wrong");
      });
  };

  const getCountry = () => {
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/agent/getUniqCountry`,
    })
      .then((res) => {
        console.log("countries data", res.data);
        const countriesData = [
          { flagImage: "", location: "All" },
          ...res.data.data,
        ];
        setActiveCategory(countriesData);

        // Check URL parameter and set active category
        const countryParam = searchParams.get("country");
        let targetSubCategory;

        if (countryParam && res.data.data) {
          const decodedCountry = convertFromUrl(countryParam);
          const foundCountry = res.data.data.find(
            (country: any) =>
              country.location.toLowerCase() === decodedCountry.toLowerCase(),
          );

          if (foundCountry) {
            targetSubCategory = foundCountry;
          } else {
            // If country not found, default to "All"
            targetSubCategory = { flagImage: "", location: "All" };
          }
        } else {
          // No country parameter, default to "All"
          targetSubCategory = { flagImage: "", location: "All" };
        }

        setActiveSubCategory(targetSubCategory);
        setIsInitialized(true);

        // Fetch data immediately with the determined location
        getData(targetSubCategory.location);
      })
      .catch((error: any) => {
        console.log(error);
        // toast.error(error.response.data.message || "Something went wrong");
      });
  };

  // Handle category change and update URL
  const handleCategoryChange = (subCategory: any) => {
    setActiveSubCategory(subCategory);

    // Update URL parameter
    if (subCategory.location === "All") {
      searchParams.delete("country");
    } else {
      searchParams.set("country", convertToUrl(subCategory.location));
    }
    setSearchParams(searchParams);
  };

  // Initial load
  useEffect(() => {
    getCountry();
  }, []);

  // Fetch data when active subcategory changes (but only after initialization)
  useEffect(() => {
    if (isInitialized && activeSubCategory?.location) {
      getData();
    }
  }, [activeSubCategory, isInitialized]);

  const profileData = {
    name: "Prerna Lakhotia",
    title: "Strategic Partnership Executive",
    username: "prerna_lakhotia",
    avatar: "/homenew/partner/1.png",
    industry: "SaaS / Tech",
    location: "India",
    phone: "+91 98765 43210",
    email: "prerna.lakhotia@gmail.com",
    linkedin: "prernalakhotia",
  };

  // Don't render until we have the initial data
  if (!isInitialized || !activeSubCategory) {
    return (
      <section className={styles.businessPartners}>
        <h1 className={styles.title}>Partner With 10turtle — Grow Together</h1>
        <p className={styles.des}>
          To be the company our customers want us to be, it takes an eclectic
          group of passionate operators. Get to know the people leading the way
          at Untitled.
        </p>
        <div>Loading...</div>
      </section>
    );
  }

  return (
    <>
      <section className={styles.businessPartners}>
        <h1 className={styles.title}>Partner With 10turtle — Grow Together</h1>
        <p className={styles.des}>
          To be the company our customers want us to be, it takes an eclectic
          group of passionate operators. Get to know the people leading the way
          at Untitled.
        </p>

        <nav className={styles.mainNavigation}>
          <ScrollContainer className={styles.scrollContainer}>
            <div className={styles.categoryList}>
              {activeCategory &&
                activeCategory?.map((subCategory: any, index: number) => (
                  <span
                    key={index}
                    className={`${styles.categoryItem} ${
                      activeSubCategory?.location === subCategory.location
                        ? styles.active
                        : ""
                    }`}
                    onClick={() => handleCategoryChange(subCategory)}
                  >
                    {subCategory.flagImage && (
                      <img
                        src={subCategory.flagImage}
                        alt={subCategory.location}
                        className={styles.flagIcon}
                      />
                    )}
                    {subCategory.location}
                  </span>
                ))}
            </div>
          </ScrollContainer>
        </nav>

        <div className={styles.partnerGrid}>
          {data.length > 0 &&
            data.map((partner: any) => (
              <div
                key={partner._id}
                className={styles.partnerCard}
                onClick={() => {
                  setSelectedPartner(partner);
                  setIsPopupOpen(true);
                }}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={
                      partner?.profileImage?.imageURL
                        ? `${process.env.PUBLIC_IMAGE_URL}/${partner.profileImage.imageURL}`
                        : "/homenew/partner/1.png"
                    }
                    alt={partner.firstName}
                    className={styles.partnerImage}
                  />
                </div>
                <div className={styles.partnerInfo}>
                  <p className={styles.partnerName}>
                    {`${partner.firstName} ${partner.lastName}`}
                  </p>
                  <p className={styles.position}>{partner?.position}</p>
                  {partner.location && (
                    <div className={styles.countryTag}>
                      <img
                        src={
                          partner.flagImage
                            ? `${partner.flagImage}`
                            : "/homenew/partner/usa.svg"
                        }
                        alt={partner.location}
                        className={styles.flagIcon}
                      />
                      <span>{partner.location}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      </section>

      {selectedPartner && (
        <GrowthPartnerPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          profileData={selectedPartner}
        />
      )}
    </>
  );
};

export default GrowthPartnerPage;
