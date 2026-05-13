import React, { useEffect, useRef, useState } from "react";
import styles from "./chatwindow.module.scss";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";
import { IoClose } from "react-icons/io5";
import { Link } from "@remix-run/react";
import axios from "axios";
import ChatImgCon from "../ChatCom/ChatImgCon";
import VideoContainer from "../ChatCom/VideoContainer";
import AudioContainer from "../ChatCom/AudioContainer";
import { Progress, Spin } from "antd";
import DocumentContainer from "../ChatCom/DocumentContainer";
import OtherDocumentsContainer from "../ChatCom/OtherDocumentsContainer";
import MarkDown from "../Markdown/MarkDown";
import toast from "react-hot-toast";
import { io, Socket } from "socket.io-client";
import TaggedMessage from "../ChatCom/TaggedMessage";
import { useSocket } from "hooks/SocketProvider";

const messagesData = [
  {
    sender: "user",
    massage:
      "Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project",
  },
  {
    sender: "admin",
    massage:
      "Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details",
  },
  {
    sender: "user",
    massage:
      "Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project",
  },
  {
    sender: "admin",
    massage:
      "Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details",
  },
  {
    sender: "user",
    massage:
      "Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project",
  },
  {
    sender: "admin",
    massage:
      "Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details",
  },
  {
    sender: "user",
    massage:
      "Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project",
  },
  {
    sender: "admin",
    massage:
      "Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details",
  },
  {
    sender: "user",
    massage:
      "Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project Hey John smith, Can you help me with project",
  },
  {
    sender: "admin",
    massage:
      "Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details Hi, please send me the details",
  },
];

