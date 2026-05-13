import React, { useState, useRef, useEffect, useMemo } from "react";
import styles from "./MediaCarousel.module.scss";
import { decode } from "blurhash";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";

// Global cache for poster URLs to avoid re-fetching across component instances
const posterCache = new Map<string, string>();

// Global mute state - shared across all MediaCarousel instances
let globalMuteState = true;
const muteStateListeners = new Set<(muted: boolean) => void>();

// Function to update global mute state and notify all components
const setGlobalMuteState = (muted: boolean) => {
  globalMuteState = muted;
  muteStateListeners.forEach((listener) => listener(muted));
};

// Function to subscribe to global mute state changes
const subscribeToMuteState = (listener: (muted: boolean) => void) => {
  muteStateListeners.add(listener);
  return () => muteStateListeners.delete(listener);
};

const MediaCarousel = ({ mediaItems }: any) => {
  // Shuffle function (Fisher-Yates algorithm)
  const shuffleArray = (array: any) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Shuffle mediaItems once when component mounts or mediaItems change
  const shuffledMediaItems = useMemo(
    () => shuffleArray(mediaItems || []),
    [mediaItems]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Use global mute state instead of local state
  const [isMuted, setIsMuted] = useState(globalMuteState);

  const [videoProgress, setVideoProgress] = useState(0);
  const videoRef = useRef<any>(null);
  const sliderRef = useRef<any>(null);
  const currentItem = shuffledMediaItems[currentIndex];

  // Subscribe to global mute state changes
  useEffect(() => {
    const unsubscribe = subscribeToMuteState((muted: boolean) => {
      setIsMuted(muted);
      // Update current video's mute state immediately
      if (currentItem?.type === "video" && videoRef.current) {
        videoRef.current.muted = muted;
      }
    });

    return () => {
      unsubscribe();
    };
  }, [currentItem]);

  // Initialize poster URLs with cache and fallback
  const [posterUrls, setPosterUrls] = useState<Record<string, string>>(() => {
    const initialUrls: Record<string, string> = {};
    shuffledMediaItems.forEach((item: any) => {
      if (item.type === "video") {
        const cachedUrl = posterCache.get(item.src);
        if (cachedUrl) {
          initialUrls[item.src] = cachedUrl;
        } else {
          // Optimistic URL generation
          const thumbUrl = item.src
            .replace("/images/", "/thumbnail/")
            .replace("/case-study/", "/thumbnail/")
            .replace(".mp4", ".png");
          initialUrls[item.src] = thumbUrl;
        }
      }
    });
    return initialUrls;
  });

  // Validate poster URLs in the background
  useEffect(() => {
    const validatePosters = async () => {
      const updates: Record<string, string> = {};
      let hasUpdates = false;

      for (const item of shuffledMediaItems) {
        if (item.type === "video") {
          const cachedUrl = posterCache.get(item.src);
          if (cachedUrl) continue; // Skip if already cached

          const thumbUrl = item.src
            .replace("/images/", "/thumbnail/")
            .replace("/case-study/", "/thumbnail/")
            .replace(".mp4", ".png");

          try {
            const response = await fetch(thumbUrl, {
              method: "HEAD", // Use HEAD for faster validation
              mode: "cors",
              cache: "force-cache", // Use cache for better performance
            });

            if (response.ok) {
              posterCache.set(item.src, thumbUrl);
              updates[item.src] = thumbUrl;
            } else {
              posterCache.set(item.src, "/thumb.png");
              updates[item.src] = "/thumb.png";
              hasUpdates = true;
            }
          } catch {
            posterCache.set(item.src, "/thumb.png");
            updates[item.src] = "/thumb.png";
            hasUpdates = true;
          }
        }
      }

      // Only update state if there are actual changes
      if (hasUpdates) {
        setPosterUrls((prev) => ({ ...prev, ...updates }));
      }
    };

    validatePosters();
  }, [shuffledMediaItems]);

  // Transition effect for slides
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
  }, [currentIndex]);

  // Update video state when current item changes
  useEffect(() => {
    if (currentItem?.type === "video" && videoRef.current) {
      videoRef.current.muted = isMuted;
      // Reset play state when changing items
      setIsPlaying(false);
      setVideoProgress(0);
    }
  }, [currentIndex, isMuted, currentItem]);

  // Add effect for hover auto-play/pause
  useEffect(() => {
    if (currentItem?.type === "video" && videoRef.current) {
      if (isHovering) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isHovering, currentItem]);

  // Reset currentIndex when mediaItems change to prevent out-of-bounds
  useEffect(() => {
    if (currentIndex >= shuffledMediaItems.length) {
      setCurrentIndex(0);
    }
  }, [shuffledMediaItems.length, currentIndex]);

  // Add keyboard event listener for arrow keys
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPrevious();
      }
    };

    // Add event listener to document
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, shuffledMediaItems.length, currentItem, isPlaying]);

  // Update video progress
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const progress =
        (videoRef.current.currentTime / videoRef.current.duration) * 100;
      const validProgress = isNaN(progress) ? 0 : progress;
      setVideoProgress(validProgress);
    }
  };

  // Add progress update interval for smoother updates
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentItem?.type === "video" && videoRef.current) {
      interval = setInterval(() => {
        handleTimeUpdate();
      }, 100); // Update every 100ms for smooth progress
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentItem]);

  // Modified: Stop video when changing slides instead of just pausing
  const handleSlideChange = (newIndex: any) => {
    // Stop current video if it's playing
    if (currentItem?.type === "video" && videoRef.current && isPlaying) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Reset video to beginning
      setIsPlaying(false);
      setVideoProgress(0); // Reset progress
    }

    // Change to the new slide
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const nextIndex =
      currentIndex === shuffledMediaItems.length - 1 ? 0 : currentIndex + 1;
    handleSlideChange(nextIndex);
  };

  const goToPrevious = () => {
    const prevIndex =
      currentIndex === 0 ? shuffledMediaItems.length - 1 : currentIndex - 1;
    handleSlideChange(prevIndex);
  };

  const togglePlay = (e: any) => {
    e.preventDefault();
    e.stopPropagation();

    if (currentItem?.type === "video" && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Modified: Update global mute state instead of local state
  const toggleMute = (e: any) => {
    e.preventDefault();
    e.stopPropagation();

    if (currentItem?.type === "video" && videoRef.current) {
      const newMutedState = !isMuted;

      // Update global mute state - this will automatically update all components
      setGlobalMuteState(newMutedState);
    }
  };

  // Handle carousel container click to prevent navigation
  const handleContainerClick = (e: any) => {
    // Only prevent default if we're clicking on controls
    if (
      e.target.closest(`.${styles.navButton}`) ||
      e.target.closest(`.${styles.controlButton}`) ||
      e.target.closest(`.${styles.indicator}`)
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // Return early if no media items
  if (!shuffledMediaItems || shuffledMediaItems.length === 0) {
    return null;
  }

  return (
    <div
      className={styles.carouselContainer}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={handleContainerClick}
    >
      {/* Media Display with Slider */}
      <div className={styles.sliderWrapper}>
        <div ref={sliderRef} className={styles.slider}>
          {shuffledMediaItems?.map((item, index) => {
            return (
              <div
                key={`${item.id || index}-shuffled`}
                className={styles.slide}
              >
                {item.type === "image" ? (
                  <BlurhashImage
                    src={item.src}
                    alt={item.alt || "Carousel image"}
                    className={styles.media}
                    blurhash={item.blurhash || "L88XFE~pb^IBxvxut6Rk004on4x["}
                  />
                ) : (
                  <video
                    ref={index === currentIndex ? videoRef : null}
                    className={styles.media}
                    src={item.src}
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={handleTimeUpdate}
                    muted={isMuted} // Use global mute state
                    loop
                    poster={posterUrls[item.src] || "/thumb.png"}
                    playsInline
                    preload="none"
                    onError={() => {
                      // If poster fails to load, fallback to default
                      if (posterUrls[item.src] !== "/thumb.png") {
                        setPosterUrls((prev) => ({
                          ...prev,
                          [item.src]: "/thumb.png",
                        }));
                        posterCache.set(item.src, "/thumb.png");
                      }
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      {shuffledMediaItems.length > 1 && (
        <div
          className={`${styles.navigationControls} ${
            isHovering ? styles.visible : ""
          }`}
        >
          <button
            className={styles.navButton}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goToPrevious();
            }}
            aria-label="Previous"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={styles.navIcon}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          <button
            className={styles.navButton}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={styles.navIcon}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Bottom Controls */}
      <div className={`${styles.bottomControls} `}>
        {/* Left control area */}
        <div className={styles.controlArea1}>
          {currentItem?.type === "video" && (
            <div className={styles.playButtonContainer}>
              {/* Circular Progress Bar */}
              <svg
                className={styles.progressRing}
                width="40"
                height="40"
                viewBox="0 0 40 40"
              >
                {/* Background circle */}
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="rgba(0, 0, 0, 0.41)"
                  strokeWidth="5"
                />
                {/* Progress circle */}
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="white"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 18}`}
                  strokeDashoffset={`${
                    2 * Math.PI * 18 * (1 - videoProgress / 100)
                  }`}
                  transform="rotate(-90 20 20)"
                  style={{ transition: "stroke-dashoffset 0.1s ease-out" }}
                />
              </svg>

              {/* Play/Pause Button */}
              <button
                className={styles.controlButton}
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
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
          )}
        </div>

        {/* Center indicator area - always show 6 dots */}
        {shuffledMediaItems.length > 1 && (
          <div className={`${styles.indicators}`}>
            {(() => {
              const totalItems = shuffledMediaItems.length;
              let dots = [];

              if (totalItems <= 6) {
                // If 6 or fewer items, show all dots
                dots = shuffledMediaItems.map((_, index) => ({
                  index,
                  size: "normal",
                }));
              } else {
                // Always show 6 dots
                if (currentIndex <= 2) {
                  // At start: show [0, 1, 2, 3, 4, 5] with last dot small
                  dots = [
                    { index: 0, size: "normal" },
                    { index: 1, size: "normal" },
                    { index: 2, size: "normal" },
                    { index: 3, size: "normal" },
                    { index: 4, size: "normal" },
                    { index: totalItems - 1, size: "small" }, // Last item, small
                  ];
                } else if (currentIndex >= totalItems - 3) {
                  // At end: show [0, n-4, n-3, n-2, n-1, n] with first dot small
                  dots = [
                    { index: 0, size: "small" }, // First item, small
                    { index: totalItems - 5, size: "normal" },
                    { index: totalItems - 4, size: "normal" },
                    { index: totalItems - 3, size: "normal" },
                    { index: totalItems - 2, size: "normal" },
                    { index: totalItems - 1, size: "normal" },
                  ];
                } else {
                  // In middle: show [0, current-1, current, current+1, current+2, last] with first and last small
                  dots = [
                    { index: 0, size: "small" }, // First item, small
                    { index: currentIndex - 1, size: "normal" },
                    { index: currentIndex, size: "normal" },
                    { index: currentIndex + 1, size: "normal" },
                    { index: currentIndex + 2, size: "normal" },
                    { index: totalItems - 1, size: "small" }, // Last item, small
                  ];
                }
              }

              return dots.map((dot, displayIndex) => (
                <button
                  key={`dot-${dot.index}`}
                  className={`${styles.indicator} ${
                    dot.index === currentIndex ? styles.active : ""
                  } ${dot.size === "small" ? styles.small : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSlideChange(dot.index);
                  }}
                  aria-label={`Go to slide ${dot.index + 1}`}
                />
              ));
            })()}
          </div>
        )}

        {/* Right control area */}
        <div
          className={`${styles.controlArea} ${
            isHovering ? styles.visible : ""
          }`}
        >
          {currentItem?.type === "video" && (
            <button
              className={styles.controlButton}
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.controlIcon1}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.controlIcon1}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MediaCarousel;
