import React from "react";
import styles from "./todaychat.module.scss";
import { GrDownload } from "react-icons/gr";

interface MediaFile {
  _id: string;
  url: string;
  mime?: string;
  originalName?: string;
}

const DocumentContainer = ({
  media,
  baseUrl,
  type,
}: {
  media: MediaFile;
  baseUrl: string;
  type: string;
}) => {
  const fileUrl = `${baseUrl}/${media}`;

  const handleDownload = async (event: React.MouseEvent) => {
    event.preventDefault();

    try {
      const response = await fetch(fileUrl);
      if (!response.ok) throw new Error("Failed to fetch file");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = media.url || "document";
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
    } catch (error) {
      console.error("Error downloading document:", error);
    }
  };

  return (
    <div className={styles.messageFile}>
      <div className={styles.fileContainer}>
        <img
          className={styles.documentsimg}
          loading="lazy"
          src={`/chat/${type}.svg`}
          alt={type}
        />
        {/* {media.originalName && (
          <span className={styles.fileName}>{media.originalName}</span>
        )} */}
        {/* <a
          href={fileUrl}
          download
          target="_blank"
          rel="noreferrer"
          className={styles.downloadBtn}
          onClick={(e) => e.stopPropagation()}
        >
          <GrDownload className={styles.documentsfiledownlaodIcon} />
        </a> */}
        <button onClick={handleDownload} className={styles.downloadBtn}>
          <GrDownload className={styles.documentsfiledownlaodIcon} />
        </button>
      </div>
    </div>
  );
};

export default DocumentContainer;
