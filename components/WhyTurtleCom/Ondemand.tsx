import React from "react";
import style from "./ondemand.module.scss";

const Ondemand = () => {
  const designCategories = [
    { name: "Logo Design", image: "/whyturtles/demand.png" },
    { name: "Packaging Design", image: "/whyturtles/demand.png" },
    { name: "Website Design", image: "/whyturtles/demand.png" },
    { name: "App Design", image: "/whyturtles/demand.png" },
    { name: "Infographics", image: "/whyturtles/demand.png" },
  ];

  const additionalCategories = [
    "Short-form videos",
    "Animated graphics",
    "Business cards",
    "Brand guidelines",
    "Character & Mascot",
    "Comic novels",
    "Tattoos",
    "Pullovers",
    "Greeting cards",
  ];

  return (
    <div className={style.maindiv}>
      <div className={style.containerdiv}>
        <div className={style.header}>
          <h1 className={style.title}>On-Demand Design Solutions</h1>
          <p className={style.subtitle}>
            Whether you need a single project or a dedicated design team,
            10turtle offers the flexibility to get professional designs across
            120+ categories.
          </p>
        </div>

        <div className={style.cardsContainer}>
          {designCategories.map((category, index) => (
            <div key={index} className={style.card}>
              <div className={style.imageContainer}>
                <img
                  src={category.image}
                  alt={category.name}
                  className={style.cardImage}
                />
              </div>
              <h3 className={style.cardTitle}>{category.name}</h3>
            </div>
          ))}
        </div>

        <div className={style.tagsContainer}>
          {additionalCategories.map((category, index) => (
            <button key={index} className={style.tag}>
              {category}
            </button>
          ))}
        </div>

        <div className={style.exploreButtonContainer}>
          <button className={style.exploreButton}>
            Explore 100+ more solutions
            <span className={style.arrowIcon}>
              <img src="/whyturtles/right.png" alt="right" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ondemand;
