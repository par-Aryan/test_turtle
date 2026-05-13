import React, { useEffect, useRef, useState } from "react";
import { useLocation, Link, useNavigate } from "@remix-run/react"; // Remix routing
import { createPortal } from "react-dom";
import Cookies from "js-cookie";
import { usePromptContext } from "../../context/Context"; // Adjusted path
import setAuthHeader from "../../utils/setAuth"; // Adjusted path
import axios from "axios";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import CategoryMenuBar from "./CategoryMenuBar"; // Ensure this is compatible
import Login from "../Login/Login"; // Adjust path if needed
import style from "./Header2.module.scss"; // Plain CSS (create this file)
import MessagePopup from "./MessagePopup";
import Notifications from "./Notifications";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import AuthInitializer from "components/AuthInitializer/AuthInitializer";
// import { io, Socket } from "socket.io-client";
import GoogleTranslate from "components/GoogleTranslate/GoogleTranslate";
import { useSocket } from "hooks/SocketProvider";
import { v4 as uuidv4 } from "uuid";
import LiquidGlass from "components/LiquidGlass/LiquidGlass";

// export function links() {
//   return [{ rel: "stylesheet", href: styles }];
// }

const Header2 = ({ loaderData }: any) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup on component unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);
  const [isProfilePopupOpen, setIsProfilePopupOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);

  const isLoggedIn = Cookies.get("isLoggedIn");
  const { userData, setUserData, setUnreadMsgCount, unreadMsgCount } =
    usePromptContext();
  const location = useLocation(); // Remix equivalent to useRouter
  const { pathname } = location;
  const [show, setShow] = useState(true);
  const [scrolledPastHowWork, setScrolledPastHowWork] = useState(false);
  const lastScrollYRef = useRef(0);
  const scrollRafRef = useRef<number | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isBallPopupOpen, setIsBallPopupOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);
  const openPopup = () => {
    setIsPopupOpen(!isPopupOpen);
    setIsBallPopupOpen(false);
  };
  const closePopup = () => setIsPopupOpen(false);

  const openBallPopup = () => {
    setIsBallPopupOpen(!isBallPopupOpen);
    setIsPopupOpen(false);
  };
  const closeBallPopup = () => setIsBallPopupOpen(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (token) {
      setAuthHeader(token);
    }
    if (isLoggedIn) {
      const userRequest = axios.get(`${process.env.VITE_BASE_URL}/user`);
      const unreadMessagesRequest = axios.get(
        `${process.env.VITE_BASE_URL}/message/total-unread-messages`,
      );

      Promise.all([userRequest, unreadMessagesRequest])
        .then(([userRes, unreadMessagesRes]) => {
          setUserData(userRes.data);
          setUnreadMsgCount(unreadMessagesRes.data.totalUnreadMessages);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [isLoggedIn, setUserData]);

  useEffect(() => {
    const SCROLL_DELTA_THRESHOLD = 8;
    const HIDE_AFTER_SCROLL = 80;

    lastScrollYRef.current = window.scrollY || 0;

    const handleScroll = () => {
      if (scrollRafRef.current !== null) return;

      scrollRafRef.current = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY || 0;
        const delta = currentScrollY - lastScrollYRef.current;
        const absDelta = Math.abs(delta);

        if (currentScrollY <= 10) {
          setScrolledPastHowWork(false);
          setShow(true);
          lastScrollYRef.current = 0;
          scrollRafRef.current = null;
          return;
        }

        setScrolledPastHowWork(true);

        if (absDelta >= SCROLL_DELTA_THRESHOLD) {
          if (delta > 0 && currentScrollY > HIDE_AFTER_SCROLL) {
            setShow(false);
          } else if (delta < 0) {
            setShow(true);
          }

          lastScrollYRef.current = currentScrollY;
        }

        scrollRafRef.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  // console.log(scrolledPastHowWork);

  const handleClickOutsideProfile = (e: any) => {
    if (
      isProfilePopupOpen &&
      !e.target.closest(`.${style.downicon}`) &&
      !e.target.closest(`.${style.headProMainDiv}`)
    ) {
      setIsProfilePopupOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutsideProfile);
    return () =>
      document.removeEventListener("click", handleClickOutsideProfile);
  }, [isProfilePopupOpen]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    Cookies.remove("isLoggedIn");
    window.location.href = "/"; // Remix prefers navigation via Link, but this works
  };

  const isSupportChat = pathname === "/supportchat";

  const isHeroSection = pathname === "/" || pathname === "/work";

  // const menuItems = [
  //   {
  //     id: 1,
  //     name: "Electronics",
  //     subcategories: [
  //       { id: 11, name: "Phones", link: "/category/phones" },
  //       { id: 12, name: "Laptops", link: "/category/laptops" },
  //       { id: 13, name: "Tablets", link: "/category/tablets" },
  //     ],
  //   },
  //   {
  //     id: 2,
  //     name: "Clothing",
  //     subcategories: [
  //       { id: 21, name: "Men", link: "/category/men" },
  //       { id: 22, name: "Women", link: "/category/women" },
  //       { id: 23, name: "Kids", link: "/category/kids" },
  //     ],
  //   },
  //   // Add more categories as needed
  // ];

  const menuItems =
    loaderData &&
    loaderData?.categories?.map((item: any) => ({
      id: item._id,
      name: item.mainCategory,
      titleUrl: item.titleUrl,
      subcategories: item.subCategories.map((subcat: any) => ({
        id: subcat._id,
        name: subcat.title,
        titleUrl: subcat.titleUrl,
        link: `/category/${subcat._id}`,
      })),
    }));

  // Additional static menu items
  const additionalStaticItems = [
    { id: "home", name: "Home", link: "/" },
    { id: "about", name: "About", link: "/about" },
    { id: "work", name: "Work", link: "/work" },
    { id: "contact", name: "Contact", link: "/contact" },
    { id: "service", name: "Service", link: "/service" },
    { id: "whyturtle", name: "Why 10turtle", link: "/whyturtle" },
    { id: "career", name: "Career", link: "/career" },
    { id: "growthpartner", name: "Our Partners", link: "/growthpartner" },
  ];

  // Combine all menu items
  // const menuItems = [...dynamicMenuItems];
  const [openCategory, setOpenCategory] = useState(null);
  const toggleCategory = (categoryId: any) => {
    setOpenCategory(openCategory === categoryId ? null : categoryId);
  };

  const { showCategoryMenu } = usePromptContext();

  // Check if we're on the home page
  const isHomePage = location.pathname === "/";

  // Determine if CategoryMenuBar should be visible
  const shouldShowCategoryMenu = !isHomePage || showCategoryMenu;

  // const socketRef = useRef<Socket | null>(null);
  // const [permission, setPermission] = useState("default");
  // const requestPermission = async () => {
  //   if (permission !== "granted" && permission !== "denied") {
  //     const result = await Notification.requestPermission();
  //     setPermission(result);
  //   }
  // };
  // const sendNotification = (message: any) => {
  //   if (permission === "granted") {
  //     new Notification(message);
  //   }
  // };

  // const setupSocket = () => {
  //   const token = localStorage.getItem("auth-token");
  //   if (!token) return;

  //   // Close existing socket connection if any
  //   if (socketRef.current) {
  //     socketRef.current.disconnect();
  //   }

  //   // Create new socket connection
  //   const socket = io(process.env.VITE_BASE_URL, {
  //     auth: {
  //       token: token,
  //     },
  //     transports: ["websocket"],
  //   });

  //   // Socket event listeners
  //   socket.on("connect", () => {
  //     console.log("Socket connected:", socket.id);
  //     // const
  //     // Join the chat room
  //     if (userData._id) {
  //       socket.emit("auth", userData._id);
  //     }
  //   });

  //   socket.on("new_message", (data: any) => {
  //     console.log("New message received:", data);
  //     sendNotification(`New Message received.`);
  //   });

  //   socket.on("disconnect", () => {
  //     console.log("Socket disconnected");
  //   });

  //   socket.on("connect_error", (error: any) => {
  //     console.error("Socket connection error:", error);
  //   });

  //   socketRef.current = socket;
  // };
  // // console.log("Header2 mounted", userData);
  // useEffect(() => {
  //   if (!userData) {
  //     return;
  //   }
  //   requestPermission();
  //   const initializeChat = async () => {
  //     setupSocket();
  //   };

  //   if (userData) {
  //     initializeChat();
  //   }

  //   // Cleanup function
  //   return () => {
  //     if (socketRef.current) {
  //       socketRef.current.disconnect();
  //     }
  //   };
  // }, [userData]);
  const { connectSocket, disconnectSocket } = useSocket();
  useEffect(() => {
    if (!userData) {
      return;
    }
    if (userData._id) {
      connectSocket(userData._id);
    }

    // Cleanup on unmount
    return () => {
      disconnectSocket();
    };
  }, [userData]);

  const getOrGenerateUUID = () => {
    // Check if UUID exists in localStorage
    let uuid: any = localStorage.getItem("guest-uuid");

    // If not in localStorage, check cookies
    if (!uuid) {
      uuid = Cookies.get("guest-uuid");
    }

    // If no UUID found, generate a new one
    if (!uuid) {
      uuid = uuidv4();
      // Save the new UUID to both localStorage and cookies
      localStorage.setItem("guest-uuid", uuid);
      Cookies.set("guest-uuid", uuid, { expires: 365 });
    }

    return uuid;
  };

  const createChatRoom = async () => {
    try {
      const token = localStorage.getItem("auth-token");
      const guestUUID = getOrGenerateUUID();

      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/chatRoom/guest`,
        {
          deviceId: guestUUID,
        },
        {
          headers: {
            Authorization: `${token}`,
          },
        },
      );
      // setChatRoomId(response.data.data._id);
      // setLastMessage(response.data.data.lastMessage);
      let chatRoomId = response.data.data._id;
      navigate(`/supportchat?id=${chatRoomId}`);
      setIsMenuOpen(false);
    } catch (error) {
      console.error("Error fetching chatRoomId:", error);
    }
  };

  return (
    <>
      <AuthInitializer />
      <div
        // className={`${style.clrCon} ${isSupportChat ? style.headerChat : ""}`}
        className={`${style.clrCon} ${
          scrolledPastHowWork ? style.scrolled : ""
        } ${isSupportChat ? style.headerChat : ""} ${
          show ? `${style.visible}` : `${style.hidden}`
        }`}
        // style={
        //   pathname === "/work"
        //     ? { background: "none" }
        //     : { background: "rgba(255, 255, 255, 0.97)" }
        // }
      >
        <div className={style.containerNew}>
          <LiquidGlass
            brightness={1}
            blur={5}
            contrast={1}
            elasticity={0.5}
            borderRadius={isMobile ? 20 : 28}
          >
            <div className={style.container}>
              <Link to="/">
                <div className={style.logo}>
                  <img
                    // src={
                    //   isHeroSection && !scrolledPastHowWork
                    //     ? "/logo1.svg"
                    //     : "/logo.svg"
                    // }
                    src={"/logo1.svg"}
                    alt="10turtle – Best Website Design & Development Company In UAE"
                    className={style.logoDesktop}
                  />
                  <img
                    src={"/logo1.svg"}
                    className={style.logoMobile}
                    alt="10turtle – Best Website Design & Development Company In UAE"
                  />
                </div>
              </Link>

              <div className={style.menuFlex}>
                <div
                  // className={`${style.menuCon} ${
                  //   isMenuOpen ? style.mobileMenuOpen : ""
                  // }`}
                  className={`${style.menuCon}`}
                >
                  <ul
                    // className={`${style.menuSub} ${
                    //   isHeroSection && !scrolledPastHowWork
                    //     ? style.colorWhite
                    //     : ""
                    // }`}
                    className={`${style.menuSub} ${style.colorWhite} `}
                  >
                    <Link to="/service/ai-services/chatbot-development/ai-chatbot-development">
                      <li
                        // className={` ${
                        //   isHeroSection && !scrolledPastHowWork
                        //     ? style.colorWhite
                        //     : ""
                        // } ${style.chatbotButton} `}
                        className={`${style.chatbotButton} ${style.colorWhite}`}
                      >
                        AI Chatbot <img src="/new.gif" alt="10turtle new" />
                      </li>
                    </Link>
                    <Link to="/work">
                      <li className={pathname === "/work" ? style.active : ""}>
                        Work
                      </li>
                    </Link>
                    <Link to="/service">
                      <li
                        className={pathname === "/service" ? style.active : ""}
                      >
                        Services
                      </li>
                    </Link>
                    {/* <Link href="/scope">
                  <a>
                    <li className={pathname === "/scope" ? style.active : ""}>
                      Scope
                    </li>
                  </a>
                </Link> */}
                    {/* <Link to="/pricing">
                  <li className={pathname === "/pricing" ? style.active : ""}>
                    Pricing
                  </li>
                </Link> */}
                    {/* <Link to="/whyturtle">
                  <li className={pathname === "/whyturtle" ? style.active : ""}>
                    Why 10turtle
                  </li>
                </Link> */}
                    <Link to="/contact">
                      <li
                        className={pathname === "/contact" ? style.active : ""}
                      >
                        Contact
                      </li>
                    </Link>
                    <Link to="/growthpartner">
                      <li
                        className={
                          pathname === "/growthpartner" ? style.active : ""
                        }
                      >
                        Our Partners
                      </li>
                    </Link>
                  </ul>
                </div>
              </div>
              {/* <GoogleTranslate /> */}
              <div className={style.rightMenu}>
                {isLoggedIn && (
                  <>
                    {/* <img
                  src="/header/notification.png"
                  alt="10turtle"
                  className={style.Icons}
                  onClick={openBallPopup}
                /> */}

                    <div className={style.messageIconDiv}>
                      <img
                        className={`${style.Icons} ${style.logoDesktop}`}
                        // src={
                        //   isHeroSection && !scrolledPastHowWork
                        //     ? "/header/messagewhite.svg"
                        //     : "/header/message.svg"
                        // }
                        src={"/header/messagewhite.svg"}
                        alt="10turtle"
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          openPopup();
                        }}
                      />
                      <img
                        className={`${style.Icons} ${style.logoMobile}`}
                        src={"/header/messagewhite.svg"}
                        alt="10turtle"
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          openPopup();
                        }}
                      />
                      {unreadMsgCount > 0 && (
                        <div className={style.count}>
                          <p>{unreadMsgCount}</p>
                        </div>
                      )}
                    </div>
                  </>
                )}
                {/* {isLoggedIn && ( */}
                <Link
                  to="/wishlist"
                  style={{ width: "24px", height: "24px" }}
                  className={`${isHeroSection ? style.colorWhite : ""}`}
                >
                  <img
                    // src={
                    //   isHeroSection && !scrolledPastHowWork
                    //     ? "/header/heartwhite.svg"
                    //     : "/header/heart.svg"
                    // }
                    src={"/header/heartwhite.svg"}
                    alt="10turtle"
                    className={style.logoDesktop}
                  />
                  <img
                    src={"/header/heartwhite.svg"}
                    alt="10turtle"
                    className={style.logoMobile}
                  />
                </Link>
                <div className={style.searchLogo}>
                  {!isMobile && (
                    <MessagePopup isOpen={isPopupOpen} onClose={closePopup} />
                  )}
                  {/* <Notifications
                isOpen={isBallPopupOpen}
                onClose={closeBallPopup}
              /> */}
                  <Link to="/search">
                    <img
                      // src={
                      //   isHeroSection && !scrolledPastHowWork
                      //     ? "/header/searchwhite.svg"
                      //     : "/header/search.svg"
                      // }
                      src={"/header/searchwhite.svg"}
                      alt="10turtle"
                    />
                  </Link>

                  {isProfilePopupOpen && (
                    <div
                      className={style.mainprofilepopup}
                      onMouseLeave={() =>
                        setIsProfilePopupOpen(!isProfilePopupOpen)
                      }
                    >
                      <div className={style.profilepopup}>
                        <div className={style.setting}>
                          <img
                            src={
                              userData?.profileImage?.imageURL
                                ? `${process.env.PUBLIC_IMAGE_URL}/${userData?.profileImage?.imageURL}`
                                : "/icons/user.svg"
                            }
                            loading="lazy"
                            alt="10turtle"
                          />
                          <Link to="/myorder">
                            <p>My Payment</p>
                          </Link>
                        </div>

                        <div className={style.setting} onClick={handleLogout}>
                          <img
                            src="/logout.svg"
                            loading="lazy"
                            alt="10turtle"
                          />
                          <p>Logout</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {/* Mobile Menu  */}

                <div
                  className={`${style.hamburgerMenu} ${
                    isMenuOpen ? style.open : ""
                  }`}
                  onClick={toggleMenu}
                  // className={style.mobileMenuIcon}
                >
                  {/* <AiOutlineMenu onClick={toggleMenu} /> */}

                  <span></span>
                  <span></span>
                  <span></span>
                  {isProfilePopupOpen && (
                    <div
                      className={style.mainprofilepopup}
                      onMouseLeave={() =>
                        setIsProfilePopupOpen(!isProfilePopupOpen)
                      }
                    >
                      <div className={style.profilepopup}>
                        <div className={style.setting}>
                          <img
                            src={
                              userData?.profileImage?.imageURL
                                ? `${process.env.PUBLIC_IMAGE_URL}/${userData?.profileImage?.imageURL}`
                                : "/icons/user.svg"
                            }
                            loading="lazy"
                            alt="10turtle"
                          />
                          <Link to="/myorder">
                            <p>My Payment</p>
                          </Link>
                        </div>

                        <div className={style.setting} onClick={handleLogout}>
                          <img
                            src="/logout.svg"
                            loading="lazy"
                            alt="10turtle"
                          />
                          <p>Logout</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {isLoggedIn ? (
                  <SkeletonTheme baseColor="#e2e8f0" highlightColor="#fff">
                    <div
                      className={style.profilediv}
                      onMouseEnter={() =>
                        setIsProfilePopupOpen(!isProfilePopupOpen)
                      }
                    >
                      {!userData ? (
                        <Skeleton width={40} height={20} borderRadius={30} />
                      ) : (
                        <div className={style.proname}>
                          <img
                            src={
                              userData?.profileImage?.imageURL
                                ? `${process.env.PUBLIC_IMAGE_URL}/${userData?.profileImage?.imageURL}`
                                : "/icons/user.svg"
                            }
                            loading="lazy"
                            alt="profile image"
                          />
                          <p
                            // className={`${
                            //   isHeroSection && !scrolledPastHowWork
                            //     ? style.colorWhite
                            //     : ""
                            // }`}
                            className={`${style.colorWhite}`}
                          >{`${userData?.firstName} ${userData?.lastName}`}</p>
                        </div>
                      )}

                      <div className={style.seeprofile}>
                        {
                          isProfilePopupOpen
                            ? ""
                            : // <GoChevronUp className={style.downicon} />
                              ""
                          // <GoChevronDown className={style.downicon} />
                        }
                      </div>
                    </div>
                  </SkeletonTheme>
                ) : (
                  <>
                    <div
                      className={style.btnCon}
                      onClick={() => setIsLogin(true)}
                    >
                      <button
                        // className={`${style.signInBtn} ${
                        //   isHeroSection && !scrolledPastHowWork
                        //     ? style.colorWhite
                        //     : ""
                        // }`}
                        className={`${style.signInBtn} ${style.colorWhite}`}
                      >
                        Login
                      </button>

                      <button
                        onClick={() => setIsLogin(true)}
                        className={style.mobilesignInBtn}
                      >
                        <img src="/header/userloginwhite.svg" alt="user" />
                      </button>
                    </div>
                  </>
                )}
                <div className={style.btnBookCall} onClick={createChatRoom}>
                  <button className={style.bookCallBtn}>
                    Start Free Trial
                  </button>
                  <img src="/header/arrowright.svg" alt="10turtle" />
                </div>
              </div>
            </div>
            {!["/supportchat", "/work"].some((path) =>
              pathname.startsWith(path),
            ) &&
              (pathname !== "/" || showCategoryMenu) && (
                <CategoryMenuBar loaderData={loaderData} />
              )}
          </LiquidGlass>
        </div>
      </div>

      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!,
        )}

      {isMenuOpen && (
        <div
          className={`${style.menu} ${isMenuOpen ? `${style.open}` : ""}`}
          data-lenis-prevent
        >
          {/* Additional static menu items first */}
          <ul className={style.menuList}>
            {additionalStaticItems.map((item) => (
              <li key={item.id} className={style.menuItem}>
                <div className={style.simpleItem}>
                  <Link to={item.link} onClick={toggleMenu}>
                    {item.name}
                  </Link>
                </div>
              </li>
            ))}

            <button className={style.chatBtn} onClick={createChatRoom}>
              Direct Chat to Executive
            </button>
          </ul>

          <div className={style.divider}></div>

          {/* Categories with subcategories */}
          <ul className={style.menuList}>
            {menuItems &&
              menuItems.map((category: any) => (
                <li key={category.id} className={style.menuItem}>
                  <div className={`${style.categoryHeader}`}>
                    <Link
                      to={`/service/${category.titleUrl}`}
                      onClick={toggleMenu}
                    >
                      {category.name}
                    </Link>
                    <span onClick={() => toggleCategory(category.id)}>
                      {openCategory === category.id ? (
                        <FaChevronUp size={15} />
                      ) : (
                        <FaChevronDown size={15} />
                      )}
                    </span>
                  </div>

                  {openCategory === category.id && (
                    <ul className={style.submenu}>
                      {category.subcategories.map((subcat: any) => (
                        <li key={subcat.id}>
                          <Link
                            to={`/service/${category.titleUrl}/${subcat.titleUrl}`}
                            onClick={toggleMenu}
                          >
                            {subcat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
          </ul>
        </div>
      )}
      <div className={style.mobileMenuIcon}>
        {isMobile && <MessagePopup isOpen={isPopupOpen} onClose={closePopup} />}
      </div>
    </>
  );
};

export default Header2;
