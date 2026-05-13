import React from "react";
import { GrDownload } from "react-icons/gr";
import styles from "./todaychat.module.scss";

interface MediaFile {
  _id: string;
  url: string;
  mime?: string;
  originalName?: string;
}

const OtherDocumentsContainer = ({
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
      anchor.download = media.url || media.url || "document";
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
        {/* <img className={styles.documentsimg} src={`/${type}.svg`} alt={type} /> */}
        <img
          className={styles.documentsimg}
          loading="lazy"
          src="/chat/other.svg"
          alt={type}
        />
        {/* <span className={styles.fileName}>
          {media.originalName || "Document"}
        </span> */}
        <button onClick={handleDownload} className={styles.downloadBtn}>
          <GrDownload className={styles.documentsfiledownlaodIcon} />
        </button>
      </div>
    </div>
  );
};

export default OtherDocumentsContainer;
