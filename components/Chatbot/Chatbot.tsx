import React, { useEffect, useRef, useState } from "react";
import Message from "./Message";
import styles from "./Chatbot.module.scss";

const Chatbot = () => {
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const messageRef = useRef<any>(null);
  const chatbotButtonRef = useRef<any>(null);

  const closeMessage = () => {
    setIsMessageOpen(false);
  };

  const toggleMessage = () => {
    setIsMessageOpen(!isMessageOpen);
  };

  // Effect to handle body scroll with padding compensation
  useEffect(() => {
    if (isMessageOpen) {
      // Calculate scrollbar width
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;

      // Apply overflow hidden and compensate with padding
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      // Remove overflow hidden and padding
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isMessageOpen]);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        isMessageOpen &&
        messageRef.current &&
        chatbotButtonRef.current &&
        !messageRef.current.contains(event.target) &&
        !chatbotButtonRef.current.contains(event.target)
      ) {
        closeMessage();
      }
    };

    if (isMessageOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isMessageOpen]);

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={styles.glassDefs}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id="glass-distortion-chatbot"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.008"
              numOctaves="2"
              seed="92"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="blurred"
              scale="77"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      {isMessageOpen ? (
        <div ref={chatbotButtonRef}></div>
      ) : (
        <>
          <div
            className={styles.messageBox}
            ref={chatbotButtonRef}
            onClick={toggleMessage}
          >
            {/* <img src="/chatbot.svg" alt="Chatbot 10turtle" /> */}
            <video
              src="/chatbotanimation.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              className={styles.videoChat}
            />
          </div>
          <div
            className={styles.messageBox1}
            ref={chatbotButtonRef}
            onClick={toggleMessage}
          >
            <div className={styles.underCon}>
              <img src="/chatbot/user.png" alt="AI Chatbot 10turtle" />
              {/* <video
                src="/chatbotanimation.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className={styles.videoChat}
              /> */}
              <span className={styles.glassText}>Ask Shelly</span>
            </div>
            <img src="/chatbot/chatgpt.png" alt="Chatbot 10turtle" />
          </div>
        </>
      )}

      <div
        ref={messageRef}
        className={styles.messagePopupOverlay}
        style={{
          opacity: isMessageOpen ? 1 : 0,
          transform: isMessageOpen
            ? "translateY(0) scale(1)"
            : "translateY(20px) scale(0.95)",
          transition: "all 0.3s ease-out",
          pointerEvents: isMessageOpen ? "auto" : "none",
          visibility: isMessageOpen ? "visible" : "hidden",
        }}
      >
        <Message
          onClose={() => setIsMessageOpen(false)}
          isMessageOpen={isMessageOpen}
        />
      </div>
    </>
  );
};

export default Chatbot;
