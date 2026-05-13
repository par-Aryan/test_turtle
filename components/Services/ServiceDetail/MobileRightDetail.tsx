import React, { Suspense, useEffect, useRef, useState } from "react";
import styles from "./mobilerightdetail.module.scss";
import { IoClose } from "react-icons/io5";
const Tooltip = React.lazy(() => import("antd/lib/tooltip"));
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import { Link, useNavigate } from "@remix-run/react";
import toast from "react-hot-toast";
import axios from "axios";
import Cookies from "js-cookie";
import { createPortal } from "react-dom";
import Login from "components/Login/Login";
import {
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaTelegram,
  FaEnvelope,
} from "react-icons/fa";
import MessageModal from "./MessageModal/MessageModal";

// const features = [
//   "Functional website",
//   "5 Page",
//   "Responsive design",
//   "1 plugin/extension",
//   "Content upload",
//   "Free domain for 1 year",
//   "Basic SEO setup",
//   "Contact form integration",
//   "Social media links",
//   "Mobile optimization",
// ];

const stats = [
  {
    icon: "/service/repeat.png",
    alt: "Repeat Buyers Icon",
    value: "50%",
    label: "Repeat Buyers",
  },
  {
    icon: "/service/response.png",
    alt: "Response Time Icon",
    value: "30min",
    label: "Response Time",
  },
  {
    icon: "/service/order.png",
    alt: "Orders Icon",
    value: "7 orders",
    label: "past 24 hours",
  },
];

