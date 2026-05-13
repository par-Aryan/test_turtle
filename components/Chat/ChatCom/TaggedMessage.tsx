// TaggedMessage.tsx
import React from "react";
import styles from "./TaggedMessage.module.scss";

interface Message {
  _id: string;
  message: string;
  role: "USER" | "ADMIN" | "SYSTEM";
  media?: string[];
  createdAt: string;
}

interface TaggedMessageProps {
  taggedMessageId: string | null;
  messages: Message[];
  onTaggedMessageClick?: (messageId: string) => void;
  currentUserRole?: "USER" | "ADMIN";
}

const TaggedMessage: React.FC<TaggedMessageProps> = ({
  taggedMessageId,
  messages,
  onTaggedMessageClick,
  currentUserRole = "USER",
}) => {
  // Find the original message that is being tagged/replied to
  const originalMessage = messages.find((msg) => msg._id === taggedMessageId);

  if (!originalMessage) {
    // Show loading state if message not found yet
    if (taggedMessageId) {
      return (
        <div className={styles.taggedMessageLoading}>
          <div className={styles.shimmerBorder}></div>
          <div className={styles.shimmerContent}>
            <div className={styles.shimmerHeader}></div>
            <div className={styles.shimmerText}></div>
          </div>
        </div>
      );
    }
    return null;
  }

  const truncateMessage = (message: string, maxLength: number = 50): string => {
    if (!message) return "";
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + "...";
  };

  const getMediaPreview = (media: string[]) => {
    if (!media || media.length === 0) return null;

    const firstMedia = media[0];
    const fileExtension = firstMedia.split(".").pop()?.toLowerCase() || "";

    const mediaTypes: { [key: string]: { type: string; icon: string } } = {
      // Images
      jpg: { type: "image", icon: "🖼️" },
      jpeg: { type: "image", icon: "🖼️" },
      png: { type: "image", icon: "🖼️" },
      gif: { type: "image", icon: "🖼️" },
      webp: { type: "image", icon: "🖼️" },
      svg: { type: "image", icon: "🖼️" },
      avif: { type: "image", icon: "🖼️" },

      // Videos
      mp4: { type: "video", icon: "🎥" },
      avi: { type: "video", icon: "🎥" },
      mov: { type: "video", icon: "🎥" },
      wmv: { type: "video", icon: "🎥" },
      webm: { type: "video", icon: "🎥" },
      mkv: { type: "video", icon: "🎥" },

      // Audio
      mp3: { type: "audio", icon: "🎵" },
      wav: { type: "audio", icon: "🎵" },
      ogg: { type: "audio", icon: "🎵" },
      flac: { type: "audio", icon: "🎵" },
      aac: { type: "audio", icon: "🎵" },
      m4a: { type: "audio", icon: "🎵" },

      // Documents
      pdf: { type: "PDF", icon: "📄" },
      doc: { type: "document", icon: "📝" },
      docx: { type: "document", icon: "📝" },
      xls: { type: "spreadsheet", icon: "📊" },
      xlsx: { type: "spreadsheet", icon: "📊" },
      ppt: { type: "presentation", icon: "📽️" },
      pptx: { type: "presentation", icon: "📽️" },
    };

    return mediaTypes[fileExtension] || { type: "file", icon: "📎" };
  };

  const mediaInfo = originalMessage.media
    ? getMediaPreview(originalMessage.media)
    : null;

  const handleClick = () => {
    if (onTaggedMessageClick) {
      onTaggedMessageClick(originalMessage._id);
    }
  };

  // Determine the container class based on who sent the original message
  const containerClass = `${styles.taggedMessageContainer} ${
    originalMessage.role === "USER" ? styles.userTagged : styles.adminTagged
  }`;

  return (
    <div className={containerClass} onClick={handleClick}>
      <div className={styles.taggedMessageBorder}></div>
      <div className={styles.taggedMessageContent}>
        <div className={styles.taggedMessageHeader}>
          <span className={styles.taggedUser}>
            {originalMessage.role === "USER" ? "You" : "Admin"}
          </span>
        </div>
        <div className={styles.taggedMessageBody}>
          {originalMessage.message ? (
            <p className={styles.taggedText}>
              {truncateMessage(originalMessage.message)}
            </p>
          ) : mediaInfo ? (
            <p className={styles.taggedMedia}>
              <span className={styles.mediaIcon}>{mediaInfo.icon}</span>
              <span className={styles.mediaType}>{mediaInfo.type}</span>
              {originalMessage.media && originalMessage.media.length > 1 && (
                <span className={styles.mediaCount}>
                  +{originalMessage.media.length - 1}
                </span>
              )}
            </p>
          ) : null}
        </div>
      </div>
      {/* <span className={styles.replyArrow}>↩</span> */}
    </div>
  );
};

export default TaggedMessage;
