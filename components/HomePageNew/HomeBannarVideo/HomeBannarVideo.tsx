import React, { Suspense, useState, useRef, useEffect } from "react";
import styles from "./HomeBannarVideo.module.scss";
import { Link, useNavigate } from "@remix-run/react";
import useHydrated from "hooks/useHydrated";

// Dynamically import the Marquee component
const Marquee = React.lazy(() => import("react-fast-marquee"));

const HomeBannarVideo = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate(); // Initialize navigate hook
  const hydrated = useHydrated();
  const [isMuted, setIsMuted] = useState(true);
  const videoRef1 = useRef<any>(null);

  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const placeholders = [
    "Graphics Design",
    "AI Services",
    "Canva",
    "Mobile App",
    "Digital Marketing",
    "Web Development",
    "Video Editing",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
        setIsAnimating(false);
      }, 200);
    }, 2000); // Changes every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: any) => {
    e.preventDefault();
    // Redirect to search page with the query parameter
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleMute = () => {
    if (videoRef1.current) {
      const newMutedState = !isMuted;
      videoRef1.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h1 className={styles.headline}>
              10x Your Growth <br /> with <span>10turtle</span>
              {/* <br />
              <span>The Top Agency for Design, Code & Digital Marketing</span> */}
            </h1>
            {/* <p className={styles.subheadline}>
              The Top Agency for Design, Code & Digital Marketing
            </p> */}
            <div className={styles.searchContainer}>
              <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                  type="text"
                  className={styles.searchInput}
                  // placeholder="Search for any service.."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {!searchQuery && (
                  <div className={styles.animatedPlaceholder}>
                    <span className={isAnimating ? styles.slideUp : ""}>
                      Search{" "}
                      <b style={{ color: "black" }}>
                        "{placeholders[currentPlaceholder]}"
                      </b>
                    </span>
                  </div>
                )}
                <button
                  type="submit"
                  className={styles.searchButton}
                  aria-label="Search"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            </div>
            <div className={styles.serviceLinks}>
              <Link
                to="/service/graphics-design"
                className={styles.serviceLink}
              >
                Graphics & Design
              </Link>
              <Link
                to="/service/web-development"
                className={styles.serviceLink}
              >
                Web Development
              </Link>
              <Link
                to="/service/digital-marketing"
                className={styles.serviceLink}
              >
                Digital Marketing
              </Link>
              <Link
                to="/service/video-animation/video-editing"
                className={styles.serviceLink}
              >
                Video Editing
              </Link>
              <Link
                to="/service/ai-services/ai-development/vibe-coding"
                className={styles.serviceLink}
              >
                Vibe Coding
                <span className={styles.newBadge}>NEW</span>
              </Link>
              <Link to="/service" className={styles.workLink}>
                More →
              </Link>
            </div>
          </div>
          <div className={styles.videoSection}>
            <video
              ref={videoRef1}
              className={styles.video}
              onClick={toggleMute}
              autoPlay
              muted
              // muted={isMuted}
              playsInline
              loop
              poster="/thumboverlay.png"
              preload="metadata"
              controlsList="nodownload"
            >
              {/* <source src="/homevideo2.mp4" type="video/mp4" /> */}
              <source src="/mobileVideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className={styles.videoOverlay}></div>
            <video
              ref={videoRef1}
              className={styles.video1}
              autoPlay
              muted
              // muted={isMuted}
              playsInline
              loop
              poster="/thumb.png"
              preload="metadata"
              controlsList="nodownload"
              onClick={() => {
                if (videoRef1.current.paused) {
                  videoRef1.current.play(); // Play the video
                } else {
                  videoRef1.current.pause(); // Pause the video
                }
              }}
            >
              <source src="/mobileVideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* <button
              className={styles.muteBtn}
              onClick={toggleMute}
              type="button"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.controlIcon}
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
                  className={styles.controlIcon}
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
            </button> */}
          </div>
        </div>
      </div>

      {/* Wrap Marquee with Suspense to handle loading state */}
      <div className={styles.marqueeWrapper}>
        {hydrated && (
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Marquee
              direction="left"
              speed={50}
              delay={1}
              style={{
                minWidth: "0px !important",
                maxWidth: "2200px",
                margin: "0 auto",
              }}
              gradient={false}
              onCycleComplete={() => {
                // The delay prop will handle the pause
              }}
            >
              <div className={styles.marqueFlex}>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/casiowhite.svg" alt="casio" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/parlewhite.svg" alt="parle" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/tedwhite.svg" alt="ted" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/linkedinwhite.svg" alt="linkedIn" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/amazonwhite.svg" alt="amazon" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/apollowhite.svg" alt="apollo" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/dhlwhite.svg" alt="dhl" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/hsbcwhite.svg" alt="hsbc" />
                </div>
                {/* <div className={styles.marqueImg}>
                  <img src="/homenew/client/ikeawhite.svg" alt="ikea" />
                </div> */}
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/marriotwhite.svg" alt="marriot" />
                </div>
                <div className={styles.marqueImg}>
                  <img
                    src="/homenew/client/microsoftwhite.svg"
                    alt="microsoft"
                  />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/nestlewhite.svg" alt="nestle" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/pearsonwhite.svg" alt="pearson" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/pfizerwhite.svg" alt="pfizer" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/toyotowhite.svg" alt="toyoto" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/vodafonewhite.svg" alt="vodafone" />
                </div>
                <div className={styles.marqueImg}>
                  <img
                    src="/homenew/client/warner-broswhite.svg"
                    alt="warner"
                  />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/zarawhite.svg" alt="zara" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/wix.svg" alt="wix" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/circletier.svg" alt="circletier" />
                </div>
                <div className={styles.marqueImg}>
                  <img
                    src="/homenew/client/digitalocean.svg"
                    alt="digitalocean"
                  />
                </div>
                <ul style={{ display: "flex" }}>
                  <li>
                    Across industries. Across countries. Across every stage of
                    growth
                  </li>
                  <li></li>
                </ul>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/casiowhite.svg" alt="casio" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/parlewhite.svg" alt="parle" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/tedwhite.svg" alt="ted" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/linkedinwhite.svg" alt="linkedIn" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/amazonwhite.svg" alt="amazon" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/apollowhite.svg" alt="apollo" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/dhlwhite.svg" alt="dhl" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/hsbcwhite.svg" alt="hsbc" />
                </div>
                {/* <div className={styles.marqueImg}>
                  <img src="/homenew/client/ikeawhite.svg" alt="ikea" />
                </div> */}
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/marriotwhite.svg" alt="marriot" />
                </div>
                <div className={styles.marqueImg}>
                  <img
                    src="/homenew/client/microsoftwhite.svg"
                    alt="microsoft"
                  />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/nestlewhite.svg" alt="nestle" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/pearsonwhite.svg" alt="pearson" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/pfizerwhite.svg" alt="pfizer" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/toyotowhite.svg" alt="toyoto" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/vodafonewhite.svg" alt="vodafone" />
                </div>
                <div className={styles.marqueImg}>
                  <img
                    src="/homenew/client/warner-broswhite.svg"
                    alt="warner"
                  />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/zarawhite.svg" alt="zara" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/wix.svg" alt="wix" />
                </div>
                <div className={styles.marqueImg}>
                  <img src="/homenew/client/circletier.svg" alt="circletier" />
                </div>
                <div className={styles.marqueImg}>
                  <img
                    src="/homenew/client/digitalocean.svg"
                    alt="digitalocean"
                  />
                </div>
              </div>
            </Marquee>
          </Suspense>
        )}
      </div>
      <p className={styles.disclaimer}>
        * Includes direct and indirect service relationships, through agencies,
        vendor networks, and strategic collaborations.
      </p>
    </>
  );
};

export default HomeBannarVideo;