const ChatWindow = ({ setUserInfo, userInfo, isMobile, setIsMobile }: any) => {
  console.log("chatItems", userInfo);
  const [emojiPickerVisible, setEmojiPickerVisible] = useState(false);
  const [inputMessage, setInputMessage] = useState<string>("");
  const textAreaRef = useRef(null);
  const opendivRef = useRef<any>(null);
  const btnRef = useRef<any>(null);
  const fileInputRef = useRef<any>(null);
  const [messages, setMessages] = useState<any>([]);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const prevMessagesLength = useRef(0);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [starActive, setStarActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const [uploadedMediaIds, setUploadedMediaIds] = useState<any>([]);
  const [sendLoading, setSendLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { socket } = useSocket();

  // Helper functions for handling null serviceId
  const getDisplayTitle = () => {
    return userInfo?.serviceId?.title || "Ask 10turtle";
  };

  const getDisplayImage = () => {
    if (userInfo?.serviceId?.bannerImage) {
      return `${process.env.PUBLIC_IMAGE_URL}/${userInfo.serviceId.bannerImage}`;
    }
    return "/chatbot.svg";
  };

  const getMassages = async () => {
    const token = localStorage.getItem("auth-token");
    if (userInfo._id) {
      try {
        const response = await axios.get(
          `${process.env.VITE_BASE_URL}/message/get-messages?room=${userInfo._id}`,
          {
            headers: {
              Authorization: `${token}`,
            },
          }
        );
        console.log("Messages fetched successfully", response.data);
        setMessages(response.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    }
  };

  useEffect(() => {
    if (userInfo._id) {
      getMassages();
    }

    // Listen for new messages on the global socket
    if (socket) {
      const handleNewMessage = (data: any) => {
        console.log("New message received in chat:", data);
        getMassages();
      };

      socket.on("new_message", handleNewMessage);

      // Cleanup listener when component unmounts or userInfo changes
      return () => {
        socket.off("new_message", handleNewMessage);
      };
    }
  }, [userInfo, socket]);

  const toggleStar = () => {
    setStarActive(!starActive);
  };

  useEffect(() => {
    if (messages.length > prevMessagesLength.current) {
      messagesContainerRef.current?.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
    prevMessagesLength.current = messages.length;
  }, [messages]);

  const handlePromptChange = (e: any) => {
    setInputMessage(e.target.value);
  };

  const getRows = () => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 767
        ? inputMessage.length > 40
          ? 4
          : 0
        : inputMessage.length > 200
        ? 6
        : 0;
    }
    return 0;
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadLoading(true);
    const files = Array.from(e.target.files || []);

    // File size limit (10MB in bytes)
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

    // Validate file sizes before processing
    const oversizedFiles = files.filter((file) => file.size > MAX_FILE_SIZE);

    if (oversizedFiles.length > 0) {
      const fileNames = oversizedFiles.map((file) => file.name).join(", ");
      toast.error(`File(s) too large. Maximum size is 10MB per file.`);
      setUploadLoading(false);
      return;
    }

    // Only add valid files to selected files
    setSelectedFiles((prev) => [...prev, ...files]);

    const token = localStorage.getItem("auth-token");

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await axios.post(
          `${process.env.VITE_BASE_URL}/image`,
          formData,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (response.data) {
          const fileData = {
            ...response.data,
            type: getFileType(response.data.imageURL),
            url: response.data.imageURL,
          };
          console.log("File uploaded successfully:", fileData, response.data);
          setUploadedMediaIds((prev: any) => [...prev, fileData]);
        }
      } catch (error) {
        console.error("Upload Error:", error);

        // More specific error handling
        if (axios.isAxiosError(error)) {
          const errorMessage = error.response?.data?.message || error.message;
          if (errorMessage.includes("size") || errorMessage.includes("large")) {
            toast.error(`File  is too large. Maximum size is 10MB.`);
          } else {
            toast.error(`Failed to upload . Please try again.`);
          }
        } else {
          toast.error(`Failed to upload . Please try again.`);
        }

        setTimeout(() => {
          setError(null);
        }, 5000);
      }
    }

    setUploadLoading(false);
  };

  const handleEmojiPickerToggle = (e: any) => {
    e.stopPropagation();
    setEmojiPickerVisible(!emojiPickerVisible);
  };

  const addEmoji = (emojiData: any) => {
    setInputMessage((prevMessage) => prevMessage + emojiData.native);
    setEmojiPickerVisible(false);

    if (textAreaRef.current) {
      (textAreaRef.current as HTMLTextAreaElement).focus();
    }
  };

  useEffect(() => {
    const handler = (e: any) => {
      if (
        opendivRef.current &&
        !opendivRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setEmojiPickerVisible(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, [[emojiPickerVisible]]);

  const handleSendMessage = () => {
    if (inputMessage.trim() === "" && uploadedMediaIds.length === 0) {
      return;
    }
    const token = localStorage.getItem("auth-token");
    const mediaToSend = uploadedMediaIds.map(
      (mediaData: any) =>
        `${process.env.PUBLIC_IMAGE_URL}/${mediaData.imageURL}`
    );
    console.log("Media to send:", mediaToSend, uploadedMediaIds);
    let payload = {
      message: inputMessage,
      chatRoomId: userInfo._id,
      mediaUrl: mediaToSend.length > 0 ? mediaToSend : undefined,
    };
    const currentMessage = inputMessage;
    const currentMedia = [...uploadedMediaIds];
    const newMessage = {
      role: "USER",
      message: currentMessage,
      media:
        currentMedia.length > 0
          ? currentMedia.map(
              (media) => `${process.env.PUBLIC_IMAGE_URL}/${media.imageURL}`
            )
          : undefined,
      createdAt: new Date().toISOString(),
      _id: `temp_${Date.now()}`,
    };

    setTimeout(() => {
      setInputMessage("");
      setSelectedFiles([]);
      setUploadedMediaIds([]);
    }, 1000);

    // Add message to state
    setMessages((prevMessages: any) => [...prevMessages, newMessage]);

    // Emit socket event for new message
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit("send_message", payload);
    }

    axios({
      method: "post",
      url: `${process.env.VITE_BASE_URL}/message/send-message`,
      headers: {
        Authorization: `${token}`,
      },
      data: payload,
    })
      .then((res) => {
        console.log("Message sent successfully", res.data);
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const renderFilePreview = (file: File, index: number) => {
    const fileType = getFileType(file.name);
    const uploadedMedia = uploadedMediaIds[index]; // Get corresponding uploaded media data

    // Check if this specific file has an error
    const hasError = error && (!uploadedMedia || uploadedMedia.error);

    return (
      <div key={index} className={styles.filePreview}>
        {uploadLoading && !hasError ? (
          <div className={styles.loadingContainer}>
            <Spin />
          </div>
        ) : (
          <>
            {hasError ? (
              <p className={styles.errMsg}>{uploadedMedia?.error || error}</p>
            ) : (
              <>
                {fileType === "image" ? (
                  <div className={styles.imagePreview}>
                    <img
                      src={
                        uploadedMedia?.imageURL
                          ? `${process.env.PUBLIC_IMAGE_URL}/${uploadedMedia.imageURL}`
                          : URL.createObjectURL(file)
                      }
                      alt="preview"
                      loading="lazy"
                      className={styles.previewImage}
                      onLoad={() => {
                        // Clean up object URL if we created one
                        if (!uploadedMedia?.imageURL) {
                          URL.revokeObjectURL(URL.createObjectURL(file));
                        }
                      }}
                    />
                    {uploadedMedia && !hasError && (
                      <div className={styles.fileInfo}>
                        <span className={styles.fileName}>{file.name}</span>
                        <span className={styles.fileSize}>
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className={styles.fileIconPreview}>
                    <div className={styles.fileIcon}>
                      {fileType === "pdf" && (
                        <img src="/chat/pdf.svg" alt="pdf" />
                      )}
                      {fileType === "doc" && (
                        <img src="/chat/word.svg" alt="word" />
                      )}
                      {fileType === "audio" && (
                        <img src="/chat/video.svg" alt="audio" />
                      )}
                      {fileType === "video" && (
                        <img src="/chat/mp4.svg" alt="video" />
                      )}
                      {fileType === "unknown" && (
                        <img src="/chat/other.svg" alt="other" />
                      )}
                    </div>
                    <div className={styles.fileDetails}>
                      <span className={styles.fileSize}>
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                      {uploadedMedia && !hasError && (
                        <span className={styles.uploadStatus}>✓ Uploaded</span>
                      )}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    // Clean up object URL if we created one
                    if (!uploadedMedia?.imageURL && fileType === "image") {
                      URL.revokeObjectURL(URL.createObjectURL(file));
                    }

                    // Remove from both arrays
                    setSelectedFiles((prev) =>
                      prev.filter((_, i) => i !== index)
                    );
                    setUploadedMediaIds((prev: any) =>
                      prev.filter((_: any, i: number) => i !== index)
                    );
                  }}
                  className={styles.closeBtn}
                  disabled={uploadLoading || sendLoading}
                  aria-label="Remove file"
                >
                  <IoClose />
                </button>
              </>
            )}
          </>
        )}
      </div>
    );
  };

  // Add this helper function to group messages by date
  const groupMessagesByDate = (messages: any) => {
    const grouped: any = {};

    messages.forEach((message: any) => {
      const messageDate = new Date(message.createdAt);
      const dateKey = messageDate.toDateString(); // e.g., "Sat May 31 2025"

      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(message);
    });

    return grouped;
  };

  // Add this helper function to format date for display
  const formatDateHeader = (dateString: any) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
  };

  function getFileType(fileName: any) {
    const extension = fileName.split(".").pop()?.toLowerCase();

    if (!extension) return "unknown";

    const mediaTypes: { [key: string]: string } = {
      // Images
      jpg: "image",
      jfif: "image",
      jpeg: "image",
      png: "image",
      gif: "image",
      webp: "image",
      svg: "image",
      avif: "image",
      bmp: "image",
      ico: "image",

      // Videos
      mp4: "video",
      avi: "video",
      mov: "video",
      wmv: "video",
      webm: "video",
      mkv: "video",
      flv: "video",
      m4v: "video",

      // Audio
      mp3: "audio",
      mpeg: "audio",
      wav: "audio",
      ogg: "audio",
      flac: "audio",
      aac: "audio",
      m4a: "audio",
      wma: "audio",

      // Documents
      pdf: "pdf",
      doc: "doc",
      docx: "doc",
      xls: "doc",
      xlsx: "doc",
      ppt: "ppt",
      pptx: "ppt",
      txt: "doc",
      rtf: "doc",

      // Archives
      zip: "zip",
      rar: "zip",
      "7z": "zip",
      tar: "zip",
      gz: "zip",

      // Executables
      exe: "unknown",
      msi: "unknown",
      deb: "unknown",
      dmg: "unknown",
      pkg: "unknown",
      appimage: "unknown",
    };

    return mediaTypes[extension] || "unknown";
  }

  const renderMessageFile = (media: any) => {
    const baseUrl = process.env.PUBLIC_IMAGE_URL || "";
    const fileType = getFileType(media);

    switch (fileType) {
      case "image":
        return <ChatImgCon media={media} baseUrl={baseUrl} />;
      case "pdf":
        return <DocumentContainer media={media} baseUrl={baseUrl} type="pdf" />;
      case "doc":
        return (
          <DocumentContainer media={media} baseUrl={baseUrl} type="word" />
        );
      case "ppt":
        return (
          <OtherDocumentsContainer media={media} baseUrl={baseUrl} type="ppt" />
        );
      case "zip":
        return (
          <OtherDocumentsContainer media={media} baseUrl={baseUrl} type="zip" />
        );
      case "exe":
        return (
          <OtherDocumentsContainer media={media} baseUrl={baseUrl} type="exe" />
        );
      case "deb":
        return (
          <OtherDocumentsContainer media={media} baseUrl={baseUrl} type="deb" />
        );
      case "dmg":
        return (
          <OtherDocumentsContainer media={media} baseUrl={baseUrl} type="dmg" />
        );
      case "audio":
        return <AudioContainer media={media} baseUrl={baseUrl} />;
      case "video":
        return <VideoContainer media={media} baseUrl={baseUrl} />;
      default:
        return (
          <OtherDocumentsContainer media={media} baseUrl={baseUrl} type="dmg" />
        );
    }
  };

  const renderMessages = () => {
    const groupedMessages = groupMessagesByDate(messages);
    const dateKeys = Object.keys(groupedMessages).sort(
      (a: any, b: any) => new Date(a).getTime() - new Date(b).getTime()
    );

    return dateKeys.map((dateKey) => (
      <div key={dateKey} className={styles.dateGroup}>
        {/* Sticky Date Header */}
        <div className={styles.stickyDateHeader}>
          <div className={styles.dateHeaderContent}>
            <p>{formatDateHeader(dateKey)}</p>
          </div>
        </div>

        {/* Messages for this date */}
        {groupedMessages[dateKey].map((message: any, index: number) => (
          <React.Fragment key={message._id || index}>
            {(message.role === "USER" || message.role === "SYSTEM") && (
              <div className={styles.mainRequest} id={`message-${message._id}`}>
                {message.message && (
                  <div className={styles.userrequest}>
                    <MarkDown>{message.message}</MarkDown>
                    <span className={styles.messageTime}>
                      {new Date(message.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </div>
                )}
                {message.media && message.media.length > 0 && (
                  <div
                    className={styles.adminresponse}
                    style={{ alignSelf: "flex-end" }}
                  >
                    {message.media.map((media: any) =>
                      renderMessageFile(media)
                    )}
                    <span className={styles.messageTime}>
                      {new Date(message.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </div>
                )}
              </div>
            )}

            {message.role === "ADMIN" && (
              <div
                className={styles.mainResponse}
                id={`message-${message._id}`}
              >
                {message.message && (
                  <div className={styles.adminresponse}>
                    <MarkDown>{message.message}</MarkDown>
                    <span className={styles.messageTime}>
                      {new Date(message.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </div>
                )}
                {message.media && message.media.length > 0 && (
                  <div className={styles.adminresponse}>
                    {message.media.map((media: any) =>
                      renderMessageFile(media)
                    )}
                    <span className={styles.messageTime}>
                      {new Date(message.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </div>
                )}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    ));
  };

  // Check if we have valid userInfo to render the chat
  const shouldRenderChat = userInfo && userInfo._id;

  return (
    <>
      {shouldRenderChat && (
        <div
          className={`${styles.mainDiv} ${
            isMobile ? styles.mainDiv : styles.mobilemainDiv
          } `}
        >
          <div className={styles.mainheader}>
            <div className={styles.leftHeader}>
              <p
                className={styles.backButton}
                onClick={() => {
                  setIsMobile(false);
                }}
              >
                <img src="/chat/back.png" alt="back" />
              </p>
              <div className={styles.header}>
                <img
                  src={getDisplayImage()}
                  alt={getDisplayTitle()}
                  loading="lazy"
                />
                <div className={styles.headerText}>
                  <h2>{getDisplayTitle()}</h2>
                </div>
                <div className={styles.activeIndicator}>
                  {userInfo?.active ? (
                    <img src="/chat/online.png" alt="online" loading="lazy" />
                  ) : (
                    <img src="/chat/online.png" alt="offline" loading="lazy" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {messages.length === 0 && (
            <div className={styles.noConversations}>
              <img src="/chat/nochat.png" alt="No chat" />
              <h3>Ah, a fresh new inbox</h3>
              <p>
                You haven't started any conversations yet, but when you do,
                you'll find them here.
              </p>
            </div>
          )}

          <div
            ref={messagesContainerRef}
            className={styles.maineditorpart}
            data-lenis-prevent
          >
            <div className={styles.messageChat}>{renderMessages()}</div>
          </div>

          <div className={styles.maininputContainer}>
            <div className={styles.inputContainer}>
              <div className={styles.previmg}>
                {selectedFiles.map((file, index) =>
                  renderFilePreview(file, index)
                )}
              </div>

              <div className={styles.subinputContainer}>
                <div className={styles.mocoEditorDiv}>
                  <div className={styles.TextareaDiv}>
                    <textarea
                      ref={textAreaRef}
                      className={styles.input}
                      placeholder="Send Message..."
                      autoComplete="off"
                      onChange={handlePromptChange}
                      autoFocus
                      rows={getRows()}
                      value={inputMessage}
                      style={{ resize: "none" }}
                      onKeyPress={(e: any) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />

                    <div className={styles.emojiPickerContainer}>
                      {emojiPickerVisible && (
                        <div
                          className={styles.emojiPickerContainer}
                          ref={opendivRef}
                        >
                          <Picker
                            data={data}
                            onEmojiSelect={addEmoji}
                            skinTonePosition="none"
                            previewPosition="none"
                            maxFrequentRows={2}
                            emojiSize={24}
                            emojiButtonSize={36}
                            dynamicWidth={true}
                            perLine="7"
                          />
                        </div>
                      )}
                    </div>
                    <div className={styles.darkActions}>
                      <div className={styles.inDarkContainer}>
                        <button ref={btnRef} onClick={handleEmojiPickerToggle}>
                          <img
                            src="/chat/smile.png"
                            alt="smile"
                            loading="lazy"
                          />
                        </button>
                        <button
                          onClick={() => {
                            fileInputRef.current?.click();
                          }}
                        >
                          <img
                            src="/chat/upload.png"
                            alt="upload"
                            loading="lazy"
                          />
                        </button>

                        <input
                          type="file"
                          accept="image/*, .pdf, .doc, .docx, video/*, audio/*"
                          ref={fileInputRef}
                          onChange={handleFileSelect}
                          style={{ display: "none" }}
                          multiple
                        />
                      </div>
                      <div className={styles.sendButton}>
                        <button onClick={handleSendMessage}>Send</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWindow;
