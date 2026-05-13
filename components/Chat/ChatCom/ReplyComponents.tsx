import React from "react";
import styles from "./todaychat.module.scss";

interface MediaFile {
  _id: string;
  url: string;
  mime?: string;
  originalName?: string;
}

const ReplyComponents = ({
  replyData,
  onReplyClick,
}: {
  replyData: {
    id: string;
    message: string;
    sender: string;
    media?: MediaFile[];
  } | null;
  onReplyClick: (id: string) => void;
}) => {
  if (!replyData) return null;

  // Function to determine the file type
  const getFileType = (file: MediaFile | File) => {
    if (file instanceof File) {
      if (file.type.startsWith("image/")) return "image";
      if (file.type.startsWith("audio/")) return "audio";
      if (file.type.startsWith("video/")) return "video";
      if (file.type.includes("pdf")) return "pdf";
      if (file.type.includes("word") || file.type.includes("doc")) return "doc";
      if (file.type.includes("presentation") || file.type.includes("ppt"))
        return "ppt";
      if (file.type.includes("zip") || file.type.includes("compressed"))
        return "zip";

      const ext = file.name.split(".").pop()?.toLowerCase();
      if (ext === "exe") return "exe";
      if (ext === "deb") return "deb";
      if (ext === "dmg") return "dmg";
      if (ext === "zip") return "zip";
      if (["ppt", "pptx"].includes(ext || "")) return "ppt";

      return "other";
    }

    const mime = file.mime?.toLowerCase() || "";
    const extension = file.url?.split(".").pop()?.toLowerCase();

    if (mime.startsWith("image")) return "image";
    if (mime.startsWith("audio")) return "audio";
    if (mime.startsWith("video") || extension === "mp4") return "video";
    if (mime.includes("pdf") || extension === "pdf") return "pdf";
    if (
      mime.includes("word") ||
      mime.includes("doc") ||
      extension === "doc" ||
      extension === "docx"
    )
      return "doc";
    if (
      mime.includes("presentation") ||
      ["ppt", "pptx"].includes(extension || "")
    )
      return "ppt";
    if (mime.includes("zip") || extension === "zip") return "zip";
    if (extension === "exe") return "exe";
    if (extension === "deb") return "deb";
    if (extension === "dmg") return "dmg";

    return "other";
  };

  // const MediaIcon = ({ media }: { media: MediaFile }) => {
  //   const fileType = getFileType(media);

  //   return (
  //     <div className={styles.mediaIconContainer}>
  //       {fileType === "image" && <p>📷 Image</p>}
  //       {fileType === "audio" && <p>🎵 Audio </p>}
  //       {fileType === "video" && <p>▶️ Video</p>}
  //       {fileType === "pdf" && <p>📄 Pdf</p>}
  //       {fileType === "doc" && <p>📄 Word</p>}
  //       {fileType === "other" && <p>📄 </p>}
  //     </div>
  //   );
  // };

  return (
    <div
      className={styles.replayMsg}
      onClick={() => onReplyClick(replyData.id)}
    >
      <div className={styles.newReplayMsg}>
        <div className={styles.replayName}>
          {replyData.sender === "user" ? "You" : "Admin"}
        </div>
        <div className={styles.newReplay}>
          {replyData.message.length > 50
            ? `${replyData.message.substring(0, 50)}...`
            : replyData.message}
        </div>

        {replyData.media && replyData.media.length > 0 && (
          <>
            {Array.from(
              new Set(replyData.media.map((media) => getFileType(media)))
            ).map((fileType, index) => (
              <div key={index} className={styles.mediaIconContainer}>
                {fileType === "image" && <p>📷 Image</p>}
                {fileType === "audio" && <p>🎵 Audio</p>}
                {fileType === "video" && <p>▶️ Video</p>}
                {fileType === "pdf" && <p>📄 Pdf</p>}
                {fileType === "doc" && <p>📄 Word</p>}
                {fileType === "exe" && <p>🗄️ Other documents</p>}
                {fileType === "deb" && <p>🗄️ Other documents</p>}
                {fileType === "dmg" && <p>🗄️ Other documents</p>}
                {fileType === "ppt" && <p>📊 Other documents</p>}
                {fileType === "zip" && <p>📁 Other documents</p>}
                {fileType === "other" && <p>📄 Other</p>}
              </div>
            ))}
          </>
        )}

        {/* Display media preview inside reply */}
        {/* {replyData.media && replyData.media.length > 0 && (
          <div className={styles.mediaPreview}>
            {replyData.media.map((media, index) => (
              <MediaIcon key={index} media={media} />
            ))}
          </div>
        )} */}
      </div>
    </div>
  );
};

export default ReplyComponents;
