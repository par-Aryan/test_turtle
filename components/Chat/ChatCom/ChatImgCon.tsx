import React from "react";
import { GrDownload } from "react-icons/gr";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import styles from "./ChatImgCon.module.scss";

// Media Components
const ChatImgCon = ({ media, baseUrl }: any) => {
  const fileUrl = `${baseUrl}/${media}`;
  // const fileUrl = `${media}`;

  const handleDownload = (e: any) => {
    e.preventDefault();
    e.stopPropagation();

    fetch(fileUrl)
      .then((response) => response.blob())
      .then((blob) => {
        const Urls = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = Urls;
        a.download = media.url || "download";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(Urls);
      })
      .catch((error) => console.error("Download error:", error));
  };

  // console.log("dffd", fileUrl);
  return (
    <PhotoProvider>
      <div className={styles.messageImageContainer}>
        <div className={styles.imagesdwd}>
          {/* <a
            href={fileUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.downloadBtn}
            onClick={handleDownload}
          >
            <GrDownload className={styles.downlaodIcon} />
          </a> */}
          <button onClick={handleDownload} className={styles.downloadBtn}>
            <GrDownload className={styles.downlaodIcon} />
          </button>
        </div>
        {/* <img
        src={fileUrl}
        alt={media.originalName || "Image"}
        className={styles.messageImage}
        loading="lazy"
      /> */}

        <PhotoView src={fileUrl}>
          <img
            src={fileUrl}
            alt={media.originalName || "Image"}
            className={styles.messageImage}
            loading="lazy"
          />
        </PhotoView>
      </div>
    </PhotoProvider>
  );
};

export default ChatImgCon;
