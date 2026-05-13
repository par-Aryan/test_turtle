import React, { useEffect, useState, useMemo, useRef } from "react";
import styles from "./allservice.module.scss";
import Servicecategory from "./Servicecategory";
import Subcategory from "./Subcategory";
import ServiceDetails from "./ServiceDetail/ServiceDetails";
import { Link } from "@remix-run/react";
import convertToUrl from "../../utils/convertToUrl";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";
import { decode } from "blurhash";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

// Blurhash Image Component

const Allservice = ({ serviceData }: any) => {
  const [visibleItems, setVisibleItems] = useState(9);
  const [catData, setCatData] = useState<any>([{ title: "All", _id: "all" }]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<any>({
    title: "All",
    _id: "all",
  });
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const scrollContainerRef = useRef<any>(null);

  const getMainCategory = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/mainCategory`,
        {
          method: "GET",
        },
      );
      const data = await response.data;
      let temp = data.map((item: any) => {
        return {
          title: item.mainCategory,
          _id: item._id,
        };
      });
      setCatData([{ title: "All", _id: "all" }, ...temp]);
    } catch (error) {
      console.error("Error fetching popular blogs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getMainCategory();
  }, []);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current.getElement();
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current
        .getElement()
        .scrollBy({ left: -200, behavior: "smooth" });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current
        .getElement()
        .scrollBy({ left: 200, behavior: "smooth" });
      setTimeout(checkScrollButtons, 300);
    }
  };

  useEffect(() => {
    const handleScroll = () => checkScrollButtons();
    const scrollElement = scrollContainerRef.current?.getElement();

    if (scrollElement) {
      scrollElement.addEventListener("scroll", handleScroll);
      // Initial check
      setTimeout(checkScrollButtons, 100);

      return () => {
        scrollElement.removeEventListener("scroll", handleScroll);
      };
    }
  }, [catData]);

  const filteredServices = useMemo(() => {
    if (!serviceData?.length) return [];

    const validServices = serviceData.filter(
      (item: any) => item.mainCategoryId !== null,
    );

    if (activeCategory._id === "all") {
      return validServices;
    }

    return validServices.filter(
      (service: any) =>
        service.mainCategoryId?.title === activeCategory.title ||
        service.mainCategoryId?._id === activeCategory._id,
    );
  }, [serviceData, activeCategory]);

  const handleViewMore = () => {
    setVisibleItems((prev) => prev + 6);
  };

  useEffect(() => {
    setVisibleItems(9);
  }, [activeCategory]);

  const services = [
    {
      id: 1,
      title: "Logo Design",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 2,
      title: "Packaging Design",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 3,
      title: "Advertisements",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      price: "Fixed $3,520",
      image: "/whyturtle/demand.png",
    },
    {
      id: 4,
      title: "Branding",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 5,
      title: "Books & Magazines",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 6,
      title: "Illustrations",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 7,
      title: "Merch",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 8,
      title: "Marketing",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
    {
      id: 9,
      title: "Print & Promotion",
      description:
        "Get the perfect minimal & impactful logo design for your business.",
      image: "/whyturtle/demand.png",
    },
  ];

  return (
    <>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.breadcrumb}>
            <Link to="/">
              <p>
                <span>
                  <img src="/service/home.png" alt="home" />
                </span>
              </p>
            </Link>
            /
            <p>
              <span>Services</span>
            </p>
          </div>
          <h1 className={styles.title}>
            {activeCategory?.title === "All"
              ? "Expert Digital Services for Every Business"
              : activeCategory?.title}
          </h1>
          <p className={styles.subtitle}>
            A complete brand experience - where design, tech, and marketing
            unite to power your growth.
          </p>
        </div>
        <nav className={styles.mainNavigation}>
          <div className={styles.navigationWrapper}>
            {showLeftArrow && (
              <button
                className={`${styles.scrollArrow} ${styles.leftArrow}`}
                onClick={scrollLeft}
                aria-label="Scroll categories left"
              >
                <FaChevronLeft size={15} />
              </button>
            )}
            <ScrollContainer
              //@ts-ignore
              ref={scrollContainerRef}
              className={styles.scrollContainer}
            >
              <div className={styles.categoryList}>
                {!isLoading &&
                  catData?.map((subCategory: any, index: any) => (
                    <span
                      key={subCategory._id || index}
                      className={`${styles.categoryItem} ${
                        activeCategory?.title === subCategory.title
                          ? styles.active
                          : ""
                      }`}
                      onClick={() => setActiveCategory(subCategory)}
                    >
                      {subCategory.title}
                    </span>
                  ))}
                {isLoading && (
                  <span className={styles.categoryItem}>Loading...</span>
                )}
              </div>
            </ScrollContainer>
            {showRightArrow && (
              <button
                className={`${styles.scrollArrow} ${styles.rightArrow}`}
                onClick={scrollRight}
                aria-label="Scroll categories right"
              >
                <FaChevronRight size={15} />
              </button>
            )}
          </div>
        </nav>

        <div className={styles.servicesGrid}>
          {filteredServices?.length > 0 &&
            filteredServices.slice(0, visibleItems).map((service: any) => (
              <Link
                to={
                  `/service/${service?.mainCategoryId?.titleUrl}/${service.titleUrl}` ||
                  `/services/servicedetail`
                }
                key={service._id}
              >
                <div className={styles.serviceCard}>
                  <div className={styles.imageContainer}>
                    <BlurhashImage
                      src={
                        service.bannerImage
                          ? `${process.env.PUBLIC_IMAGE_URL}/${service.bannerImage}`
                          : "/whyturtle/demand.png"
                      }
                      alt={service.title}
                      className={styles.serviceImage}
                      blurhash={
                        service.blurhash || "L88XFE~pb^IBxvxut6Rk004on4x["
                      } // Default blurhash or from your API
                    />
                  </div>
                  <div className={styles.serviceInfo}>
                    <h2 className={styles.serviceTitle}>{service.title}</h2>
                    {/* <p className={styles.serviceDescription}>
                      {service.description ||
                        "Get the perfect minimal & impactful logo design for your business."}
                    </p> */}
                  </div>
                </div>
              </Link>
            ))}
        </div>

        {filteredServices?.length > visibleItems && (
          <div className={styles.viewMore}>
            <button onClick={handleViewMore}>View More</button>
          </div>
        )}

        {filteredServices?.length === 0 && (
          <div className={styles.noServices}>
            <p>No services found for the selected category.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Allservice;
