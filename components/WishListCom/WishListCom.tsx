import React, { useState, useEffect } from "react";
import styles from "./WishListCom.module.scss";
import { RiDeleteBin6Line } from "react-icons/ri";
import axios from "axios";
import { Link, useNavigate } from "@remix-run/react";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import { createPortal } from "react-dom";
import Login from "components/Login/Login";
import MessageModal from "components/Services/ServiceDetail/MessageModal/MessageModal";

const WishListCom = () => {
  const navigate = useNavigate();
  const [wishlistData, setWishlistData] = useState<any[]>([]);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [isRemoving, setIsRemoving] = useState<string | null>(null);
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("auth-token");
        const config = {
          headers: {
            Authorization: token || "",
            "Content-Type": "application/json",
          },
        };
        const response = await axios.get(
          `${process.env.VITE_BASE_URL}/wishlist`,
          config,
        );
        setWishlistData(response.data || []);
      } catch (error) {
        setWishlistData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (serviceId: string) => {
    try {
      setIsRemoving(serviceId);

      const token = localStorage.getItem("auth-token");
      const config = {
        headers: {
          Authorization: token || "",
          "Content-Type": "application/json",
        },
      };

      await axios.post(
        `${process.env.VITE_BASE_URL}/wishlist/remove`,
        {
          service: serviceId,
        },
        config,
      );

      toast.success("Removed from wishlist", {
        duration: 4000,
        icon: "❌",
        ariaProps: { role: "status", "aria-live": "polite" },
        removeDelay: 1000,
      });

      setWishlistData((prev) =>
        prev.filter((item) => item.serviceId._id !== serviceId),
      );
    } catch (error) {
      console.error("Error removing item from wishlist:", error);
    } finally {
      setIsRemoving(null);
    }
  };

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
      let chatRoomId = response.data.data._id;
      navigate(`/supportchat?id=${chatRoomId}`);
    } catch (error) {
      console.error("Error fetching chatRoomId:", error);
    }
  };

  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  return (
    <>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>My Wishlist ({wishlistData.length})</h2>
        </div>

        <div className={styles.wishlistGrid}>
          {wishlistData.map((item: any) => (
            <div key={item._id} className={styles.wishlistItem}>
              <Link
                to={`/service/${item?.subCategoryId?.mainCategoryId?.titleUrl}/${item?.subCategoryId?.titleUrl}/${item?.serviceId?.titleUrl}`}
              >
                <div className={styles.imageContainer}>
                  <img
                    src={
                      item.serviceId.bannerImage
                        ? `${process.env.PUBLIC_IMAGE_URL}/${item.serviceId.bannerImage}`
                        : "/wibes.png"
                    }
                    alt={item.serviceId.title}
                    className={styles.productImage}
                  />
                </div>
              </Link>
              <Link
                to={`/service/${item?.subCategoryId?.mainCategoryId?.titleUrl}/${item?.subCategoryId?.titleUrl}/${item?.serviceId?.titleUrl}`}
              >
                <div className={styles.itemDetails}>
                  <h3 className={styles.itemTitle}>{item.serviceId.title}</h3>
                  <p className={styles.itemDescription}>{item.description}</p>

                  <div className={styles.priceRatingContainer}>
                    <div className={styles.priceSection}>
                      <span className={styles.price}>
                        From $ {item.amount.toLocaleString()}
                      </span>
                    </div>

                    <div className={styles.ratingSection}>
                      <span className={styles.star}>★</span>
                      <span className={styles.rating}>
                        {item.serviceId.averageRating}
                      </span>
                      <span className={styles.reviewCount}>
                        ({item.serviceId.totalReviews})
                      </span>
                    </div>
                  </div>
                  <div>
                    <button
                      className={styles.messageButton}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      //   const isLoggedIn = Cookies.get("isLoggedIn") || "false";
                      //   if (isLoggedIn !== "true") {
                      //     setIsLogin(true);
                      //     return;
                      //   } else {
                      //     createChatRoom(item.serviceId._id);
                      //   }
                        setIsMessageModalOpen(true);
                      }}
                    >
                      Message Turtle
                    </button>
                  </div>
                </div>
              </Link>
              <button
                className={styles.removeButton}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  removeFromWishlist(item.serviceId._id);
                }}
                aria-label="Remove from wishlist"
                disabled={isRemoving === item.serviceId._id}
              >
                <RiDeleteBin6Line size={20} />
              </button>
            </div>
          ))}
        </div>

        {wishlistData.length === 0 && (
          <div className={styles.emptyWishlist}>
            <p>Your wishlist is empty</p>
          </div>
        )}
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
    </>
  );
};

export default WishListCom;
