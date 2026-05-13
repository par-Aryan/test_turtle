import styles from "./Search.module.scss";
import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { Link, useLocation } from "@remix-run/react"; // Import useLocation
import MediaCarousel from "components/MediaCarosaul/MediaCarousel";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";

// Type definitions
interface Service {
  _id: string;
  bannerImage: string;
  serviceId: {
    _id: string;
    title: string;
    titleUrl: string;
    averageRating: number;
    totalReviews: number;
    mainCategoryId: {
      _id: string;
      title: string;
      titleUrl: string;
    };
  };
  subCategoryId: {
    _id: string;
    title: string;
    titleUrl: string;
  };
  description: string;
  amount: number;
}

interface Work {
  _id: string;
  caseStydyId: string;
  title: string;
  description: string;
  imageURL: string;
  titleUrl: string;
  videoURL: string;
  serviceId: string[];
}

interface SearchResponse {
  subCategory: Service[];
  work: Work[];
}

const Search = () => {
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [relatedServices, setRelatedServices] = useState<Service[]>([]);
  const [relatedWork, setRelatedWork] = useState<Work[]>([]);
  const [activeTab, setActiveTab] = useState<"services" | "works">("services");
  const inputRef = useRef<HTMLInputElement>(null);
  const location = useLocation(); // Get location to access URL query params

  // Function to perform search
  const performSearch = useCallback((query: string) => {
    if (query.trim() === "") return;

    setLoading(true);
    axios
      .get<SearchResponse>(
        `${process.env.VITE_BASE_URL}/search?title=${encodeURIComponent(
          query,
        )}`,
      )
      .then((response) => {
        setRelatedServices(response.data.subCategory);
        setRelatedWork(response.data.work);
      })
      .catch((error) => {
        console.error("Error fetching search results:", error);
        setRelatedServices([]);
        setRelatedWork([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Check for query parameter when component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }

    // Get query parameter from URL
    const params = new URLSearchParams(location.search);
    const queryParam = params.get("query");

    if (queryParam) {
      setSearchInput(queryParam);
      performSearch(queryParam);
    }
  }, [location.search, performSearch]);

  // Debounce the search to avoid too many API calls when typing
  useEffect(() => {
    const timerId = setTimeout(() => {
      if (searchInput.trim() !== "") {
        performSearch(searchInput);
      }
    }, 500);

    return () => clearTimeout(timerId);
  }, [searchInput, performSearch]);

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

  const getMediaItemsFromWork = (project: any) => {
    const items: any[] = [];

    const imageURL = project.imageURL || "";
    const videoURL = project.videoURL || "";

    const isVideo = imageURL.endsWith(".mp4");

    // 1. imageURL is VIDEO
    if (isVideo) {
      items.push({
        type: "video",
        src: `${process.env.PUBLIC_IMAGE_URL}/${imageURL}`,
      });
    }

    // 2. imageURL is IMAGE
    else if (imageURL) {
      items.push({
        type: "image",
        src: `${process.env.PUBLIC_IMAGE_URL}/${imageURL}`,
      });

      // also check videoURL
      if (videoURL) {
        items.push({
          type: "video",
          src: videoURL,
        });
      }
    }

    // 3. fallback
    if (items.length === 0) {
      items.push({
        type: "image",
        src: "/wibes.png",
      });
    }

    return items;
  };

  return (
    <div className={styles.main}>
      <h1 style={{ display: "none" }}>Search - 10turtle</h1>
      <div className={styles.searchPageContainer}>
        <div className={styles.headerSection}>
          <div className={styles.mainHeading}>
            <Link to='/'>
              <div className={styles.mainLogo}>
                <img src='/logo.svg' alt='Logo' />
              </div>
            </Link>
            <div className={styles.closeIcon}>
              <Link to='/'>
                <img src='/search/close.png' alt='Close' />
              </Link>
            </div>
          </div>

          <div className={styles.searchSection}>
            <div className={styles.inputSection}>
              <input
                type='text'
                placeholder='Find work by client, type, location, year'
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                ref={inputRef}
              />
              <p>Search</p>
            </div>
          </div>
        </div>

        {/* Rest of the component remains unchanged */}
        {/* Tabs Section */}
        <div className={styles.searchTabs}>
          <div
            className={`${styles.searchTab} ${
              activeTab === "services" ? styles.activeTab : ""
            }`}
            onClick={() => setActiveTab("services")}>
            Services
          </div>
          <div
            className={`${styles.searchTab} ${
              activeTab === "works" ? styles.activeTab : ""
            }`}
            onClick={() => setActiveTab("works")}>
            Works
          </div>
        </div>

        {/* Services Section */}
        {activeTab === "services" && (
          <div className={styles.searchServicesContainer}>
            <div className={styles.servicesGrid}>
              {loading ? (
                <p className={styles.loadingText}>Loading...</p>
              ) : relatedServices.length > 0 ? (
                relatedServices.map((service: any) => {
                  const mediaItems = convertServiceToMediaItems(service);
                  return (
                    <Link
                      to={`/service/${service?.serviceId?.mainCategoryId?.titleUrl}/${service?.subCategoryId?.titleUrl}/${service?.serviceId?.titleUrl}`}
                      key={service._id}
                      target='_blank'>
                      <div className={styles.serviceCard}>
                        <div className={styles.imageContainer}>
                          {service.bannerImage === "" &&
                          service.bannerVideo === "" &&
                          service.videoURL === "" ? (
                            <img
                              src={"/wibes.png"}
                              alt={service.serviceId.title}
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
                            {service.serviceId.title}
                          </h2>
                          <p className={styles.serviceDescription}>
                            {service.description}
                          </p>

                          {/* <div className={styles.serviceDetails}>
                            <span className={styles.servicePrice}>
                              From ${service.amount}
                            </span>
                            <div className={styles.serviceRating}>
                              <div className={styles.ratingDiv}>
                                <span className={styles.ratingValue}>
                                  <img src="/service/rating.png" alt="rate" />
                                </span>
                                <span className={styles.ratingValue}>
                                  {service.serviceId.averageRating}
                                </span>
                              </div>
                              <span className={styles.ratingReviews}>
                                ({service.serviceId.totalReviews})
                              </span>
                            </div>
                          </div> */}
                        </div>
                      </div>
                    </Link>
                  );
                })
              ) : (
                <p className={styles.loadingText}>
                  {searchInput.trim() === ""
                    ? "Start typing to search services"
                    : "No services found"}
                </p>
              )}
            </div>
            {relatedServices.length > 0 && (
              <div className={styles.footerContainer}>
                <Link to='/service' target='_blank'>
                  <button className={styles.exploreBtn}>
                    View More Services
                  </button>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Works Section */}
        {activeTab === "works" && (
          <div className={styles.searchResultContainer}>
            <div className={styles.mainResults}>
              {loading ? (
                <p className={styles.loadingText}>Loading...</p>
              ) : relatedWork.length > 0 ? (
                relatedWork.map((project) => (
                  <Link
                    key={project._id}
                    to={`/work/${project.titleUrl}`}
                    target='_blank'>
                    <div className={styles.resultCard}>
                      <div className={styles.cardHead}>
                        <div className={styles.cardImg}>
                          {(() => {
                            const mediaItems = getMediaItemsFromWork(project);

                            return mediaItems.length > 0 ? (
                              <MediaCarousel mediaItems={mediaItems} />
                            ) : (
                              <img
                                src='/wibes.png'
                                alt={project.title}
                                className={styles.sideImage}
                              />
                            );
                          })()}
                        </div>
                      </div>
                      <div className={styles.cardFoot}>
                        <div className={styles.cardName}>
                          <h4>{project.title}</h4>
                        </div>
                        <div className={styles.cardDes}>
                          <p>{project.description}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className={styles.loadingText}>
                  {searchInput.trim() === ""
                    ? "Start typing to search works"
                    : "No works found"}
                </p>
              )}
            </div>
            {relatedWork.length > 0 && (
              <div className={styles.footerContainer}>
                <Link to='/work' target='_blank'>
                  <button className={styles.exploreBtn}>View More Works</button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
