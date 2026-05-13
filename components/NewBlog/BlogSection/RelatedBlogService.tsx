import React from "react";
import styles from "./RelatedBlogService.module.scss";
import { Link } from "@remix-run/react";
import MediaCarousel from "components/MediaCarosaul/MediaCarousel";
const services = [
  {
    id: 1,
    title: "Logo Design",
    description:
      "Get the perfect minimal & impactful logo design for your business.",
    price: "From $5,688",
    rating: 4.8,
    reviews: 199,
    image: "/whyturtle/demand.png",
  },
  {
    id: 2,
    title: "Packaging Design",
    description:
      "Get the perfect minimal & impactful logo design for your business.",
    price: "From $5,688",
    rating: 4.5,
    reviews: 108,
    image: "/whyturtle/demand.png",
  },
  {
    id: 3,
    title: "Advertisements",
    description:
      "Get the perfect minimal & impactful logo design for your business.",
    price: "Fixed $3,520",
    rating: 4.5,
    reviews: 168,
    image: "/whyturtle/demand.png",
  },
];

const RelatedBlogService = ({ blogData }: any) => {
  // console.log("blogData", blogData);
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
      {/* <div className={styles.borderTop}></div> */}

      {blogData?.recommendedGigs && (
        <div className={styles.container}>
          <div className={styles.header}>
            <p className={styles.title}>Related Service</p>

            {/* <button>View More</button> */}
          </div>

          <div className={styles.servicesGrid}>
            {blogData &&
              blogData?.recommendedGigs?.slice(0, 3).map((service: any) => {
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
                      <div className={styles.serviceInfo}>
                        <h2 className={styles.serviceTitle}>
                          {service?.serviceId?.title}
                        </h2>
                        <p className={styles.serviceDescription}>
                          {service?.description}
                        </p>
                      </div>
                      <div className={styles.serviceDetails}>
                        <span className={styles.servicePrice}>
                          From ${service?.amount}
                        </span>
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
      )}

      {/* <div className={styles.borderBottom}></div> */}
    </>
  );
};

export default RelatedBlogService;
