import React, { useEffect, useRef, useState } from "react";
import styles from "./SeoFooter.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";

interface Industry {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface Tag {
  _id: string;
  title: string;
  titleUrl: string;
}

interface PrimaryTagInfo {
  heading: string;
  titleUrl: string;
  primaryTag: Tag;
}

interface ServiceTagCombinations {
  service: Tag[];
  primaryTags: PrimaryTagInfo[];
}

interface CategoryService {
  _id: string;
  title: string;
  titleUrl: string;
  mainCategoryId: {
    _id: string;
    title: string;
    titleUrl: string;
  };
  serviceTagCombinations: ServiceTagCombinations;
}

interface ServiceGroup {
  title: string;
  titleUrl: string;
  mainCategoryTitleUrl: string;
  services: any[];
}

interface ServiceData {
  [category: string]: ServiceGroup[];
}

const SeoFooter = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [servicesData, setServicesData] = useState<ServiceData>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [showLeftArrow, setShowLeftArrow] = useState<boolean>(false);
  const [showRightArrow, setShowRightArrow] = useState<boolean>(true);

  const scrollContainerRef = useRef<any>(null);

  // Function to check scroll position and update arrow visibility
  const checkScrollPosition = () => {
    if (scrollContainerRef.current && scrollContainerRef.current.getElement) {
      const element = scrollContainerRef.current.getElement();
      const { scrollLeft, scrollWidth, clientWidth } = element;

      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  // Function to scroll left
  const scrollLeft = () => {
    if (scrollContainerRef.current && scrollContainerRef.current.getElement) {
      const element = scrollContainerRef.current.getElement();
      element.scrollBy({
        left: -200,
        behavior: "smooth",
      });
      // Check scroll position after animation completes
      setTimeout(checkScrollPosition, 300);
    }
  };

  // Function to scroll right
  const scrollRight = () => {
    if (scrollContainerRef.current && scrollContainerRef.current.getElement) {
      const element = scrollContainerRef.current.getElement();
      element.scrollBy({
        left: 200,
        behavior: "smooth",
      });
      // Check scroll position after animation completes
      setTimeout(checkScrollPosition, 300);
    }
  };

  // Fetch all industries (categories)
  const getIndustries = async () => {
    try {
      const response = await axios.get(`${process.env.VITE_BASE_URL}/industry`);
      const industries: Industry[] = response.data.data;

      // Add "All" category as the first category
      const categoryTitles = [
        "All",
        ...industries.map((industry) => industry.title),
      ];
      setCategories(categoryTitles);

      // Fetch data for the "All" category
      await getCategoryServices("All");

      setLoading(false);
      // Check initial scroll position after categories are loaded
      setTimeout(checkScrollPosition, 100);
    } catch (error) {
      console.error("Error fetching industries:", error);
      setLoading(false);
    }
  };

  // Fetch services for a specific category
  const getCategoryServices = async (categoryTitle: string) => {
    const payload = {
      title: categoryTitle,
    };

    try {
      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/industry`,
        payload
      );

      const categoryServices: CategoryService[] = response.data.data;

      // Group services by their main category
      const groupedServices: ServiceData = {};

      // Initialize the category if it doesn't exist
      if (!groupedServices[categoryTitle]) {
        groupedServices[categoryTitle] = [];
      }

      // Create a map to group services by subcategory title
      const serviceGroups = new Map<string, Map<string, any>>();

      categoryServices.forEach((item) => {
        const subcategoryTitle = item.title;
        const subcategoryTitleUrl = item.titleUrl;
        const mainCategoryTitleUrl = item.mainCategoryId.titleUrl;

        // Initialize the map for this subcategory if it doesn't exist yet
        if (!serviceGroups.has(subcategoryTitle)) {
          serviceGroups.set(subcategoryTitle, new Map<string, any>());
        }

        // Add services from serviceTagCombinations
        if (
          item.serviceTagCombinations.service &&
          item.serviceTagCombinations.service.length > 0
        ) {
          item.serviceTagCombinations.service.forEach((service) => {
            const serviceUrl = `/service/${mainCategoryTitleUrl}/${subcategoryTitleUrl}/${service.titleUrl}`;
            serviceGroups.get(subcategoryTitle)?.set(service.title, {
              name: service.title,
              url: serviceUrl,
              type: "service",
            });
          });
        }

        // Add services from primaryTags if any
        if (
          item.serviceTagCombinations.primaryTags &&
          item.serviceTagCombinations.primaryTags.length > 0
        ) {
          item.serviceTagCombinations.primaryTags.forEach((tagInfo) => {
            const blogUrl = `/blog/${tagInfo.titleUrl}`;
            serviceGroups.get(subcategoryTitle)?.set(tagInfo.primaryTag.title, {
              name: tagInfo.primaryTag.title,
              url: blogUrl,
              type: "blog",
            });
          });
        }
      });

      // Convert the map to the required format
      serviceGroups.forEach((services, title) => {
        // Find the correct item to get titleUrl
        const item = categoryServices.find((item) => item.title === title);
        if (item) {
          const servicesArray = Array.from(services.values());

          groupedServices[categoryTitle].push({
            title,
            titleUrl: item.titleUrl,
            mainCategoryTitleUrl: item.mainCategoryId.titleUrl,
            services: servicesArray,
          });
        }
      });

      // Update the services data state
      setServicesData((prevData) => ({
        ...prevData,
        ...groupedServices,
      }));
    } catch (error) {
      console.error(
        `Error fetching services for category ${categoryTitle}:`,
        error
      );
    }
  };

  const handleCategoryClick = async (category: string) => {
    setActiveCategory(category);

    // Check if we already have data for this category
    if (!servicesData[category] || servicesData[category].length === 0) {
      await getCategoryServices(category);
    }
  };

  useEffect(() => {
    getIndustries();
  }, []);

  useEffect(() => {
    // Add scroll event listener to track scroll position
    if (scrollContainerRef.current && scrollContainerRef.current.getElement) {
      const element = scrollContainerRef.current.getElement();
      element.addEventListener("scroll", checkScrollPosition);

      return () => {
        element.removeEventListener("scroll", checkScrollPosition);
      };
    }
  }, [categories]);

  // Function to get all services from all categories as a flat array
  const getAllServices = () => {
    if (!servicesData[activeCategory]) return [];

    // Flatten all services from all categories into a single array
    return servicesData[activeCategory].flatMap(
      (category) => category.services
    );
  };

  return (
    <div className={styles.bg}>
      <div className={styles.servicesContainer}>
        <nav className={styles.mainNavigation}>
          <div className={styles.navigationWrapper}>
            {showLeftArrow && (
              <button
                className={`${styles.arrowButton} ${styles.leftArrow}`}
                onClick={scrollLeft}
                aria-label="Scroll left"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}

            <ScrollContainer
              className={styles.scrollContainer}
              //@ts-ignore
              ref={scrollContainerRef}
            >
              <div className={styles.categoryList}>
                {categories.map((category, index) => (
                  <span
                    key={index}
                    className={`${styles.categoryItem} ${
                      activeCategory === category ? styles.active : ""
                    }`}
                    onClick={() => handleCategoryClick(category)}
                  >
                    {category}
                  </span>
                ))}
              </div>
            </ScrollContainer>

            {showRightArrow && (
              <button
                className={`${styles.arrowButton} ${styles.rightArrow}`}
                onClick={scrollRight}
                aria-label="Scroll right"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        </nav>

        <section className={styles.servicesSection}>
          <div className={styles.servicesList}>
            {getAllServices().map((service, serviceIndex) => (
              <a
                key={serviceIndex}
                href={service.url}
                className={`${styles.serviceItem} ${
                  service.type === "blog" ? styles.blogItem : ""
                }`}
                target="_blank"
                // rel="noopener noreferrer"
              >
                {service.name}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SeoFooter;

// import React, { useEffect, useState } from "react";
// import styles from "./SeoFooter.module.scss";
// import ScrollContainer from "react-indiana-drag-scroll";
// import axios from "axios";

// interface Industry {
//   _id: string;
//   title: string;
//   description: string;
//   createdAt: string;
//   updatedAt: string;
//   __v: number;
// }

// interface Tag {
//   _id: string;
//   title: string;
//   titleUrl: string;
// }

// interface PrimaryTagInfo {
//   heading: string;
//   titleUrl: string;
//   primaryTag: Tag;
// }

// interface ServiceTagCombinations {
//   service: Tag[];
//   primaryTags: PrimaryTagInfo[];
// }

// interface CategoryService {
//   _id: string;
//   title: string;
//   titleUrl: string;
//   mainCategoryId: {
//     _id: string;
//     title: string;
//     titleUrl: string;
//   };
//   serviceTagCombinations: ServiceTagCombinations;
// }

// interface ServiceGroup {
//   title: string;
//   titleUrl: string;
//   mainCategoryTitleUrl: string;
//   services: any[];
// }

// interface ServiceData {
//   [category: string]: ServiceGroup[];
// }

// const SeoFooter = () => {
//   const [categories, setCategories] = useState<string[]>([]);
//   const [activeCategory, setActiveCategory] = useState<string>("All");
//   const [servicesData, setServicesData] = useState<ServiceData>({});
//   const [loading, setLoading] = useState<boolean>(true);

//   // Fetch all industries (categories)
//   const getIndustries = async () => {
//     try {
//       const response = await axios.get(`${process.env.VITE_BASE_URL}/industry`);
//       const industries: Industry[] = response.data.data;

//       // Add "All" category as the first category
//       const categoryTitles = [
//         "All",
//         ...industries.map((industry) => industry.title),
//       ];
//       setCategories(categoryTitles);

//       // Fetch data for the "All" category
//       await getCategoryServices("All");

//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching industries:", error);
//       setLoading(false);
//     }
//   };

//   // Fetch services for a specific category
//   const getCategoryServices = async (categoryTitle: string) => {
//     const payload = {
//       title: categoryTitle,
//     };

//     try {
//       const response = await axios.post(
//         `${process.env.VITE_BASE_URL}/industry`,
//         payload
//       );

//       const categoryServices: CategoryService[] = response.data.data;

//       // Group services by their main category
//       const groupedServices: ServiceData = {};

//       // Initialize the category if it doesn't exist
//       if (!groupedServices[categoryTitle]) {
//         groupedServices[categoryTitle] = [];
//       }

//       // Create a map to group services by subcategory title
//       const serviceGroups = new Map<string, Map<string, any>>();

//       categoryServices.forEach((item) => {
//         const subcategoryTitle = item.title;
//         const subcategoryTitleUrl = item.titleUrl;
//         const mainCategoryTitleUrl = item.mainCategoryId.titleUrl;

//         // Initialize the map for this subcategory if it doesn't exist yet
//         if (!serviceGroups.has(subcategoryTitle)) {
//           serviceGroups.set(subcategoryTitle, new Map<string, any>());
//         }

//         // Add services from serviceTagCombinations
//         if (
//           item.serviceTagCombinations.service &&
//           item.serviceTagCombinations.service.length > 0
//         ) {
//           item.serviceTagCombinations.service.forEach((service) => {
//             const serviceUrl = `/service/${mainCategoryTitleUrl}/${subcategoryTitleUrl}/${service.titleUrl}`;
//             serviceGroups.get(subcategoryTitle)?.set(service.title, {
//               name: service.title,
//               url: serviceUrl,
//               type: "service",
//             });
//           });
//         }

//         // Add services from primaryTags if any
//         if (
//           item.serviceTagCombinations.primaryTags &&
//           item.serviceTagCombinations.primaryTags.length > 0
//         ) {
//           item.serviceTagCombinations.primaryTags.forEach((tagInfo) => {
//             const blogUrl = `/blog/${tagInfo.titleUrl}`;
//             serviceGroups.get(subcategoryTitle)?.set(tagInfo.primaryTag.title, {
//               name: tagInfo.primaryTag.title,
//               url: blogUrl,
//               type: "blog",
//             });
//           });
//         }
//       });

//       // Convert the map to the required format
//       serviceGroups.forEach((services, title) => {
//         // Find the correct item to get titleUrl
//         const item = categoryServices.find((item) => item.title === title);
//         if (item) {
//           const servicesArray = Array.from(services.values());

//           groupedServices[categoryTitle].push({
//             title,
//             titleUrl: item.titleUrl,
//             mainCategoryTitleUrl: item.mainCategoryId.titleUrl,
//             services: servicesArray,
//           });
//         }
//       });

//       // Update the services data state
//       setServicesData((prevData) => ({
//         ...prevData,
//         ...groupedServices,
//       }));
//     } catch (error) {
//       console.error(
//         `Error fetching services for category ${categoryTitle}:`,
//         error
//       );
//     }
//   };

//   const handleCategoryClick = async (category: string) => {
//     setActiveCategory(category);

//     // Check if we already have data for this category
//     if (!servicesData[category] || servicesData[category].length === 0) {
//       await getCategoryServices(category);
//     }
//   };

//   useEffect(() => {
//     getIndustries();
//   }, []);

//   return (
//     <div className={styles.bg}>
//       <div className={styles.servicesContainer}>
//         <nav className={styles.mainNavigation}>
//           <ScrollContainer className={styles.scrollContainer}>
//             <div className={styles.categoryList}>
//               {categories.map((category, index) => (
//                 <span
//                   key={index}
//                   className={`${styles.categoryItem} ${
//                     activeCategory === category ? styles.active : ""
//                   }`}
//                   onClick={() => handleCategoryClick(category)}
//                 >
//                   {category}
//                 </span>
//               ))}
//             </div>
//           </ScrollContainer>
//         </nav>

//         <section className={styles.servicesSection}>
//           {servicesData[activeCategory]?.map((category, index) => (
//             <span key={index} className={styles.serviceCategory}>
//               <div className={styles.servicesList}>
//                 <h2 className={styles.categoryTitle}>{category.title}</h2>
//                 {category.services.map((service, serviceIndex) => (
//                   <a
//                     key={serviceIndex}
//                     href={service.url}
//                     className={`${styles.serviceItem} ${
//                       service.type === "blog" ? styles.blogItem : ""
//                     }`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     {service.name}
//                   </a>
//                 ))}
//               </div>
//             </span>
//           ))}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default SeoFooter;
