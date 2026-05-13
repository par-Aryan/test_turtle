import { useEffect, useState } from "react";
import styles from "./SitemapCom.module.scss";
import axios from "axios";

const SitemapCom = () => {
  const [data, setData] = useState<any>([]);

  const getData = async (categoryTitle: any = "All") => {
    try {
      const payload = {
        title: "All",
      };
      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/industry`,
        payload,
      );
      const data = response.data;
      const categoryServices: any[] = response.data.data;
      // Group services by their main category
      const groupedServices: any = {};

      // Initialize the category if it doesn't exist
      if (!groupedServices[categoryTitle]) {
        groupedServices[categoryTitle] = [];
      }

      // Create a map to group services by subcategory title
      const serviceGroups = new Map<string, Map<string, any>>();

      categoryServices.forEach((item, i) => {
        const subcategoryTitle = item.title;
        const subcategoryTitle1 = item.title;
        const subcategoryTitleUrl1 = item.titleUrl;
        const mainCategoryTitleUrl1 = item.mainCategoryId.titleUrl;

        // Initialize the map for this subcategory if it doesn't exist yet
        if (!serviceGroups.has(subcategoryTitle1)) {
          serviceGroups.set(subcategoryTitle1, new Map<string, any>());
        }

        // Add services from serviceTagCombinations
        if (
          item.serviceTagCombinations.service &&
          item.serviceTagCombinations.service.length > 0
        ) {
          item.serviceTagCombinations.service.forEach((service: any) => {
            const serviceUrl = `/service/${mainCategoryTitleUrl1}/${subcategoryTitleUrl1}/${service.titleUrl}`;
            serviceGroups.get(subcategoryTitle1)?.set(service.title, {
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
          item.serviceTagCombinations.primaryTags.forEach((tagInfo: any) => {
            const blogUrl = `/blog/${tagInfo.titleUrl}`;
            serviceGroups.get(subcategoryTitle)?.set(tagInfo.primaryTag.title, {
              name: tagInfo.primaryTag.title,
              url: blogUrl,
              type: "blog",
            });
          });
        }
      });
      // console.log("categoryServices", categoryServices);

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
      setData((prevData: any) => ({
        ...prevData,
        ...groupedServices,
      }));
      // setData(temp);

      console.log("about dataaa", response.data);
    } catch (error) {
      console.error("Error fetching AboutUs:", error);
    }
  };
  const features = [
    { title: "Home", url: "/" },
    { title: "Scope - 10turtle", url: "/scope" },
    { title: "Work - 10turtle", url: "/work" },
    { title: "About - 10turtle", url: "/about" },
    { title: "Pricing - 10turtle", url: "/pricing" },
    { title: "Contact - 10turtle", url: "/contact" },
    { title: "Terms & Conditions - 10turtle", url: "/terms-and-conditions" },
    { title: "Privacy Policy - 10turtle", url: "/privacy-policy" },
    { title: "Cookie Policy - 10turtle", url: "/cookie-policy" },
  ];

  useEffect(() => {
    getData();
  }, []);
  const getAllServices = () => {
    if (!data["All"]) return [];

    // Flatten all services from all categories into a single array
    return data["All"].flatMap((category: any) => category.services);
  };

  return (
    <div className={styles.siteMap}>
      <h1 className={styles.mainTitle}>
        10turtle - Design | Develope | Digitize A Global Brand Agency Site Map
      </h1>

      <div className={styles.columns}>
        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Resources</h2>
          <ul className={styles.linkList}>
            {features.map((feature, index) => (
              <li key={index}>
                <a href={feature.url}>{feature.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {getAllServices().length > 0 && (
        <div className={styles.successStories}>
          <h2 className={styles.columnTitle}>Our Services</h2>
          <ul className={styles.linkList}>
            {getAllServices().map((story: any, index: number) => (
              <li key={index}>
                <a href={story.url}>{story.name}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* {data.length > 0 && (
        <div className={styles.successStories}>
          <h2 className={styles.columnTitle}>Customers Success Stories</h2>
          <ul className={styles.linkList}>
            {data?.map((story: any, index: number) => (
              <li key={index}>
                <a href={story.url}>{story.title}</a>
              </li>
            ))}
          </ul>
        </div>
      )} */}
    </div>
  );
};

export default SitemapCom;
