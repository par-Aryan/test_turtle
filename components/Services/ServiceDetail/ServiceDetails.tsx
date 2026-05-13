import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import styles from "./servicedetails.module.scss";
import Rightdetails from "./Rightdetails";
import RelatedService from "./Relatedservice";
import Recentlyviewed from "./Recentlyviewed";
// import Message from "./Message";
import Mainrelatedservice from "./Mainrelatedservice";
import { IoClose } from "react-icons/io5";
import { FaPlay, FaPause, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import MobileRightDetail from "./MobileRightDetail";
import Faqservice from "./Faqservice";
import ProjectWorkflow from "./Projectworkflow";
import Ratereview from "./Ratereview";
import axios from "axios";
import CaseStudyPopup from "../CaseStudyPopup/CaseStudyPopup";
import BlurhashImage1 from "components/BlurhashImage/BlurhashImage1";
import { Link } from "@remix-run/react";
const Rating = lazy(() =>
  import("react-simple-star-rating").then((module) => ({
    default: module.Rating,
  })),
);

function ClientOnly({ children, fallback = null }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? children : fallback;
}

const ServiceDetails = ({ gigDataDetail }: any) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [queekview, setQueekView] = useState(false);
  const opendivRef = useRef<any>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [manualControl, setManualControl] = useState(false);
  const [chatRoomId, setChatRoomId] = useState<any>(null);
  const [lastMessage, setLastMessage] = useState<string | null>(null);

  // Use videoURL data from gigDataDetail or fallback to empty array if not available
  const videoURLData = gigDataDetail?.videoURL || [];

  // Check if videoURL data exists and has items
  const hasVideoURLItems = videoURLData && videoURLData.length > 0;

  // const GetChatRoom = async () => {
  //   try {
  //     const token = localStorage.getItem("auth-token");

  //     const response = await axios.post(
  //       `${process.env.VITE_BASE_URL}/chatRoom`,
  //       {
  //         serviceId: "67e78302d686f29f780ca84f",
  //       },
  //       {
  //         headers: {
  //           Authorization: `${token}`,
  //         },
  //       }
  //     );
  //     setChatRoomId(response.data.data._id);
  //     setLastMessage(response.data.data.lastMessage);
  //   } catch (error) {
  //     console.error("Error fetching chatRoomId:", error);
  //   }
  // };

  // const toggleMessage = () => {
  //   setIsMessageOpen(!isMessageOpen);
  //   GetChatRoom();
  // };

  useEffect(() => {
    const handler = (e: any) => {
      if (opendivRef.current && !opendivRef.current.contains(e.target)) {
        setQueekView(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  const togglePlay = (e: any) => {
    e.stopPropagation();
    setManualControl(true);

    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: any) => {
    e.stopPropagation();

    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current && !manualControl) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current && !manualControl) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Fullscreen function
  const toggleFullScreen = () => {
    const videoElement: any = videoRef.current;

    if (videoElement) {
      if (videoElement.requestFullscreen) {
        videoElement.requestFullscreen();
      } else if (videoElement.mozRequestFullScreen) {
        // Firefox
        videoElement.mozRequestFullScreen();
      } else if (videoElement.webkitRequestFullscreen) {
        // Chrome, Safari, Opera
        videoElement.webkitRequestFullscreen();
      } else if (videoElement.msRequestFullscreen) {
        // IE/Edge
        videoElement.msRequestFullscreen();
      }
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;

      videoRef.current.play().catch((error) => {
        console.log("Video autoplay prevented:", error);
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  }, [selectedImage]);

  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }

  return (
    <>
      {/* {isMessageOpen ? (
        <div
          className={styles.newmessageBox}
          onClick={() => {
            setIsMessageOpen(false);
          }}
        >
          <img src="/service/msgClose.png" alt="" />
        </div>
      ) : (
        <div className={styles.messageBox} onClick={toggleMessage}>
          <img src="/service/msg.png" alt="" />
        </div>
      )}

      {isMessageOpen && chatRoomId && (
        <div className={styles.messagePopupOverlay}>
          <Message onClose={() => setIsMessageOpen(false)} />
        </div>
      )} */}
      <div className={styles.maincontainer}>
        <div className={styles.subcontainer}>
          <div className={styles.container}>
            {/* Breadcrumbs */}
            <div className={styles.breadcrumbs}>
              <a href="/" className={styles.homeLink}>
                <img
                  src="/service/home.png"
                  alt="Home"
                  className={styles.homeIcon}
                />
              </a>{" "}
              <span className={styles.separator}>/</span>
              {""}
              <a
                href={`/service/${gigDataDetail?.subCategoryId?.mainCategoryId?.titleUrl}`}
                className={styles.breadcrumbLink}
              >
                {gigDataDetail?.subCategoryId?.mainCategoryId?.title ||
                  "Website Development"}
              </a>{" "}
              <span className={styles.separator}>/</span>{" "}
              <a
                href={`/service/${gigDataDetail?.subCategoryId?.mainCategoryId?.titleUrl}/${gigDataDetail?.subCategoryId?.titleUrl}`}
                className={styles.breadcrumbLink}
              >
                {gigDataDetail.subCategoryId?.title || "Website Development"}
              </a>{" "}
              <span className={styles.separator}>/</span>
              <a href="#" className={styles.breadcrumbLink}>
                {gigDataDetail.serviceId?.title || "Website Development"}
              </a>
            </div>

            <div className={styles.contentWrapper}>
              {/* Left Section */}
              <div className={styles.leftSection}>
                <h1 className={styles.title}>
                  {gigDataDetail.description ||
                    "I will do wordpress website design with responsive all devices"}
                </h1>

                <div className={styles.ratingSection}>
                  {/* <div className={styles.mainonlineBadge}>
                    <img src="/service/online.png" alt="active" />
                    <span className={styles.onlineBadge}>Online</span>
                  </div> */}
                  <div className={styles.stars}>
                    <Suspense fallback={<div>Loading Rating...</div>}>
                      <Rating
                        initialValue={
                          gigDataDetail?.serviceId?.averageRating || 5
                        }
                        size={30}
                        fillColor="#000"
                        readonly
                        allowFraction={true} // Enable fractional ratings
                      />
                    </Suspense>
                  </div>
                  <span className={styles.ratingNumber}>
                    {gigDataDetail?.serviceId?.averageRating || "5"}
                  </span>
                  <span className={styles.reviewCount}>
                    ({gigDataDetail?.serviceId?.totalReviews || "100"} Reviews)
                  </span>
                  <Link
                    to="https://www.g2.com/products/10turtle/reviews"
                    target="_blank"
                    className={styles.g2ReviewLink}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="elv-w-4 elv-h-4 elv-shrink-0"
                    >
                      <circle cx="10" cy="10" r="6" fill="white"></circle>
                      <path
                        d="M8.9375 13L13.8958 8.0625L12.8333 7L8.9375 10.875L7.16667 9.125L6.10417 10.1875L8.9375 13ZM10 18C8.90278 18 7.86806 17.7917 6.89583 17.375C5.92361 16.9583 5.07292 16.3854 4.34375 15.6562C3.61458 14.9271 3.04167 14.0764 2.625 13.1042C2.20833 12.1319 2 11.0972 2 10C2 8.88889 2.20833 7.85069 2.625 6.88542C3.04167 5.92014 3.61458 5.07292 4.34375 4.34375C5.07292 3.61458 5.92361 3.04167 6.89583 2.625C7.86806 2.20833 8.90278 2 10 2C11.1111 2 12.1493 2.20833 13.1146 2.625C14.0799 3.04167 14.9271 3.61458 15.6562 4.34375C16.3854 5.07292 16.9583 5.92014 17.375 6.88542C17.7917 7.85069 18 8.88889 18 10C18 11.0972 17.7917 12.1319 17.375 13.1042C16.9583 14.0764 16.3854 14.9271 15.6562 15.6562C14.9271 16.3854 14.0799 16.9583 13.1146 17.375C12.1493 17.7917 11.1111 18 10 18Z"
                        fill="#1FA896"
                      ></path>
                    </svg>
                    <span>Claimed G2 reviews are authentic and verified.</span>
                  </Link>
                </div>

                {/* Main Image Gallery */}
                <div className={styles.gallery}>
                  {hasVideoURLItems ? (
                    <>
                      <div className={styles.inBtnContainer}>
                        {!isMp4Video(videoURLData[selectedImage]?.url) ? (
                          <p></p>
                        ) : (
                          <button onClick={toggleFullScreen}>
                            Full Screen
                            <img src="/service/screen.png" alt="screen" />
                          </button>
                        )}
                        <button onClick={() => setQueekView(!queekview)}>
                          Case Study{" "}
                          <img src="/service/screenarrow.png" alt="arrow" />
                        </button>
                      </div>
                      <div
                        className={styles.mainImageContainer}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        {!isMp4Video(videoURLData[selectedImage]?.url) ? (
                          <BlurhashImage1
                            className={styles.mainImage}
                            src={`${process.env.PUBLIC_IMAGE_URL}/${videoURLData[selectedImage]?.url}`}
                            alt={
                              gigDataDetail?.serviceId?.alt ||
                              gigDataDetail?.serviceId?.title ||
                              "10turtle"
                            }
                            blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["} // Default blurhash or from your API
                          />
                        ) : (
                          <>
                            <video
                              ref={videoRef}
                              className={styles.mainImage}
                              src={
                                `${process.env.PUBLIC_IMAGE_URL}/${videoURLData[selectedImage]?.url}` ||
                                "https://10turtle.sgp1.cdn.digitaloceanspaces.com/video/Tobiaseberlein.mp4"
                              }
                              loop
                              playsInline
                              controlsList="nodownload"
                            ></video>
                            <div
                              className={`${styles.videoControls} ${styles.visible}`}
                            >
                              <button
                                className={styles.controlButton}
                                onClick={togglePlay}
                              >
                                {isPlaying ? <FaPause /> : <FaPlay />}
                              </button>
                              <button
                                className={styles.controlButton}
                                onClick={toggleMute}
                              >
                                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Thumbnail Navigation */}
                      <div className={styles.thumbnailsContainer}>
                        {videoURLData.map((item: any, index: number) => (
                          <div
                            key={index}
                            className={`${styles.thumbnail} ${
                              selectedImage === index ? styles.active : ""
                            }`}
                            onClick={() => setSelectedImage(index)}
                            onMouseEnter={() => setSelectedImage(index)}
                          >
                            {isMp4Video(item.url) ? (
                              <video
                                src={`${process.env.PUBLIC_IMAGE_URL}/${item.url}`}
                                muted
                                playsInline
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  padding: "4px",
                                  borderRadius: "10px",
                                }}
                              />
                            ) : (
                              <img
                                src={`${process.env.PUBLIC_IMAGE_URL}/${item.url}`}
                                alt={
                                  gigDataDetail?.serviceId?.alt ||
                                  gigDataDetail?.serviceId?.title ||
                                  `Thumbnail ${index}`
                                }
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  ) : gigDataDetail?.tmpBanner?.length > 0 ? (
                    <>
                      <div
                        className={styles.mainImageContainer}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        {gigDataDetail?.tmpBanner[selectedImage]?.videoUrl ? (
                          <>
                            <video
                              ref={videoRef}
                              className={styles.mainImage}
                              src={
                                `${process.env.PUBLIC_IMAGE_URL}/${gigDataDetail?.tmpBanner[selectedImage]?.videoUrl}` ||
                                "https://10turtle.sgp1.cdn.digitaloceanspaces.com/video/Tobiaseberlein.mp4"
                              }
                              loop
                              playsInline
                              poster="/thumb.png"
                              controlsList="nodownload"
                            ></video>
                            <div
                              className={`${styles.videoControls} ${styles.visible}`}
                            >
                              <button
                                className={styles.controlButton}
                                onClick={togglePlay}
                              >
                                {isPlaying ? <FaPause /> : <FaPlay />}
                              </button>
                              <button
                                className={styles.controlButton}
                                onClick={toggleMute}
                              >
                                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                              </button>
                            </div>
                          </>
                        ) : (
                          <BlurhashImage1
                            className={styles.mainImage}
                            src={`${process.env.PUBLIC_IMAGE_URL}/${gigDataDetail?.tmpBanner[selectedImage]?.imgUrl}`}
                            alt={
                              gigDataDetail?.serviceId?.alt ||
                              gigDataDetail?.serviceId?.title ||
                              "10turtle"
                            }
                            blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["} // Default blurhash or from your API
                          />
                        )}
                      </div>
                      {/* Thumbnail Navigation */}
                      <div className={styles.thumbnailsContainer}>
                        {gigDataDetail?.tmpBanner?.map(
                          (item: any, index: number) => (
                            <div
                              key={item._id}
                              className={`${styles.thumbnail} ${
                                selectedImage === index ? styles.active : ""
                              }`}
                              onClick={() => setSelectedImage(index)}
                              onMouseEnter={() => setSelectedImage(index)}
                            >
                              <BlurhashImage1
                                src={`${process.env.PUBLIC_IMAGE_URL}/${item.imgUrl}`}
                                alt={
                                  gigDataDetail?.serviceId?.alt ||
                                  gigDataDetail?.serviceId?.title ||
                                  `Thumbnail ${index}`
                                }
                                className={styles.mainImagerr}
                                blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["} // Default blurhash or from your API
                              />
                            </div>
                          ),
                        )}
                      </div>
                    </>
                  ) : null}
                </div>
                <MobileRightDetail gigDataDetail={gigDataDetail} />
                <ClientOnly>
                  <Mainrelatedservice gigDataDetail={gigDataDetail} />
                </ClientOnly>
                <Faqservice gigDataDetail={gigDataDetail} />
                {/* <ProjectWorkflow /> */}
                <Ratereview gigDataDetail={gigDataDetail} />
              </div>

              <Rightdetails gigDataDetail={gigDataDetail} />
            </div>
            {gigDataDetail && gigDataDetail?.recommendedGigs?.length !== 0 && (
              <RelatedService gigDataDetail={gigDataDetail} />
            )}
            {/* <Recentlyviewed /> */}
          </div>
        </div>
      </div>

      {queekview && hasVideoURLItems && (
        <CaseStudyPopup
          setQueekView={setQueekView}
          opendivRef={opendivRef}
          caseStydyId={videoURLData[selectedImage]?.titleUrl}
        />
      )}
    </>
  );
};

export default ServiceDetails;
