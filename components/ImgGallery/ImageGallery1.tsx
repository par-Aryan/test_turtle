import React, { useEffect, useState } from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import styles from "./ImageGallery.module.scss";

const galleryData = [
  {
    id: 1,
    name: "iFLYTEK Shopify Store",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g1.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 2,
    name: "Tech Device",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g2.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 3,
    name: "Elba",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g3.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 4,
    name: "Nature",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g4.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 5,
    name: "Razorpay",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g5.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 6,
    name: "La Manga",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g6.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 7,
    name: "Leaf Design",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g7.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 8,
    name: "Cap",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g8.png",
    hoverImage: "/images/hover.gif",
  },
  {
    id: 9,
    name: "Abstract",
    hoverText: "iFLYTEK Shopify Store",
    normalImage: "/images/g9.png",
    hoverImage: "/images/hover.gif",
  },
];

const ImageGallery1 = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [gutter, setGutter] = useState("50px");

  useEffect(() => {
    const updateGutter = () => {
      if (window.innerWidth <= 525) {
        setGutter("20px");
      } else if (window.innerWidth <= 600) {
        setGutter("20px");
      } else if (window.innerWidth <= 768) {
        setGutter("30px");
      } else if (window.innerWidth <= 1024) {
        setGutter("40px");
      } else if (window.innerWidth <= 1266) {
        setGutter("30px");
      } else {
        setGutter("50px");
      }
    };

    updateGutter();

    window.addEventListener("resize", updateGutter);

    return () => window.removeEventListener("resize", updateGutter);
  }, []);

  return (
    <div className={styles.galleryMainDiv}>
      <div className={styles.galleryContainerDiv}>
        <div className={styles.gallerySubDiv}>
          <ResponsiveMasonry
            columnsCountBreakPoints={{ 500: 1, 750: 2, 1024: 3 }}
          >
            <Masonry gutter={gutter}>
              {galleryData &&
                galleryData.map((item) => {
                  return (
                    <>
                      <div
                        key={item.id}
                        className={styles.imageContainer}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        <img
                          src={
                            hoveredId === item.id
                              ? item.hoverImage
                              : item.normalImage
                          }
                          alt={item.name}
                          className={styles.image}
                          //   className={`${styles.image} ${
                          //     hoveredId === item.id ? styles.hovered : ""
                          //   }`}
                        />
                        <div className={styles.description}>
                          <h4>{item.name}</h4>
                          <div className={styles.overlay}>
                            <p className={styles.imageName}>{item.name}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      </div>
    </div>
  );
};

export default ImageGallery1;
