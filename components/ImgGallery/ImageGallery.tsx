import React, { useEffect, useState, useRef, useCallback } from "react";
import styles from "./ImageGallery.module.scss";
import axios from "axios";
import { Link } from "@remix-run/react";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";

const transformGalleryData = (data: any, groupSize = 5) => {
  const result = [];
  for (let i = 0; i < data.length; i += groupSize) {
    const group = data.slice(i, i + groupSize);
    const mainImage = group[0];
    const sideImages = group.slice(1).map((item: any) => ({
      static: item.static,
      gif: item.hovergif,
      title: item.title,
      hoverVideo: item.hoverVideo,
      caseStydyId: item.caseStydyId,
      url: item.url,
      titleUrl: item.titleUrl,
      thumbUrl: item?.thumbUrl || null,
      id: item.id,
    }));
    result.push({
      mainImage: mainImage.static,
      mainImageGif: mainImage.hovergif,
      sideImages,
      title: mainImage.title,
      hoverVideo: mainImage.hoverVideo,
      caseStydyId: mainImage.caseStydyId,
      id: mainImage.id,
      url: mainImage.url,
      titleUrl: mainImage.titleUrl,
      thumbUrl: mainImage?.thumbUrl || null,
    });
  }
  return result;
};

const ImageGallery = () => {
  const [hoveredImages, setHoveredImages] = useState<any>({});
  const [playingVideos, setPlayingVideos] = useState<any>({});
  const [galleryData, setGalleryData] = useState<any>([]);
  const videoRefs = useRef<any>({});
  const [videoProgress, setVideoProgress] = useState<{ [key: string]: number }>(
    {},
  );
  const [videoCurrentTimes, setVideoCurrentTimes] = useState<{
    [key: string]: number;
  }>({});

  const handleMouseEnter = useCallback(
    (id: string) => {
      setHoveredImages((prev: any) => ({ ...prev, [id]: true }));
      const v: HTMLVideoElement | undefined = videoRefs.current[id];
      if (v) {
        if (videoCurrentTimes[id]) {
          v.currentTime = videoCurrentTimes[id];
        }
        // Ensure play starts smoothly
        v.play().catch(() => {});
      }
    },
    [videoCurrentTimes],
  );

  const handleMouseLeave = useCallback((id: string) => {
    const v: HTMLVideoElement | undefined = videoRefs.current[id];
    if (v) {
      setVideoCurrentTimes((prev) => ({ ...prev, [id]: v.currentTime }));
      v.pause();
    }
    setTimeout(() => {
      setHoveredImages((prev: any) => ({ ...prev, [id]: false }));
    }, 100);
  }, []);

  const togglePlay = useCallback((e: React.MouseEvent, videoId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const video: HTMLVideoElement | undefined = videoRefs.current[videoId];
    if (!video) return;
    if (!video.paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, []);

  // Use React handlers instead of addEventListener to avoid leaks
  const onPlay = useCallback((videoId: string) => {
    setPlayingVideos((prev: any) =>
      prev[videoId] === true ? prev : { ...prev, [videoId]: true },
    );
  }, []);

  const onPause = useCallback((videoId: string) => {
    setPlayingVideos((prev: any) =>
      prev[videoId] === false ? prev : { ...prev, [videoId]: false },
    );
  }, []);

  const onTimeUpdate = useCallback((videoId: string) => {
    const v: HTMLVideoElement | undefined = videoRefs.current[videoId];
    if (v && v.duration) {
      const progress = (v.currentTime / v.duration) * 100;
      setVideoProgress((prev) => {
        const rounded = Math.round(progress * 10) / 10; // damp tiny changes
        if (prev[videoId] === rounded) return prev;
        return { ...prev, [videoId]: rounded };
      });
    }
  }, []);

  const handleVideoRef = useCallback(
    (videoId: string, el: HTMLVideoElement | null) => {
      if (el) {
        videoRefs.current[videoId] = el;
      } else {
        // cleanup when unmounts
        delete videoRefs.current[videoId];
      }
    },
    [],
  );

  const GetData = useCallback(async () => {
    try {
      const [response, response2, response1] = await Promise.all([
        axios.get(
          `${process.env.VITE_BASE_URL}/category/home/Mobile Application`,
        ),
        axios.get(`${process.env.VITE_BASE_URL}/category/home/Website Design`),
        axios.get(`${process.env.VITE_BASE_URL}/category/home/Graphics Design`),
      ]);

      const mapItem = (val: any) => ({
        static: `${process.env.PUBLIC_IMAGE_URL}/${val.imageURL}`,
        hovergif: val.videoURL
          ? `${process.env.PUBLIC_IMAGE_URL}/${val.videoURL}`
          : null,
        hoverVideo: val.videoURL
          ? `${process.env.PUBLIC_IMAGE_URL}/${val.videoURL}`
          : null,
        thumbUrl: val.thumbUrl
          ? `${process.env.PUBLIC_IMAGE_URL}/${val.thumbUrl}`
          : null,
        title: val.title,
        titleUrl: val.titleUrl,
        id: val._id,
        caseStydyId: val.caseStydyId,
        url: val.url,
      });

      const temp = response.data.slice(0, 2).map(mapItem);
      const temp2 = response2.data.slice(0, 3).map(mapItem);
      const temp1 = response1.data.slice(0, 10).map(mapItem);

      setGalleryData(transformGalleryData([...temp2, ...temp, ...temp1]));
    } catch (error) {
      console.error("Error fetching AboutUs:", error);
    }
  }, []);

  useEffect(() => {
    GetData();
  }, [GetData]);

  const ringLen = 2 * Math.PI * 18;

  return (
    <>
      <div className={styles.galleryMainDiv}>
        <div className={styles.galleryContainerDiv}>
          <div className={styles.gallerySubDiv}>
            {galleryData.slice(0, 6).map((item: any, index: number) => (
              <div key={index}>
                <h3 className={styles.mainHeading}>
                  {index === 0
                    ? "Website / E-commerce"
                    : index === 1
                    ? "Graphics Design"
                    : "Motion Graphics"}
                </h3>

                <div
                  className={`${styles.gallerySection} ${
                    index % 2 === 1 ? styles.reversed : ""
                  }`}
                >
                  {/* Left Side - Main Image */}
                  <Link
                    to={
                      item?.caseStydyId === "Graphics"
                        ? `/graphics/${item.url}`
                        : `/work/${item.titleUrl}`
                    }
                    target="_blank"
                  >
                    <div className={styles.galleryLeftDiv}>
                      <div
                        className={styles.galleryMainImage}
                        onMouseEnter={() => {
                          if (item.hoverVideo) {
                            handleMouseEnter(`main-${item.id}`);
                          }
                        }}
                        onMouseLeave={() => {
                          if (item.hoverVideo) {
                            handleMouseLeave(`main-${item.id}`);
                          }
                        }}
                      >
                        {hoveredImages[`main-${item.id}`] ? (
                          <div className={styles.videoContainer}>
                            <video
                              ref={(el) =>
                                handleVideoRef(`main-${item.id}`, el)
                              }
                              autoPlay
                              playsInline
                              preload="none"
                              poster={
                                item.thumbUrl ? item.thumbUrl : item.mainImage
                              }
                              muted
                              loop
                              className={styles.mainVideo}
                              style={{
                                backgroundImage: `url(${item.mainImage})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                              }}
                              onPlay={() => onPlay(`main-${item.id}`)}
                              onPause={() => onPause(`main-${item.id}`)}
                              onTimeUpdate={() =>
                                onTimeUpdate(`main-${item.id}`)
                              }
                            >
                              <source src={item.hoverVideo} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>

                            <div className={styles.videoControls}>
                              <div className={styles.playButtonContainer}>
                                <svg
                                  className={styles.progressRing}
                                  width="40"
                                  height="40"
                                  viewBox="0 0 40 40"
                                >
                                  <circle
                                    cx="20"
                                    cy="20"
                                    r="18"
                                    fill="none"
                                    stroke="rgba(0, 0, 0, 0.5)"
                                    strokeWidth="4"
                                  />
                                  <circle
                                    cx="20"
                                    cy="20"
                                    r="18"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    strokeDasharray={`${ringLen}`}
                                    strokeDashoffset={`${
                                      ringLen *
                                      (1 -
                                        (videoProgress[`main-${item.id}`] ||
                                          0) /
                                          100)
                                    }`}
                                    transform="rotate(-90 20 20)"
                                    style={{
                                      transition:
                                        "stroke-dashoffset 0.15s linear",
                                    }}
                                  />
                                </svg>
                                <button
                                  className={styles.controlButton}
                                  onClick={(e) =>
                                    togglePlay(e, `main-${item.id}`)
                                  }
                                  aria-label={
                                    playingVideos[`main-${item.id}`]
                                      ? "Pause"
                                      : "Play"
                                  }
                                >
                                  {playingVideos[`main-${item.id}`] ? (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className={styles.controlIcon}
                                      viewBox="0 0 20 20"
                                      fill="currentColor"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                  ) : (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className={styles.controlIcon}
                                      viewBox="0 0 20 20"
                                      fill="currentColor"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className={styles.videoContainer}>
                            <BlurhashImage
                              src={item.mainImage}
                              alt={`${item.title}-10turtle` || "Carousel image"}
                              className={styles.mainImage}
                              blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["}
                            />
                            <div className={styles.videoControls}>
                              <div className={styles.playButtonContainer}>
                                <svg
                                  className={styles.progressRing}
                                  width="40"
                                  height="40"
                                  viewBox="0 0 40 40"
                                >
                                  <circle
                                    cx="20"
                                    cy="20"
                                    r="18"
                                    fill="none"
                                    stroke="rgba(0, 0, 0, 0.5)"
                                    strokeWidth="4"
                                  />
                                  <circle
                                    cx="20"
                                    cy="20"
                                    r="18"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    strokeDasharray={`${ringLen}`}
                                    strokeDashoffset={`${
                                      ringLen *
                                      (1 -
                                        (videoProgress[`main-${item.id}`] ||
                                          0) /
                                          100)
                                    }`}
                                    transform="rotate(-90 20 20)"
                                    style={{
                                      transition:
                                        "stroke-dashoffset 0.15s linear",
                                    }}
                                  />
                                </svg>
                                <button
                                  className={styles.controlButton}
                                  onClick={(e) =>
                                    togglePlay(e, `main-${item.id}`)
                                  }
                                  aria-label={
                                    playingVideos[`main-${item.id}`]
                                      ? "Pause"
                                      : "Play"
                                  }
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className={styles.controlIcon}
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <p>{item.title}</p>
                    </div>
                  </Link>

                  {/* Right Side - Side Images */}
                  <div className={styles.galleryRightDiv}>
                    <div className={styles.galleryRightUpDiv}>
                      {item.sideImages
                        .slice(0, 2)
                        .map((img: any, imgIndex: number) => {
                          const vidId = `side-${item.id}-${imgIndex}`;
                          return (
                            <Link
                              to={
                                img?.caseStydyId === "Graphics"
                                  ? `/graphics/${img.url}`
                                  : `/work/${img.titleUrl}` // FIX: use the side image titleUrl
                              }
                              key={vidId}
                              target="_blank"
                            >
                              <div className={styles.galleryImageDiv}>
                                <div
                                  className={styles.galleryImage}
                                  onMouseEnter={() => {
                                    if (img.hoverVideo) handleMouseEnter(vidId);
                                  }}
                                  onMouseLeave={() => {
                                    if (img.hoverVideo) handleMouseLeave(vidId);
                                  }}
                                >
                                  {hoveredImages[vidId] ? (
                                    <div className={styles.videoContainer}>
                                      <video
                                        ref={(el) => handleVideoRef(vidId, el)}
                                        autoPlay
                                        playsInline
                                        preload="none"
                                        poster={
                                          img.thumbUrl
                                            ? img.thumbUrl
                                            : img.static
                                        }
                                        muted
                                        loop
                                        className={styles.mainVideo}
                                        style={{
                                          backgroundImage: `url(${img.static})`,
                                          backgroundSize: "cover",
                                          backgroundPosition: "center",
                                        }}
                                        onPlay={() => onPlay(vidId)}
                                        onPause={() => onPause(vidId)}
                                        onTimeUpdate={() => onTimeUpdate(vidId)}
                                      >
                                        <source
                                          src={img.hoverVideo}
                                          type="video/mp4"
                                        />
                                        Your browser does not support the video
                                        tag.
                                      </video>
                                      <div className={styles.videoControls}>
                                        <div
                                          className={styles.playButtonContainer}
                                        >
                                          <svg
                                            className={styles.progressRing}
                                            width="40"
                                            height="40"
                                            viewBox="0 0 40 40"
                                          >
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="rgba(0, 0, 0, 0.5)"
                                              strokeWidth="4"
                                            />
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="white"
                                              strokeWidth="4"
                                              strokeLinecap="round"
                                              strokeDasharray={`${ringLen}`}
                                              strokeDashoffset={`${
                                                ringLen *
                                                (1 -
                                                  (videoProgress[vidId] || 0) /
                                                    100)
                                              }`}
                                              transform="rotate(-90 20 20)"
                                              style={{
                                                transition:
                                                  "stroke-dashoffset 0.15s linear",
                                              }}
                                            />
                                          </svg>
                                          <button
                                            className={styles.controlButton}
                                            onClick={(e) =>
                                              togglePlay(e, vidId)
                                            } // FIX: correct id
                                            aria-label={
                                              playingVideos[vidId]
                                                ? "Pause"
                                                : "Play"
                                            }
                                          >
                                            {playingVideos[vidId] ? (
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className={styles.controlIcon}
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                            ) : (
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className={styles.controlIcon}
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                            )}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className={styles.videoContainer}>
                                      <BlurhashImage
                                        src={img.static}
                                        alt={`${img.title} ${imgIndex + 1}`}
                                        className={styles.sideImage}
                                        blurhash={
                                          "L88XFE~pb^IBxvxut6Rk004on4x["
                                        }
                                      />
                                      <div className={styles.videoControls}>
                                        <div
                                          className={styles.playButtonContainer}
                                        >
                                          <svg
                                            className={styles.progressRing}
                                            width="40"
                                            height="40"
                                            viewBox="0 0 40 40"
                                          >
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="rgba(0, 0, 0, 0.5)"
                                              strokeWidth="4"
                                            />
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="white"
                                              strokeWidth="4"
                                              strokeLinecap="round"
                                              strokeDasharray={`${ringLen}`}
                                              strokeDashoffset={`${
                                                ringLen *
                                                (1 -
                                                  (videoProgress[vidId] || 0) /
                                                    100)
                                              }`}
                                              transform="rotate(-90 20 20)"
                                              style={{
                                                transition:
                                                  "stroke-dashoffset 0.15s linear",
                                              }}
                                            />
                                          </svg>
                                          <button
                                            className={styles.controlButton}
                                            onClick={(e) =>
                                              togglePlay(e, vidId)
                                            } // FIX: correct id
                                            aria-label={
                                              playingVideos[vidId]
                                                ? "Pause"
                                                : "Play"
                                            }
                                          >
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              className={styles.controlIcon}
                                              viewBox="0 0 20 20"
                                              fill="currentColor"
                                            >
                                              <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                                clipRule="evenodd"
                                              />
                                            </svg>
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                                <p>{img.title}</p>
                              </div>
                            </Link>
                          );
                        })}
                    </div>

                    <div className={styles.galleryRightBtmDiv}>
                      {item.sideImages
                        .slice(2, 4)
                        .map((img: any, idx: number) => {
                          const imgIndex = idx + 2;
                          const vidId = `side-${item.id}-${imgIndex}`;
                          return (
                            <Link
                              to={
                                img?.caseStydyId === "Graphics"
                                  ? `/graphics/${img.url}`
                                  : `/work/${img.titleUrl}` // FIX: use side image titleUrl
                              }
                              key={vidId}
                              target="_blank"
                            >
                              <div className={styles.galleryImageDiv}>
                                <div
                                  className={styles.galleryImage}
                                  onMouseEnter={() => {
                                    if (img.hoverVideo) handleMouseEnter(vidId);
                                  }}
                                  onMouseLeave={() => {
                                    if (img.hoverVideo) handleMouseLeave(vidId);
                                  }}
                                >
                                  {hoveredImages[vidId] ? (
                                    <div className={styles.videoContainer}>
                                      <video
                                        ref={(el) => handleVideoRef(vidId, el)}
                                        autoPlay
                                        playsInline
                                        preload="none"
                                        poster={
                                          img.thumbUrl
                                            ? img.thumbUrl
                                            : img.static
                                        }
                                        muted
                                        loop
                                        className={styles.mainVideo}
                                        width={"100%"}
                                        style={{
                                          backgroundImage: `url(${img.static})`,
                                          backgroundSize: "cover",
                                          backgroundPosition: "center",
                                        }}
                                        onPlay={() => onPlay(vidId)}
                                        onPause={() => onPause(vidId)}
                                        onTimeUpdate={() => onTimeUpdate(vidId)}
                                      >
                                        <source
                                          src={img.hoverVideo}
                                          type="video/mp4"
                                        />
                                        Your browser does not support the video
                                        tag.
                                      </video>
                                      <div className={styles.videoControls}>
                                        <div
                                          className={styles.playButtonContainer}
                                        >
                                          <svg
                                            className={styles.progressRing}
                                            width="40"
                                            height="40"
                                            viewBox="0 0 40 40"
                                          >
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="rgba(0, 0, 0, 0.5)"
                                              strokeWidth="4"
                                            />
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="white"
                                              strokeWidth="4"
                                              strokeLinecap="round"
                                              strokeDasharray={`${ringLen}`}
                                              strokeDashoffset={`${
                                                ringLen *
                                                (1 -
                                                  (videoProgress[vidId] || 0) /
                                                    100)
                                              }`}
                                              transform="rotate(-90 20 20)"
                                              style={{
                                                transition:
                                                  "stroke-dashoffset 0.15s linear",
                                              }}
                                            />
                                          </svg>
                                          <button
                                            className={styles.controlButton}
                                            onClick={(e) =>
                                              togglePlay(e, vidId)
                                            } // FIX: correct id
                                            aria-label={
                                              playingVideos[vidId]
                                                ? "Pause"
                                                : "Play"
                                            }
                                          >
                                            {playingVideos[vidId] ? (
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className={styles.controlIcon}
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                            ) : (
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className={styles.controlIcon}
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                            )}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className={styles.videoContainer}>
                                      <BlurhashImage
                                        src={img.static}
                                        alt={`${img.title} ${imgIndex + 1}`}
                                        className={styles.sideImage}
                                        blurhash={
                                          "L88XFE~pb^IBxvxut6Rk004on4x["
                                        }
                                      />
                                      <div className={styles.videoControls}>
                                        <div
                                          className={styles.playButtonContainer}
                                        >
                                          <svg
                                            className={styles.progressRing}
                                            width="40"
                                            height="40"
                                            viewBox="0 0 40 40"
                                          >
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="rgba(0, 0, 0, 0.5)"
                                              strokeWidth="4"
                                            />
                                            <circle
                                              cx="20"
                                              cy="20"
                                              r="18"
                                              fill="none"
                                              stroke="white"
                                              strokeWidth="4"
                                              strokeLinecap="round"
                                              strokeDasharray={`${ringLen}`}
                                              strokeDashoffset={`${
                                                ringLen *
                                                (1 -
                                                  (videoProgress[vidId] || 0) /
                                                    100)
                                              }`}
                                              transform="rotate(-90 20 20)"
                                              style={{
                                                transition:
                                                  "stroke-dashoffset 0.15s linear",
                                              }}
                                            />
                                          </svg>
                                          <button
                                            className={styles.controlButton}
                                            onClick={(e) =>
                                              togglePlay(e, vidId)
                                            } // FIX: correct id
                                            aria-label={
                                              playingVideos[vidId]
                                                ? "Pause"
                                                : "Play"
                                            }
                                          >
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              className={styles.controlIcon}
                                              viewBox="0 0 20 20"
                                              fill="currentColor"
                                            >
                                              <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                                clipRule="evenodd"
                                              />
                                            </svg>
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                                <p>{img.title}</p>
                              </div>
                            </Link>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.exploreProjectsDiv}>
            <Link to="/work">
              <button className={styles.exploreBtn}>
                Explore all projects
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImageGallery;
