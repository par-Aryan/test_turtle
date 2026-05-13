import React, { useEffect, useState } from "react";
import styles from "./MainCategoryPage.module.scss";
import { Link } from "@remix-run/react";
import convertToUrl from "utils/convertToUrl";
import MediaCarousel from "components/MediaCarosaul/MediaCarousel";

const MainCategoryPage = ({ data }: any) => {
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

  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }

  const [visibleItems, setVisibleItems] = useState(9); // Initially show 9 items
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false); // New state for description expansion

  const handleViewMore = () => {
    setVisibleItems((prev) => prev + 6); // Add 6 more items on each click
  };

  const toggleDescription = () => {
    setIsDescriptionExpanded(!isDescriptionExpanded);
  };
  useEffect(() => {
    setIsDescriptionExpanded(false); // Reset description expansion state on mount
  }, []);

  console.log("Data from loader:", data);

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
            alt: service?.title || "Service image",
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
          alt: service?.title || "Service image",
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
        alt: service?.title || "Service image",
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

  // Function to truncate text
  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const description =
    data?.mainCategory?.description ||
    "Explore our wide range of services to find the perfect fit for your needs.";
  const shouldShowToggle = description.length > 150;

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
            <Link to="/service">
              <p>
                <span>Service</span>
              </p>
            </Link>
            /
            <p>
              <span>{data?.mainCategory?.title || "Services"}</span>
            </p>
          </div>
          <h2 className={styles.title}>
            {data?.mainCategory?.title || "All Services"}
          </h2>
          <p className={styles.subtitle}>
            {shouldShowToggle && !isDescriptionExpanded
              ? truncateText(description)
              : description}

            {shouldShowToggle && (
              <span onClick={toggleDescription} className={styles.toggleButton}>
                {isDescriptionExpanded ? " See less" : " See more"}
              </span>
            )}
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {data &&
            data.subCategory.map((service: any) => {
              const mediaItems = convertServiceToMediaItems(service);
              return (
                <div key={service._id} className={styles.serviceCard}>
                  <Link
                    to={`/service/${data?.mainCategory?.titleUrl}/${service.titleUrl}`}
                    key={service._id}
                  >
                    <div className={styles.imageContainer}>
                      {/* <img
                      src={
                        `${process.env.PUBLIC_IMAGE_URL}/${service.bannerImage}` ||
                        "/whyturtle/demand.png"
                      }
                      alt={service.title}
                      className={styles.serviceImage}
                    /> */}
                      {service.bannerImage === "" &&
                      service.bannerVideo === "" &&
                      service.videoURL === "" ? (
                        <img
                          src={"/wibes.png"}
                          alt={service.title}
                          className={styles.serviceImage}
                        />
                      ) : (
                        mediaItems.length > 0 && (
                          <MediaCarousel mediaItems={mediaItems} />
                        )
                      )}
                    </div>

                    <div className={styles.serviceInfo}>
                      <h2 className={styles.serviceTitle}>
                        {service.title || "Service Gig"}
                      </h2>
                      {/* <p className={styles.serviceDescription}>
                        {service.description ||
                          "Get the perfect minimal & impactful logo design for your business."}
                      </p> */}
                    </div>
                  </Link>
                </div>
              );
            })}
        </div>
        {data?.subCategory?.length === visibleItems && (
          <div className={styles.viewMore}>
            <button onClick={handleViewMore}>View More</button>
          </div>
        )}

        <div className={styles.contentDiv}>
          <h2>{data?.mainCategory?.title || "Graphics & Design"}</h2>
          {/* <p className={styles.contentDivText}>
            {data?.mainCategory?.content ||
              "Explore our wide range of services to find the perfect fit for your needs."}
          </p> */}
          <div
            className={styles.contentDivText}
            id="editCon"
            dangerouslySetInnerHTML={{ __html: data?.mainCategory?.content }}
          />
        </div>
        <div className={styles.contentDiv}>
          <h2>
            You might be interested in{" "}
            {data?.mainCategory?.title || "Graphics & Design"}
          </h2>
          <div className={styles.contentDivTab}>
            {/* {[1, 2, 3, 4].map((val) => {
              return <p key={val}>Background Removal</p>;
            })} */}
            {data?.mainCategory?.serviceTag?.map((val: any) => {
              return (
                <Link
                  to={`/service/${data?.mainCategory?.titleUrl}/${val?.subCategoryId?.titleUrl}/${val?.titleUrl}`}
                  key={val._id}
                >
                  <p>{val.title}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default MainCategoryPage;
