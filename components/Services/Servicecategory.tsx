import React, { useState } from "react";
import styles from "./servicecategory.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import { Link } from "@remix-run/react";
import convertToUrl from "utils/convertToUrl";
import MediaCarousel from "components/MediaCarosaul/MediaCarousel";
import axios from "axios";
import Cookies from "js-cookie";
import { createPortal } from "react-dom";
import Login from "components/Login/Login";
import toast from "react-hot-toast";

const Servicecategory = ({ gigData }: any) => {
  // State to manage wishlist status for each service
  const [wishlistStates, setWishlistStates] = useState<{
    [key: string]: boolean;
  }>({});
  const [isLogin, setIsLogin] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false); // New state for description expansion
  const toggleDescription = () => {
    setIsDescriptionExpanded(!isDescriptionExpanded);
  };
  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const description =
    gigData?.subCategoryId?.description ||
    "Explore our wide range of services to find the perfect fit for your needs.";
  const shouldShowToggle = description.length > 150;

  // Function to convert a single service to media items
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

  // Function to handle wishlist toggle
  const handleWishlistToggle = async (
    serviceId: string,
    currentWishlistStatus: boolean
  ) => {
    const token = localStorage.getItem("auth-token");

    try {
      // Determine which endpoint to use based on current wishlist status
      const endpoint = currentWishlistStatus
        ? `${process.env.VITE_BASE_URL}/wishlist/remove` // If already wishlisted, remove it
        : `${process.env.VITE_BASE_URL}/wishlist/add`; // If not wishlisted, add it

      const response = await axios.post(
        endpoint,
        {
          service: serviceId,
        },
        {
          headers: {
            Authorization: token ? `${token}` : "",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        // Update local state to toggle wishlist status
        setWishlistStates((prev) => ({
          ...prev,
          [serviceId]: !currentWishlistStatus,
        }));

        // You can also handle the response data if needed
        toast.success(
          currentWishlistStatus ? "Removed from wishlist" : "Added to wishlist",
          {
            duration: 4000,

            // Custom Icon
            icon: currentWishlistStatus ? "❌" : "✅",

            // Aria
            ariaProps: {
              role: "status",
              "aria-live": "polite",
            },

            // Additional Configuration
            removeDelay: 1000,
          }
        );
        // console.log(
        //   currentWishlistStatus
        //     ? "Removed from wishlist:"
        //     : "Added to wishlist:",
        //   response.data
        // );
      } else {
        console.error("Failed to update wishlist");
        toast.error("Something went wrong");
        // Handle error - show toast notification or alert
      }
    } catch (error) {
      console.error("Error updating wishlist:", error);
      // Handle error - show toast notification or alert
    }
  };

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
            <Link
              to={`/service/${gigData?.subCategoryId?.mainCategoryId?.titleUrl}`}
            >
              <p>
                <span>
                  {gigData?.subCategoryId?.mainCategoryId?.title ||
                    "Graphics & Design"}
                </span>
              </p>
            </Link>
          </div>
          <h1 className={styles.title}>
            {gigData?.subCategoryId?.title || "Logo Design"}
          </h1>
          {/* <p className={styles.subtitle}>
            {gigData?.subCategoryId?.description ||
              "Graphics & Design at IDTUTIE – Unique, timeless, and impactful logos that define your brand's identity."}
          </p> */}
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

        {/* <nav>
        <ScrollContainer className={styles.scrollContainer}>
          <div className={styles.tagsContainer}>
            {servicesCategories.map((category: any, index: number) => (
              <span key={index} className={styles.tag}>
                {category}
              </span>
            ))}
          </div>
        </ScrollContainer>
      </nav> */}

        <div className={styles.servicesGrid}>
          {gigData &&
            gigData?.service?.length > 0 &&
            gigData?.service?.map((service: any) => {
              // Create media items specific to this service
              const serviceMediaItems = convertServiceToMediaItems(service);
              // Get current wishlist status (from state or original data)
              const isWishlisted =
                wishlistStates[service.serviceId._id] !== undefined
                  ? wishlistStates[service.serviceId._id]
                  : service.isWishlist;

              return (
                <div className={styles.serviceCard} key={service?._id}>
                  <Link
                    to={`/service/${gigData?.subCategoryId?.mainCategoryId?.titleUrl}/${gigData?.subCategoryId?.titleUrl}/${service?.serviceId?.titleUrl}`}
                    key={service?._id}
                  >
                    <div className={styles.imageContainer}>
                      {service.bannerImage === "" &&
                      service.bannerVideo === "" &&
                      service.videoURL === "" ? (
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

                    <div className={styles.serviceWish}>
                      <h2 className={styles.serviceTitle}>
                        {service?.serviceId?.title || "10turtle Service Gig"}
                      </h2>
                      <span
                        style={{
                          display: "flex",
                          gap: "5px",
                          alignItems: "center",
                        }}
                      >
                        {isWishlisted === false ? (
                          <img
                            src="/heart.svg"
                            alt="wishlist"
                            className={styles.serviceWishImg}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              // const isLoggedIn =
                              //   Cookies.get("isLoggedIn") || "false";

                              // if (isLoggedIn !== "true") {
                              //   setIsLogin(true);
                              //   return;
                              // } else {
                              handleWishlistToggle(
                                service.serviceId._id,
                                isWishlisted
                              );
                              // }
                            }}
                            style={{ cursor: "pointer" }}
                          />
                        ) : (
                          <img
                            src="/fillheart.svg"
                            alt="wishlist"
                            className={styles.serviceWishImg}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              // const isLoggedIn =
                              //   Cookies.get("isLoggedIn") || "false";

                              // if (isLoggedIn !== "true") {
                              //   setIsLogin(true);
                              //   return;
                              // } else {
                              handleWishlistToggle(
                                service.serviceId._id,
                                isWishlisted
                              );
                              // }
                            }}
                            style={{ cursor: "pointer" }}
                          />
                        )}
                        <div className={styles.serviceRating}>
                          <div className={styles.ratingDiv}>
                            {/* <span className={styles.ratingValue}> */}
                            <img src="/service/rating.png" alt="rate" />
                            {/* </span> */}
                            <span className={styles.ratingValue}>
                              {/* {service?.serviceId?.averageRating || 0} */}
                              {parseFloat(
                                service?.serviceId?.averageRating.toFixed(1)
                              ) || 0}
                            </span>
                          </div>
                          <span className={styles.ratingReviews}>
                            ({service?.serviceId?.totalReviews || 0})
                          </span>
                        </div>
                      </span>
                    </div>
                    {/* <p className={styles.serviceDescription}>
                      {service?.description || "10turtle"}
                    </p> */}

                    {/* <div className={styles.serviceDetails}>
                      <span className={styles.servicePrice}>
                        From $ {service?.amount || 0}
                      </span>
                     
                      <div className={styles.serviceRating}>
                        <div className={styles.ratingDiv}>
                          <img src="/service/rating.png" alt="rate" />
                          <span className={styles.ratingValue}>
                            {parseFloat(
                              service?.serviceId?.averageRating.toFixed(1)
                            ) || 0}
                          </span>
                        </div>
                        <span className={styles.ratingReviews}>
                          ({service?.serviceId?.totalReviews || 0})
                        </span>
                      </div>
                    </div> */}
                  </Link>
                </div>
              );
            })}
        </div>
        {gigData && gigData.service.length === 0 && (
          <div className={styles.noData}>
            <p>No Gig available</p>
          </div>
        )}
        {gigData?.subCategoryId?.content && (
          <div className={styles.contentDiv}>
            {/* <h2>{gigData?.subCategoryId?.mainCategory?.title || "Graphics & Design"}</h2> */}
            <div
              className={styles.contentDivText}
              id="editCon"
              dangerouslySetInnerHTML={{
                __html: gigData?.subCategoryId?.content,
              }}
            />
          </div>
        )}
      </div>
      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!
        )}
    </>
  );
};

