import React, { useEffect, useState } from "react";
import styles from "./BlogSideSec.module.scss";
import axios from "axios";
import { Link } from "@remix-run/react";
import MediaCarousel from "components/MediaCarosaul/MediaCarousel";

const BlogSideSec = (blogData: any) => {
  // const [activeCategory, setActiveCategory] = useState("All Categories");
  console.log("Blog Data:", blogData.blogData);

  // const [popData, setPopData] = useState<any>([]);

  // const getPopularBlogs = async () => {
  //   try {
  //     const response = await axios.get(
  //       `${process.env.VITE_BASE_URL}/serviceBlog/populareServiceBlog`,
  //       {
  //         method: "GET",
  //       }
  //     );
  //     const data = await response.data;
  //     // console.log("Popular Blogs Data:", data);
  //     setPopData(data.data);
  //   } catch (error) {
  //     console.error("Error fetching popular blogs:", error);
  //   }
  // };

  // useEffect(() => {
  //   getPopularBlogs();
  // }, []);
  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }
  function convertServiceToMediaItems(service: any) {
    const mediaItems: any = [];

    // Handle videoURL as an array
    if (service.videoURL && Array.isArray(service.videoURL)) {
      // Loop through each video URL in the array
      service.videoURL.forEach((url: string, index: number) => {
        if (isMp4Video(url)) {
          mediaItems.push({
            id: `${service._id}-video-${index}`,
            type: "video",
            src: `${process.env.PUBLIC_IMAGE_URL}/${url}`,
            muted: false,
            loop: false,
            isFavorite: false,
          });
        } else {
          mediaItems.push({
            id: `${service._id}-img-${index}`,
            type: "image",
            src: `${process.env.PUBLIC_IMAGE_URL}/${url}`,
            alt: service.serviceId?.title || "Service image",
            isFavorite: false,
            muted: false,
          });
        }
      });
    }
    // Fallback for backward compatibility if videoURL is a string
    else if (service.videoURL && typeof service.videoURL === "string") {
      if (isMp4Video(service.videoURL)) {
        mediaItems.push({
          id: `${service._id}-video`,
          type: "video",
          src: `${process.env.PUBLIC_IMAGE_URL}/${service.videoURL}`,
          muted: false,
          loop: false,
          isFavorite: false,
        });
      } else {
        mediaItems.push({
          id: `${service._id}-img`,
          type: "image",
          src: `${process.env.PUBLIC_IMAGE_URL}/${service.videoURL}`,
          alt: service.serviceId?.title || "Service image",
          isFavorite: false,
          muted: false,
        });
      }
    }

    // Add banner image
    if (service.bannerImage) {
      mediaItems.push({
        id: `${service._id}-banner-img`,
        type: "image",
        src: `${process.env.PUBLIC_IMAGE_URL}/${service?.bannerImage}`,
        alt: service.serviceId?.title || "Service image",
        isFavorite: false,
        muted: false,
      });
    }

    // Add banner video
    if (service.bannerVideo) {
      mediaItems.push({
        id: `${service._id}-banner-video`,
        type: "video",
        src: `${process.env.PUBLIC_IMAGE_URL}/${service?.bannerVideo}`,
        muted: false,
        loop: false,
        isFavorite: false,
      });
    }

    return mediaItems;
  }
  return (
    <>
      <div className={styles.sidebar}>
        {/* <h3 className={styles.sidebarTitle}>Blogs category</h3>
        <ul className={styles.categoryList}>
          {mainCategories.map((category, index) => (
            <li
              key={index}
              className={`${styles.categoryItem} ${
                activeCategory === category ? styles.active : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </li>
          ))}
        </ul>
        <div className={styles.categorySelectContainer}>
          <select
            className={styles.categorySelect}
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
          >
            {mainCategories.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div> */}

        <h3 className={styles.sidebarTitle}>Popular Services</h3>
        {/* <ul className={styles.popularBlogsList}>
          {popData &&
            popData.length > 0 &&
            popData.slice(0, 10).map((blog: any, index: number) => (
              <Link to={`/blog/${blog.titleUrl}`} key={index}>
                <li className={styles.popularBlogItem}>{blog.heading}</li>
              </Link>
            ))}
        </ul> */}
        <div className={styles.servicesGrid}>
          {blogData &&
            blogData?.blogData?.recommendedGigs
              ?.slice(0, 3)
              .map((service: any) => {
                const serviceMediaItems = convertServiceToMediaItems(service);
                return (
                  <Link
                    to={`/service/${service?.subCategoryId?.mainCategoryId?.titleUrl}/${service?.subCategoryId?.titleUrl}/${service?.serviceId?.titleUrl}`}
                    key={service?._id}
                  >
                    <div className={styles.serviceCard}>
                      <div className={styles.imageContainer}>
                        {service?.bannerImage === "" &&
                        service?.bannerVideo === "" &&
                        service?.videoURL === "" ? (
                          <img
                            src={"/wibes.png"}
                            alt={service.title}
                            className={styles.serviceImage}
                          />
                        ) : (
                          serviceMediaItems.length > 0 && (
                            <MediaCarousel mediaItems={serviceMediaItems} />
                          )
                        )}
                      </div>
                      {/* <div className={styles.serviceInfo}>
                        <h2 className={styles.serviceTitle}>
                          {service?.serviceId?.title}
                        </h2>
                        <p className={styles.serviceDescription}>
                          {service?.description}
                        </p>
                      </div> */}
                      <div className={styles.serviceDetails}>
                        {/* <span className={styles.servicePrice}>
                          From ${service?.amount}
                        </span> */}
                        <h2 className={styles.serviceTitle}>
                          {service?.serviceId?.title}
                        </h2>
                        <div className={styles.serviceRating}>
                          <div className={styles.ratingDiv}>
                            <span className={styles.ratingValue}>
                              <img src="/service/rating.png" alt="rate" />
                            </span>
                            <span className={styles.ratingValue}>
                              {service?.serviceId?.averageRating}
                            </span>
                          </div>
                          <span className={styles.ratingReviews}>
                            ({service?.serviceId?.totalReviews})
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
        </div>
      </div>
    </>
  );
};

export default BlogSideSec;
