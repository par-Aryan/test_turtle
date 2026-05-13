import React, { Suspense } from "react";
import styles from "./Testimonial.module.scss";
import { useRef } from "react";
import { useEffect, useState } from "react";
const Marquee = React.lazy(() => import("react-fast-marquee"));

function Testimonial() {
  const clientVideoDivRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());
  const scrollInterval = useRef<NodeJS.Timeout | null>(null);

  // const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const clientReviews = [
    {
      name: "Eitan",
      designation: "AutoMyze",
      video: "/pricings/client-1.mp4",
    },
    {
      name: "Chintan Gandhi",
      designation: "Workwear Shed",
      video: "/pricings/client-2.mp4",
    },
    {
      name: "Naomi Daniels",
      designation: "Slovensky",
      video: "/pricings/client-3.mp4",
    },
    {
      name: "Angelina Mironova",
      designation: "Femmelife",
      video: "/pricings/client-4.mp4",
    },
    {
      name: "Romulo Lander",
      designation: "Fix Chocolate",
      video: "/pricings/client-5.mp4",
    },
    {
      name: "Alex Macksey",
      designation: "FlixiPay",
      video: "/pricings/alex.mp4",
    },
    {
      name: "Daniella reales",
      designation: "Moris Solutions",
      video: "/pricings/daniella.mp4",
    },
    {
      name: "Jonathan",
      designation: "BrightPath Solutions",
      video: "/pricings/jonathan.mp4",
    },
    {
      name: "Juan Diegom",
      designation: "NeonPulse",
      video: "/pricings/juan.mp4",
    },
    {
      name: "Rocio Parker",
      designation: "Aloha Labs",
      video: "/pricings/rocio.mp4",
    },
  ];

  // const scrollingArray = [...clientReviews];

  // useEffect(() => {
  //   const clientVideoDiv = clientVideoDivRef.current;

  //   if (!clientVideoDiv) return;

  //   // Ensure all videos are muted initially
  //   videoRefs.current.forEach((video) => {
  //     if (video) {
  //       video.muted = true;
  //       video.play().catch((err) => console.error("Autoplay failed:", err));
  //     }
  //   });

  //   // Clone the children to create an infinite scroll effect
  //   const cloneChildren = () => {
  //     const children = Array.from(clientVideoDiv.children);
  //     children.forEach((child, originalIndex) => {
  //       const clonedChild = child.cloneNode(true) as HTMLElement;

  //       // Dynamically add hover handlers to the cloned video
  //       const clonedVideoContainer = clonedChild.querySelector(
  //         `.${styles.videoContainer}`
  //       );

  //       if (clonedVideoContainer) {
  //         clonedVideoContainer.addEventListener("mouseenter", () =>
  //           handleCardHover(originalIndex)
  //         );
  //         clonedVideoContainer.addEventListener("mouseleave", handleCardLeave);
  //       }

  //       const clonedVideo = clonedChild.querySelector("video");
  //       if (clonedVideo) {
  //         clonedVideo.muted = true;
  //         clonedVideo.loop = true;
  //         clonedVideo
  //           .play()
  //           .catch((err) =>
  //             console.error("Autoplay failed for cloned video:", err)
  //           );
  //       }

  //       clientVideoDiv.appendChild(clonedChild);
  //     });
  //   };

  //   // Initialize the scrolling function with increased speed
  //   const startScrolling = () => {
  //     scrollInterval.current = setInterval(() => {
  //       clientVideoDiv.scrollLeft += 20;
  //       if (clientVideoDiv.scrollLeft >= clientVideoDiv.scrollWidth / 2) {
  //         clientVideoDiv.scrollLeft = 0;
  //       }
  //     }, 20); // Faster scrolling
  //   };

  //   // Stop scrolling when hovering
  //   const stopScrolling = () => {
  //     if (scrollInterval.current !== null) {
  //       clearInterval(scrollInterval.current as NodeJS.Timeout);
  //     }
  //   };

  //   // Start scrolling when the mouse leaves
  //   const resumeScrolling = () => {
  //     startScrolling();
  //   };

  //   // Clone children and add event listeners
  //   cloneChildren();
  //   startScrolling();
  //   clientVideoDiv.addEventListener("mouseenter", stopScrolling);
  //   clientVideoDiv.addEventListener("mouseleave", resumeScrolling);

  //   // Cleanup on component unmount
  //   return () => {
  //     clearInterval(scrollInterval.current!);
  //     clientVideoDiv.removeEventListener("mouseenter", stopScrolling);
  //     clientVideoDiv.removeEventListener("mouseleave", resumeScrolling);
  //   };
  // }, []);

  // Handle hover on the client review card to play specific video and unmute it

  const handleCardHover = (index: number) => {
    const video = videoRefs.current.get(index); // Get the specific video
    if (video) {
      video.muted = false; // Unmute only the hovered video
    }
  };

  // Pause all videos when hover is removed
  const handleCardLeave = () => {
    videoRefs.current.forEach((video) => {
      if (video) {
        video.muted = true;
      }
    });
  };

  return (
    <div className={styles.clientSectionDiv}>
      <div className={styles.clientHeadingDiv}>
        <div className={styles.headingLeftDiv}>
          <span>What our clients say</span>
        </div>
        {/* <div className={styles.headingRightDiv}>
          <p>
            Real stories, real experiences. Watch what our users have to say
            about their journey with us through these authentic video
            testimonials.
          </p>
        </div> */}
      </div>

      <div className={styles.clientVideoDiv}>
        <Suspense fallback={<div>Loading Marquee...</div>}>
          <Marquee gradient={false} speed={30} pauseOnHover={true}>
            {/* Loop through the reviews and display them */}
            {clientReviews.map((item, index) => (
              <div key={index} className={styles.clientReviewCard}>
                <div className={styles.videoContainer}>
                  <video
                    src={item.video}
                    muted
                    loop
                    preload="auto"
                    autoPlay
                    playsInline
                  />
                  <div className={styles.clientInfoDiv}>
                    <div className={styles.clientName}>
                      <span>{item.name}</span>
                    </div>
                    <div className={styles.clientDesignation}>
                      <span>{item.designation}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </Suspense>
      </div>
    </div>
  );
}

export default Testimonial;