const MobileRightDetail = ({ gigDataDetail }: any) => {
  const [isshareOpen, setIsShareOpen] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [iscouponOpen, setCouponOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const opendivRef = useRef<any>(null);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [wishlistStates, setWishlistStates] = useState<{
    [key: string]: boolean;
  }>({});
  const [isLogin, setIsLogin] = useState(false);

  // Determine how many features to show initially
  const initialFeaturesCount = 5;

  // Get the features to display based on current state
  const displayedFeatures = showAllFeatures
    ? gigDataDetail?.featureId
    : gigDataDetail?.featureId?.slice(0, initialFeaturesCount);

  useEffect(() => {
    const handler = (e: any) => {
      if (opendivRef.current && !opendivRef.current.contains(e.target)) {
        setIsShareOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  const toggleSharePopup = () => {
    setIsShareOpen(!isshareOpen);
  };
  const toggleCouponPopup = () => {
    setCouponOpen(!iscouponOpen);
  };

  const toggleFeatures = () => {
    setShowAllFeatures(!showAllFeatures);
  };

  const handleCopy = () => {
    const url = window.location.href; // Get the current URL
    try {
      // Create a temporary input element
      const tempInput = document.createElement("input");
      tempInput.value = url;
      document.body.appendChild(tempInput);
      // Select and copy the text
      tempInput.select();
      document.execCommand("copy");
      // Remove the temporary element
      document.body.removeChild(tempInput);
      // Update state
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };
  // Function to handle wishlist toggle
  const handleWishlistToggle = async (
    serviceId: string,
    currentWishlistStatus: boolean,
  ) => {
    const token = localStorage.getItem("auth-token");

    try {
      // Determine which endpoint to use based on current wishlist status
      const endpoint = currentWishlistStatus
        ? `${process.env.VITE_BASE_URL}/wishlist/remove` // If already wishlisted, remove it
        : `${process.env.VITE_BASE_URL}/wishlist/add`; // If not wishlisted, add it

      const response = await axios.post(
        endpoint,
        {
          service: serviceId,
        },
        {
          headers: {
            Authorization: token ? `${token}` : "",
          },
        },
      );

      if (response.status === 200 || response.status === 201) {
        // Update local state to toggle wishlist status
        setWishlistStates((prev) => ({
          ...prev,
          [serviceId]: !currentWishlistStatus,
        }));

        // You can also handle the response data if needed
        toast.success(
          currentWishlistStatus ? "Removed from wishlist" : "Added to wishlist",
          {
            duration: 4000,

            // Custom Icon
            icon: currentWishlistStatus ? "❌" : "✅",

            // Aria
            ariaProps: {
              role: "status",
              "aria-live": "polite",
            },

            // Additional Configuration
            removeDelay: 1000,
          },
        );
        // console.log(
        //   currentWishlistStatus
        //     ? "Removed from wishlist:"
        //     : "Added to wishlist:",
        //   response.data
        // );
      } else {
        console.error("Failed to update wishlist");
        toast.error("Something went wrong");
        // Handle error - show toast notification or alert
      }
    } catch (error) {
      console.error("Error updating wishlist:", error);
      // Handle error - show toast notification or alert
    }
  };
  const isWishlisted =
    wishlistStates[gigDataDetail.serviceId._id] !== undefined
      ? wishlistStates[gigDataDetail.serviceId._id]
      : gigDataDetail.isWishlist;

  useEffect(() => {
    if (isshareOpen || isMessageModalOpen) {
      // Disable scroll
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scroll
      document.body.style.overflow = "unset";
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isshareOpen, isMessageModalOpen]);
  const navigate = useNavigate();

  const createChatRoom = async (id: any) => {
    try {
      const token = localStorage.getItem("auth-token");

      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/chatRoom`,
        {
          serviceId: id,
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
    } catch (error) {
      console.error("Error fetching chatRoomId:", error);
    }
  };
  return (
    <>
      {/* Right Section */}
      <div className={styles.mobilerightSection}>
        <div className={styles.pricingCard}>
          <div className={styles.pricingHeader}>
            {/* <h2 className={styles.price}>From ${gigDataDetail?.amount}</h2> */}
            {/* <p className={styles.saveText}>
              Save up to <span>10%</span> with{" "}
              <span className={styles.subscribeLink}>Subscribe to save</span>
            </p> */}
            {/* <p className={styles.saveText}>30-Day Money-Back Guarantee</p> */}

            {/* <div className={styles.border}></div> */}
          </div>

          <div className={styles.featuresSection}>
            <div className={styles.subfeaturesSection}>
              <ul className={styles.featuresList}>
                <h3 className={styles.featuresTitle}>What's Included</h3>
                {displayedFeatures.map((feature: any, index: number) => (
                  <li key={index} className={styles.featureItem}>
                    <img
                      src="/service/tick.png"
                      alt="Check Icon"
                      className={styles.checkIcon}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className={styles.showMoreContainer}>
                {gigDataDetail?.featureId?.length > initialFeaturesCount && (
                  <div className={styles.showMoreLess} onClick={toggleFeatures}>
                    {showAllFeatures ? (
                      <>
                        <IoChevronUp className={styles.showMoreIcon} />
                      </>
                    ) : (
                      <>
                        <IoChevronDown className={styles.showMoreIcon} />
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className={styles.actionsSection}>
            <div className={styles.shareRow}>
              <button className={styles.shareButton} onClick={toggleSharePopup}>
                Share
              </button>
              {/* {isshareOpen && (
                <div className={styles.popup}>
                  <div className={styles.popupContent} ref={opendivRef}>
                    <div className={styles.popupHeader}>
                      <p>Share this service</p>
                      <p
                        className={styles.closeButton}
                        onClick={toggleSharePopup}
                      >
                        <IoClose />
                      </p>
                    </div>
                    <div className={styles.inputContainer}>
                      <div className={styles.inputWrapper}>
                        <input
                          type="text"
                          value={window.location.href}
                          readOnly
                          className={styles.inputField}
                        />
                        <button
                          className={styles.copyButton}
                          onClick={handleCopy}
                        >
                          {copied ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )} */}
              {/* <div className={styles.couponWrapper}>
                <div
                  onClick={toggleCouponPopup}
                  className={styles.couponCheckboxContainer}
                >
                  <input
                    type="checkbox"
                    checked={iscouponOpen}
                    readOnly
                    className={styles.couponCheckbox}
                  />
                  <label className={styles.couponLabel}>Apply Coupon</label>
                </div>
                <Suspense>
                  <span className={styles.infoIcon}>
                    <Tooltip
                      placement="top"
                      title="Apply coupon to get discount"
                    >
                      <img
                        src="/service/tip.png"
                        alt="Info Icon"
                        className={styles.infoIconImage}
                      />
                    </Tooltip>
                  </span>
                </Suspense>
              </div> */}
            </div>
            {/* {iscouponOpen && (
              <div className={styles.couponContainer}>
                <div className={styles.inputcoupon}>
                  <input
                    placeholder="Enter Coupon"
                    type="number"
                    className={styles.couponField}
                  />
                  <button className={styles.couponcopyButton}>Apply</button>
                </div>
              </div>
            )} */}

            <div className={styles.deliveryInfo}>
              <span className={styles.deliveryDay}>
                {gigDataDetail?.numberOfDays}-Day Delivery
              </span>
              {/* <span className={styles.deliveryDate}>- Mar 30, 2025</span> */}
            </div>

            {/* <Link to="/schedulecall"> */}
            <button
              className={styles.messageButton}
              onClick={(e) => {
                // GOOGLE LOGIN CODE BY NITIN BHAI
                e.preventDefault();
                e.stopPropagation();
                // const isLoggedIn = Cookies.get("isLoggedIn") || "false";

                // if (isLoggedIn !== "true") {
                //   setIsLogin(true);
                //   return;
                // } else {
                //   createChatRoom(gigDataDetail.serviceId._id);
                // }
                setIsMessageModalOpen(true);
              }}
            >
              Message Turtle
            </button>
            {/* </Link> */}

            {/* <div className={styles.guaranteeText}>
              30-Day Money-Back Guarantee
            </div> */}
            {/* <Link to="/schedulecall">
              <button className={styles.messageButton}>Message Turtle</button>
            </Link> */}
            {isWishlisted === false ? (
              <div
                className={styles.wishlistButton}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // const isLoggedIn = Cookies.get("isLoggedIn") || "false";

                  // if (isLoggedIn !== "true") {
                  //   setIsLogin(true);
                  //   return;
                  // } else {
                  handleWishlistToggle(
                    gigDataDetail.serviceId._id,
                    isWishlisted,
                  );
                  // }
                }}
              >
                <img
                  src="/heart.svg"
                  alt="Video Icon"
                  className={styles.videoIcon}
                />
                Save to Wishlist
              </div>
            ) : (
              <div
                className={styles.wishlistButton}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // const isLoggedIn = Cookies.get("isLoggedIn") || "false";

                  // if (isLoggedIn !== "true") {
                  //   setIsLogin(true);
                  //   return;
                  // } else {
                  handleWishlistToggle(
                    gigDataDetail.serviceId._id,
                    isWishlisted
                  );
                  // }
                }}
              >
                <img
                  src="/fillheart.svg"
                  alt="Video Icon"
                  className={styles.videoIcon}
                />
                Remove from Wishlist
              </div>
            )}
            <div className={styles.sellerStats}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.statItem}>
                  <img
                    src={stat.icon}
                    alt={stat.alt}
                    className={styles.statIcon}
                  />
                  <div className={styles.statValue}>
                    {stat.value}{" "}
                    <span className={styles.statLabel}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className={styles.saveText1}>
              Contact us for a customized quote based on your specific project
              needs and goals.
            </p>

            <Link to="/schedulecall" className={styles.consultationButton}>
              <img
                src="/service/freecall.png"
                alt="Video Icon"
                className={styles.videoIcon}
              />
              <span>Free</span> video consultation
            </Link>
          </div>
        </div>
      </div>
      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!,
        )}

      {isMessageModalOpen &&
        createPortal(
          <MessageModal
            isOpen={isMessageModalOpen}
            onClose={() => setIsMessageModalOpen(false)}
          />,
          document.getElementById("modals")!,
        )}

      {isshareOpen &&
        createPortal(
          <div className={styles.popup}>
            <div
              className={styles.popupOverlay}
              onClick={toggleSharePopup}
            ></div>
            <div className={styles.popupContent} ref={opendivRef}>
              <div className={styles.popupHeader}>
                <p>Share this service</p>
                <p className={styles.closeButton} onClick={toggleSharePopup}>
                  <IoClose />
                </p>
              </div>
              <div className={styles.inputContainer}>
                <div className={styles.inputWrapper}>
                  <input
                    type="text"
                    value={window.location.href}
                    readOnly
                    className={styles.inputField}
                  />
                  <button className={styles.copyButton} onClick={handleCopy}>
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Social Media Share Section */}
              <div className={styles.socialShareSection}>
                <p className={styles.shareViaText}>Share via</p>
                <div className={styles.socialButtons}>
                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Check out this amazing service: ${window.location.href}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    style={{ backgroundColor: "#25D366" }}
                  >
                    <FaWhatsapp />
                  </a>

                  {/* Facebook */}
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      window.location.href
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    style={{ backgroundColor: "#1877F2" }}
                  >
                    <FaFacebook />
                  </a>

                  {/* Twitter/X */}
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      window.location.href
                    )}&text=${encodeURIComponent(
                      "Check out this amazing service!"
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    style={{ backgroundColor: "#000000" }}
                  >
                    <FaTwitter />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      window.location.href
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    style={{ backgroundColor: "#0A66C2" }}
                  >
                    <FaLinkedin />
                  </a>

                  {/* Telegram */}
                  <a
                    href={`https://t.me/share/url?url=${encodeURIComponent(
                      window.location.href
                    )}&text=${encodeURIComponent(
                      "Check out this amazing service!"
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialButton}
                    style={{ backgroundColor: "#0088cc" }}
                  >
                    <FaTelegram />
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:?subject=${encodeURIComponent(
                      "Check out this amazing service"
                    )}&body=${encodeURIComponent(
                      `I found this great service that might interest you: ${window.location.href}`
                    )}`}
                    className={styles.socialButton}
                    style={{ backgroundColor: "#EA4335" }}
                  >
                    <FaEnvelope />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.getElementById("modals")!
        )}
    </>
  );
};

export default MobileRightDetail;
