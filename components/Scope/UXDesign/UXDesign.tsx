import React, { useEffect, useRef, useState } from "react";
import styles from "./UXDesign.module.scss";
import data from "../../../data/scopeData.json"; // Adjust the path as needed
import { Link } from "@remix-run/react";

function UXDesign({ name, searchValue }: { name: string; searchValue: any }) {
  const [newData, setNewData] = useState<any>(data);
  const [filteredData, setFilteredData] = useState<any>(data);
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const offset = 110; // Set the offset in pixels, adjust as necessary

  useEffect(() => {
    if (name === "All") {
      window.scrollTo({
        top: 0,
      });
    }
    if (name && categoryRefs.current[name] && name !== "All") {
      const element = categoryRefs.current[name];
      if (element) {
        const rect = element.getBoundingClientRect();
        const topPosition = rect.top + window.pageYOffset - offset;
        window.scrollTo({
          top: topPosition,
          behavior: "smooth",
        });
      }
    } else {
      console.log("No ref found for name:", name);
    }
  }, [name]);

  useEffect(() => {
    if (searchValue) {
      const filtered = Object.keys(newData).reduce((acc: any, category) => {
        const filteredItems = newData[category].filter(
          (item: any) =>
            item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
            item.description.toLowerCase().includes(searchValue.toLowerCase())
        );
        if (filteredItems.length > 0) {
          acc[category] = filteredItems;
        }
        return acc;
      }, {});
      setFilteredData(filtered);
    } else {
      setFilteredData(data); // Reset to original data if search is empty
    }
  }, [searchValue]);

  return (
    <div className={styles.main}>
      {Object.keys(filteredData).map((category) => (
        <div
          key={category}
          ref={(el) => (categoryRefs.current[category] = el)}
          className={styles.mainCon}
        >
          <div className={styles.heading}>
            <h2>{category.replace("All", " UX Design")}</h2>
          </div>
          <div className={styles.cards_container}>
            {filteredData[category]?.map((item: any, index: number) => (
              <div className={styles.card} key={index}>
                <Link to={`/scope/${item.url}`}>
                  <a className={styles.flex}>
                    <div className={styles.cardHead}>
                      {item.averageTurnaround ? (
                        <div className={styles.head}>
                          <p>{item.averageTurnaround}</p>
                        </div>
                      ) : null}
                      <div className={styles.body}>
                        <h3>{item.title}</h3>
                        <span>{item.description}</span>
                      </div>
                    </div>
                    <div className={styles.footer}>
                      <div className={styles.foot_heading}>
                        <p>Platform</p>
                      </div>
                      <div className={styles.platform_content}>
                        {item.platforms.map((platform: any, idx: number) => (
                          <div key={idx} className={styles.platform}>
                            <img src={platform.image} alt={platform.name} />
                            <p>{platform.name}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </a>
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default UXDesign;
