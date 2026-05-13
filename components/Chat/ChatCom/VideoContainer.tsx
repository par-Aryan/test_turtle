import React from "react";
import { useState } from "react";
import { GrDownload } from "react-icons/gr";
import styles from "./VideoContainer.module.scss";
// import ReactModal from "react-modal";
import ReactPlayer from "react-player";
import { IoClose } from "react-icons/io5";

interface MediaFile {
  _id: string;
  url: string;
  mime?: string;
  originalName?: string;
}

const VideoContainer = ({
  media,
  baseUrl,
}: {
  media: MediaFile;
  baseUrl: string;
}) => {
  const fileUrl = `${baseUrl}/${media}`;

  const [isOpen, setIsOpen] = useState(false);
  const [videoSrc, setVideoSrc] = useState<any>();

  // const handleVideoClick = () => {
  //   setIsOpen(true);
  // };
  const handleVideoClick = async () => {
    setIsOpen(true);
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const videoUrl: any = URL.createObjectURL(blob);
      setVideoSrc(videoUrl);
      setIsOpen(true);
      // console.log("videoUrl", videoUrl);
    } catch (error) {
      setIsOpen(false);
      console.error("Failed to fetch video:", error);
    }
  };

  const handleDownload = (event: React.MouseEvent) => {
    event.preventDefault();

    fetch(fileUrl)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = media.url || "video.mp4";
        document.body.appendChild(anchor);
        anchor.click();
        try {
          if (document.body.contains(anchor)) {
            document.body.removeChild(anchor);
          } else {
            anchor.remove();
          }
        } catch (e) {
          anchor.remove();
        }
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => console.error("Download failed:", error));
  };

  return (
    <div className={styles.videomessageFile}>
      <div className={styles.videofileContainer}>
        <video className={styles.videoPlayer} onClick={handleVideoClick}>
          <source src={fileUrl} type={media.mime || "video/mp4"} />
        </video>
        <div className={styles.videoimagesdwd}>
          {/* <a
            href={fileUrl}
            onClick={handleDownload}
            target="_blank"
            rel="noreferrer"
            className={styles.downloadBtn}
          >
            <GrDownload className={styles.videofiledownlaodIcon} />
          </a> */}

          <button onClick={handleDownload} className={styles.downloadBtn}>
            <GrDownload className={styles.videofiledownlaodIcon} />
          </button>

          <button onClick={handleVideoClick} className={styles.playBtn}>
            <img src="/chat/playVid.svg" loading="lazy" alt="play" />
          </button>
        </div>
      </div>

      {/* <ModalVideo
        channel="custom"
        isOpen={isOpen}
        url={videoSrc}
        onClose={() => setIsOpen(false)}
      /> */}
      {isOpen && (
        <div className={styles.customModalOverlay}>
          <button
            className={styles.modalCloseButton}
            onClick={() => setIsOpen(false)}
          >
            <IoClose style={{ fontSize: "30px" }} />
          </button>
          <div className={styles.customModalContent}>
            <ReactPlayer
              url={fileUrl}
              playing
              controls
              width="100%"
              height="100%"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoContainer;
