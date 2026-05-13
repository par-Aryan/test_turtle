import React, { useEffect, useState, useRef } from "react";
import styles from "./messagepopup.module.scss";
import { IoClose } from "react-icons/io5";
import axios from "axios";
import { Link } from "@remix-run/react";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";
import { usePromptContext } from "context/Context";

const data = [
  {
    id: 1,
    icon: "/missionlogo.png",
    title: "Business Logo Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 3,
    icon: "/chat/star.png",
    title: "Welcome to picnic",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: true,
  },
  {
    id: 3,
    icon: "/missionlogo.png",
    title: "Welcome to picnic",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: true,
  },
  {
    id: 3,
    icon: "/missionlogo.png",
    title: "Welcome to picnic",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: true,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
  {
    id: 2,
    icon: "/missionlogo.png",
    title: "Packaging Design",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: false,
  },
];

const MessagePopup = ({ isOpen, onClose }: any) => {
  const [chatItems, setChatItems] = useState([]);
  const { setUnreadMsgCount } = usePromptContext();

  const getChatItems = async () => {
    try {
      const token = localStorage.getItem("auth-token");

      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/chatRoom`,
        // {
        //   serviceId: id,
        // },
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );
      console.log("Chat items fetched successfully:", response.data.data);
      setChatItems(response.data.data);
      // let activeChatItem = response.data.data.find(
      //   (item: any) => item._id === id
      // );
      // setActiveItemId(activeChatItem._id);
      // setUserInfo(activeChatItem);

      // let chatRoomId = response.data.data._id;
      // navigate(`/supportchat?id=${chatRoomId}`);
    } catch (error) {
      console.error("Error fetching chatRoomId:", error);
    }
  };

  useEffect(() => {
    if (isOpen) {
      getChatItems();
    }
  }, [isOpen]);

  // Handle outside click - Method 1: Using refs
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Handle outside click - Method 2: Direct overlay click
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Check if clicked element has the overlay class
    if (
      (e.target as HTMLElement).classList.contains(styles.mainDiv.split(" ")[0])
    ) {
      onClose();
    }
  };
  // useEffect(() => {
  //   if (isOpen) {
  //     getChatItems();
  //     // Disable background scroll when popup is open
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     // Re-enable background scroll when popup is closed
  //     document.body.style.overflow = "auto";
  //   }

  //   // Cleanup on component unmount
  //   return () => {
  //     document.body.style.overflow = "auto";
  //   };
  // }, [isOpen]);

  function getFileType(fileName: any) {
    console.log("File Name:", fileName);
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
      exe: "exe",
      msi: "msi",
      deb: "deb",
      dmg: "dmg",
      pkg: "pkg",
      appimage: "appimage",
    };

    return mediaTypes[extension] || "Not Available";
  }

  const readMsg = (msg: any) => {
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/message/mark-read/${msg._id}`, // Adjust env variable access
    })
      .then((res) => {
        console.log("User data fetched successfully:", res.data);
        axios({
          method: "get",
          url: `${process.env.VITE_BASE_URL}/message/total-unread-messages`, // Adjust env variable access
        })
          .then((res) => {
            console.log("User data fetched successfully:", res.data);
            setUnreadMsgCount(res.data.totalUnreadMessages);
            // setUserData(res.data);
          })
          .catch((error) => {
            console.log(error);
          });
        // setUserData(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getDisplayTitle = (item: any) => {
    return item.serviceId?.title || "Ask 10turtle";
  };

  // Helper function to get display image
  const getDisplayImage = (item: any) => {
    if (item.serviceId?.bannerImage) {
      return `${process.env.PUBLIC_IMAGE_URL}/${item.serviceId.bannerImage}`;
    }
    return "/chatbot.svg";
  };

  // Helper function to get display message
  const getDisplayMessage = (item: any) => {
    if (item?.lastMessage?.message) {
      return item.lastMessage.message;
    }
    if (item?.lastMessage?.media?.length > 0) {
      return getFileType(item.lastMessage.media[0]);
    }
    return "No messages yet";
  };

  return (
    <>
      {isOpen && (
        <div className={styles.mainDiv} onClick={handleOverlayClick}>
          <div className={styles.subDiv} ref={popupRef}>
            <div className={styles.messageContainer}>
              <div className={styles.messageHeding}>
                <h2>Message</h2>
                <IoClose onClick={onClose} className={styles.closeBtn} />
              </div>
              <div className={styles.mainmodelContainer} data-lenis-prevent>
                {chatItems.length > 0 &&
                  chatItems?.map((item: any) => (
                    <Link
                      to={`/supportchat?id=${item._id}`}
                      key={item._id}
                      className={styles.modelItem}
                      onClick={() => {
                        onClose();
                        readMsg(item);
                      }}
                    >
                      <div className={styles.modelAvatar}>
                        {/* <img
                          src={
                            `${process.env.PUBLIC_IMAGE_URL}/${item.serviceId.bannerImage}` ||
                            "/missionlogo.png"
                          }
                          alt={item.serviceId.title}
                        /> */}
                        <BlurhashImage
                          src={getDisplayImage(item)}
                          alt={getDisplayTitle(item)}
                          className={styles.mainImage}
                          blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["} // Default blurhash or from your API
                        />
                        {/* <div className={styles.activeIndicator}>
                        {item.active ? (
                          <img src="/chat/online.png" alt="online" />
                        ) : (
                          <img src="/chat/ofline.png" alt="ofline" />
                        )}
                      </div> */}
                      </div>
                      <div className={styles.modelDetails}>
                        <>
                          <div className={styles.modelContainer}>
                            <div className={styles.models}>
                              <div className={styles.modelHeader}>
                                <h1>{getDisplayTitle(item)}</h1>
                              </div>
                              <div className={styles.modelDiv}>
                                <h2>
                                  {getDisplayMessage(item) ||
                                    getFileType(
                                      item?.lastMessage?.media[0]
                                        ? item?.lastMessage?.media[0]
                                        : "other.other"
                                    )}
                                </h2>
                                {item?.unreadCount > 0 && (
                                  <div className={styles.count}>
                                    <p>{item?.unreadCount}</p>
                                  </div>
                                )}
                              </div>
                              {/* <p>{item.description}</p> */}
                            </div>
                          </div>
                        </>
                      </div>
                    </Link>
                  ))}
              </div>
              {chatItems.length === 0 && (
                <p className={styles.NoChat}>No Chat Found</p>
              )}
            </div>
            {/* <div className={styles.messageBtn}>
              <button>View in message center</button>
            </div> */}
          </div>
        </div>
      )}
    </>
  );
};

export default MessagePopup;
