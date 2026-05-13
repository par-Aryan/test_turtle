import React, { useState, useEffect, useRef } from "react";
import styles from "./slidebar.module.scss";
import { useNavigate, useSearchParams } from "@remix-run/react";
import axios from "axios";
import Cookies from "js-cookie";

const SlideBar = ({ setUserInfo, userInfo, setIsMobile, isMobile }: any) => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  // console.log(id);
  const [userSearch, setUserSearch] = useState("");
  const [chatItems, setChatItems] = useState([]);
  const [activeItemId, setActiveItemId] = useState(null);
  const [isOpen, setIsOpen] = useState(true);
  const [starActive, setStarActive] = useState(false);
  const [activePopupItem, setActivePopupItem] = useState(null);
  const navigate = useNavigate();

  // Ref for popup container
  const popupRef = useRef<any>(null);

  // Filter chat items based on search input
  const filteredChatItems = chatItems.filter((item: any) => {
    if (!userSearch.trim()) return true; // Show all items when search is empty

    const searchTerm = userSearch.toLowerCase();
    const serviceTitle = item.serviceId?.title?.toLowerCase() || "";
    const guestChatTitle = "ask 10turtle";

    // For guest chats (serviceId is null), search in "guest chat"
    if (!item.serviceId) {
      return guestChatTitle.includes(searchTerm);
    }

    // For regular chats, search in service title
    return serviceTitle.includes(searchTerm);
  });

  // Handle click outside to close popup
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setActivePopupItem(null);
      }
    };

    // Add event listener when popup is open
    if (activePopupItem) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside); // For mobile devices
    }

    // Cleanup event listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [activePopupItem]);

  const toggleStar = async (id: any) => {
    const token = localStorage.getItem("auth-token");
    setStarActive(!starActive);
    if (id) {
      try {
        const response = await axios.patch(
          `${process.env.VITE_BASE_URL}/chatroom/mark-favroite/${id}`,
          {
            headers: {
              Authorization: `${token}`,
            },
          }
        );
        console.log("Messages fetched successfully", response.data);
        getChatItems();
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    }
  };

  const handleItemClick = (item: any) => {
    setUserInfo(item);
    setActiveItemId(item._id);
    setIsMobile(true);
    navigate(`/supportchat?id=${item._id}`, {
      replace: true,
      preventScrollReset: true,
    });
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleDotsClick = (itemId: any, event: any) => {
    event.stopPropagation(); // Prevent event bubbling
    if (activePopupItem === itemId) {
      setActivePopupItem(null);
    } else {
      setActivePopupItem(itemId);
    }
  };

  const getChatItems = async () => {
    const isLoggedIn = Cookies.get("isLoggedIn") || "false";
    const deviceId = Cookies.get("guest-uuid");

    if (isLoggedIn !== "true") {
      try {
        const token = localStorage.getItem("auth-token");

        const response = await axios.get(
          `${process.env.VITE_BASE_URL}/chatRoom?deviceId=${deviceId}`,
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
        let activeChatItem = response.data.data.find(
          (item: any) => item._id === id
        );
        if (activeChatItem) {
          setActiveItemId(activeChatItem._id);
          setUserInfo(activeChatItem);
        }

        // let chatRoomId = response.data.data._id;
        // navigate(`/supportchat?id=${chatRoomId}`);
      } catch (error) {
        console.error("Error fetching chatRoomId:", error);
      }
    } else {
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
        let activeChatItem = response.data.data.find(
          (item: any) => item._id === id
        );
        if (activeChatItem) {
          setActiveItemId(activeChatItem._id);
          setUserInfo(activeChatItem);
        }

        // let chatRoomId = response.data.data._id;
        // navigate(`/supportchat?id=${chatRoomId}`);
      } catch (error) {
        console.error("Error fetching chatRoomId:", error);
      }
    }
  };

  useEffect(() => {
    if (id) {
      getChatItems();
      setIsMobile(true);
    }
  }, [id]);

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

  // Helper function to get display title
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
      <div
        className={`${styles.sidebar} ${isOpen ? styles.open : styles.close} ${
          isMobile ? styles.clicktomobilehide : ""
        }`}
      >
        <div className={styles.headingDiv}>
          <div className={styles.heading}>
            {isOpen && <p>Chat History</p>}

            <div className={styles.toggleButton} onClick={toggleSidebar}>
              {isOpen ? (
                <img src="/chat/lefts.png" loading="lazy" alt="Open" />
              ) : (
                <img src="/chat/rights.png" loading="lazy" alt="Closed" />
              )}
            </div>
          </div>
        </div>
        <div className={styles.userInfoclose}>
          {!isOpen &&
            filteredChatItems?.map((item: any) => (
              <div
                key={item._id}
                onClick={() => handleItemClick(item)}
                className={styles.modelItem1}
                style={{
                  backgroundColor: activeItemId === item._id ? "#d5d5d5" : "",
                }}
              >
                <img
                  src={getDisplayImage(item)}
                  alt={getDisplayTitle(item)}
                  className={styles.modelAvatar1}
                />
              </div>
            ))}
        </div>
        {isOpen && (
          <div className={styles.modelList}>
            <div className={styles.searchSection}>
              <div className={styles.searchInputGroup}>
                <img src="/chat/search.png" alt="searchlogo" />
                <input
                  type="text"
                  placeholder="Search by title"
                  className={styles.filterInput}
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.mainmodelContainer} data-lenis-prevent>
              {filteredChatItems.length === 0 ? (
                <>
                  <div className={styles.noConversations}>
                    <img
                      src="/chat/noconversations.png"
                      alt="No Conversations"
                    />
                    <h3>
                      {userSearch ? "No Results Found" : "No Conversations"}
                    </h3>
                    <p>
                      {userSearch
                        ? `No conversations found matching "${userSearch}"`
                        : 'There are no conversation under "All Messages"'}
                    </p>
                  </div>
                </>
              ) : (
                filteredChatItems?.map((item: any) => (
                  <div
                    key={item._id}
                    onClick={() => handleItemClick(item)}
                    className={styles.modelItem}
                    style={{
                      backgroundColor:
                        activeItemId === item._id ? "#d5d5d5" : "",
                    }}
                  >
                    <div className={styles.modelAvatar}>
                      <img
                        src={getDisplayImage(item)}
                        alt={getDisplayTitle(item)}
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
                      {isOpen && (
                        <>
                          <div className={styles.modelContainer}>
                            <div className={styles.models}>
                              <div className={styles.modelHeader}>
                                <h1>{getDisplayTitle(item)}</h1>
                              </div>
                              {/* <h2>{item.category}</h2> */}
                              <p>{getDisplayMessage(item)}</p>
                            </div>
                            <div className={styles.modelActions}>
                              <div
                                className={styles.starDiv}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleStar(item._id);
                                }}
                              >
                                {item.isFavorite === true ? (
                                  <img
                                    src="/chat/fillstar.png"
                                    loading="lazy"
                                    alt="filled star"
                                  />
                                ) : (
                                  <img
                                    src="/chat/star.png"
                                    loading="lazy"
                                    alt="star"
                                  />
                                )}
                              </div>

                              {/* <div className={styles.dotsDiv} ref={popupRef}>
                                <img
                                  onClick={(e) => handleDotsClick(item._id, e)}
                                  src="/chat/dots.png"
                                  loading="lazy"
                                  alt="menu"
                                />
                                {activePopupItem === item._id && (
                                  <div
                                    className={styles.popupDiv}
                                    onClick={(e) => {
                                      console.log("Popup div clicked");
                                      e.stopPropagation();
                                    }}
                                  >
                                    <div
                                      className={styles.popitem}
                                      onMouseDown={(e) => {
                                        console.log("Mouse down on unread");
                                        e.preventDefault();
                                        e.stopPropagation();
                                        console.log("Mark as unread:", item.id);
                                        alert("Mark as unread: " + item.id);
                                        setActivePopupItem(null);
                                      }}
                                    >
                                      <img src="/chat/mark.png" alt="" />
                                      <p>Mark as unread</p>
                                    </div>
                                    <div
                                      className={styles.popitem}
                                      onMouseDown={(e) => {
                                        console.log("Mouse down on archive");
                                        e.preventDefault();
                                        e.stopPropagation();
                                        console.log(
                                          "Move to archive:",
                                          item.id
                                        );
                                        alert("Move to archive: " + item.id);
                                        setActivePopupItem(null);
                                      }}
                                    >
                                      <img src="/chat/achive.png" alt="" />
                                      <p>Move to archive</p>
                                    </div>
                                    <div
                                      className={styles.popitem}
                                      onMouseDown={(e) => {
                                        console.log("Mouse down on delete");
                                        e.preventDefault();
                                        e.stopPropagation();
                                        console.log("Delete:", item.id);
                                        alert("Delete: " + item.id);
                                        setActiveItemId(null);
                                      }}
                                    >
                                      <img src="/chat/trash.png" alt="" />
                                      <p>Delete</p>
                                    </div>
                                  </div>
                                )}
                              </div> */}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SlideBar;
