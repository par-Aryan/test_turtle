import React, { useState } from "react";
import styles from "./Work.module.scss";
import graphicsData from "../../data/graphicspagedata.json";
import { Link } from "@remix-run/react";

const graphicsProjects = [
  {
    id: 1,
    imgSrc: "/wibes.png",
    title: "Brand Identity Design",
    alt: "brand design",
    category: "Graphics",
  },
  {
    id: 2,
    imgSrc: "/wibes.png",
    title: "Logo Collection",
    alt: "logo collection",
    category: "Graphics",
  },
  {
    id: 3,
    imgSrc: "/wibes.png",
    title: "Poster Design",
    alt: "poster design",
    category: "Graphics",
  },
  {
    id: 4,
    imgSrc: "/wibes.png",
    title: "Social Media Graphics",
    alt: "social media",
    category: "Graphics",
  },
];

const GraphicWork = () => {
  // console.log(graphicsData);

  const [hoveredImages, setHoveredImages] = useState<any>({});
  const handleMouseEnter = (id: any) => {
    setHoveredImages((prev: any) => ({
      ...prev,
      [id]: true,
    }));
  };

  const handleMouseLeave = (id: any) => {
    setHoveredImages((prev: any) => ({
      ...prev,
      [id]: false,
    }));
  };
  return (
    <>
      <div className={styles.projectsDiv}>
        {graphicsData.data.map((val: any) => (
          <Link to={`/graphics/${val.id}`} key={val._id}>
            <a target="_blank">
              <div
                key={val._id}
                className={styles.project}
                onMouseEnter={() => {
                  if (val.hoverVideo) {
                    handleMouseEnter(`main-${val.id}`);
                  }
                }}
                onMouseLeave={() => {
                  if (val.hoverVideo) {
                    handleMouseLeave(`main-${val.id}`);
                  }
                }}
              >
                {/* <img src={val.mainImage} alt={val.mainTitle} /> */}

                <div className={styles.heightDiv}>
                  {hoveredImages[`main-${val.id}`] ? (
                    <video
                      autoPlay
                      muted
                      loop
                      className={styles.mainVideo}
                      width="100%"
                    >
                      <source src={val.hoverVideo} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img src={val.mainImage} alt="10turtle mainimage" />
                  )}
                </div>
                <h3>{val.mainTitle}</h3>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </>
  );
};

export default GraphicWork;