export default Servicecategory;

// import React from "react";
// import styles from "./servicecategory.module.scss";

// const Servicecategory = () => {
//   const services = [
//     {
//       id: 1,
//       title: "Logo Design",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.8,
//       reviews: 199,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 2,
//       title: "Packaging Design",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.5,
//       reviews: 108,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 3,
//       title: "Advertisements",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "Fixed $3,520",
//       rating: 4.5,
//       reviews: 168,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 4,
//       title: "Branding",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.9,
//       reviews: 120,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 5,
//       title: "Books & Magazines",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.5,
//       reviews: 140,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 6,
//       title: "Illustrations",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.5,
//       reviews: 150,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 7,
//       title: "Merch",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.5,
//       reviews: 130,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 8,
//       title: "Marketing",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.5,
//       reviews: 140,
//       image: "/whyturtle/demand.png",
//     },
//     {
//       id: 9,
//       title: "Print & Promotion",
//       description:
//         "Get the perfect minimal & impactful logo design for your business.",
//       price: "From $5,688",
//       rating: 4.5,
//       reviews: 120,
//       image: "/whyturtle/demand.png",
//     },
//   ];

//   const servicesCategories = [
//     "Logo Design",
//     "Packaging Design",
//     "Advertisements",
//     "Branding",
//     "Books & Magazines",
//     "Illustrations",
//     "Merch",
//     "Marketing",
//     "Print & Promotion",
//     "Social media",
//     "Menu Design",
//   ];

//   return (
//     <div className={styles.container}>
//       <div className={styles.header}>
//         <div className={styles.breadcrumb}>
//           <p>
//             <span>
//               <img src="/service/home.png" alt="home" />
//             </span>
//           </p>
//           /
//           <p>
//             <span>Services</span>
//           </p>
//         </div>
//         <h1 className={styles.title}>Graphics & Design</h1>
//         <p className={styles.subtitle}>
//           Graphics & Design at IDTUTIE – Unique, timeless, and impactful logos
//           that define your brand's identity.
//         </p>
//       </div>

//       <div className={styles.tagsContainer}>
//         {servicesCategories.map((category: any, index: number) => (
//           <button key={index} className={styles.tag}>
//             {category}
//           </button>
//         ))}
//       </div>

//       <div className={styles.servicesGrid}>
//         {services.map((service) => (
//           <div key={service.id} className={styles.serviceCard}>
//             <div className={styles.imageContainer}>
//               <img
//                 src={service.image}
//                 alt={service.title}
//                 className={styles.serviceImage}
//               />
//             </div>

//             <div className={styles.serviceInfo}>
//               <h2 className={styles.serviceTitle}>{service.title}</h2>
//               <p className={styles.serviceDescription}>{service.description}</p>

//               <div className={styles.serviceDetails}>
//                 <span className={styles.servicePrice}>{service.price}</span>
//                 <div className={styles.serviceRating}>
//                   <div className={styles.ratingDiv}>
//                     <span className={styles.ratingValue}>
//                       <img src="/service/rating.png" alt="rate" />
//                     </span>
//                     <span className={styles.ratingValue}>{service.rating}</span>
//                   </div>
//                   <span className={styles.ratingReviews}>
//                     ({service.reviews})
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Servicecategory;
