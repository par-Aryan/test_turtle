import React, { useEffect, useRef, useState } from "react";
import styles from "./BlogDetailSec.module.scss";
import RelatedBlogService from "../BlogSection/RelatedBlogService";
import { Link } from "@remix-run/react";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";
import { GrLike } from "react-icons/gr";
import { createPortal } from "react-dom";
import {
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaTelegram,
  FaEnvelope,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month}, ${year}`;
  } catch (error) {
    console.error("Error formatting date:", error);
    return "N/A";
  }
};

const formatViewCount = (count: number): string => {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + "M";
  } else if (count >= 1000) {
    return (count / 1000).toFixed(1) + "K";
  }
  return count.toString();
};

const BlogDetailSec = ({ blogData }: any) => {
  const [shareUrl, setShareUrl] = useState("");
  const [viewCount, setViewCount] = useState(blogData?.viewCount || 0);
  const [likeCount, setLikeCount] = useState(blogData?.likeCount || 0);
  const [dislikeCount, setDislikeCount] = useState(blogData?.dislikeCount || 0);
  const [isLike, setIsLike] = useState(blogData?.isLike || false);
  const [isLoading, setIsLoading] = useState(false);
  const [isshareOpen, setIsShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const opendivRef = useRef<any>(null);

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

  useEffect(() => {
    // Set the share URL when the component mounts or blogData changes
    setShareUrl(window.location.href);

    // Update counts from blogData if it changes
    if (blogData) {
      setViewCount(blogData.viewCount || 0);
      setLikeCount(blogData.likeCount || 0);
      setDislikeCount(blogData.dislikeCount || 0);
      setIsLike(blogData.isLike || false);
    }
  }, [blogData]);

  const toggleSharePopup = () => {
    setIsShareOpen(!isshareOpen);
  };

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

  useEffect(() => {
    if (isshareOpen) {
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
  }, [isshareOpen]);

  const handleLikeClick = async () => {
    const token = localStorage.getItem("auth-token");
    if (isLoading || !blogData?._id) return;

    setIsLoading(true);
    const newLikeStatus = !isLike;

    try {
      const response = await fetch(
        `${process.env.VITE_BASE_URL}/serviceBlog/like`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify({
            blogId: blogData._id,
            like: newLikeStatus,
          }),
        }
      );

      if (response.ok) {
        // Update local state optimistically
        if (newLikeStatus) {
          // User liked the post
          if (isLike === false) {
            // User was neutral, now likes
            setLikeCount((prev: any) => prev + 1);
          } else {
            // User had disliked, now likes
            setLikeCount((prev: any) => prev + 1);
            setDislikeCount((prev: any) => prev - 1);
          }
        } else {
          // User removed their like or disliked
          if (isLike === true) {
            // User had liked, now dislikes
            setLikeCount((prev: any) => prev - 1);
            setDislikeCount((prev: any) => prev + 1);
          }
        }
        setIsLike(newLikeStatus);
      } else {
        console.error("Failed to update like status");
      }
    } catch (error) {
      console.error("Error updating like status:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShareClick = () => {
    // Check if Web Share API is supported
    if (navigator.share) {
      navigator
        .share({
          title: blogData?.title || document.title,
          text: blogData?.description || "",
          url: shareUrl,
        })
        .then(() => {
          console.log("Successful share");
          // Optional: Show a success toast or notification
        })
        .catch((error) => {
          console.error("Error sharing:", error);
          fallbackShare();
        });
    } else {
      // Fallback for browsers that do not support Web Share API
      fallbackShare();
    }
  };

  const fallbackShare = () => {
    // Fallback method for sharing
    const shareText = `Check out this article: ${
      blogData?.title || document.title
    }
${shareUrl}`;

    // Try to use clipboard API first
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(shareText)
        .then(() => {
          alert("Article link copied to clipboard!");
        })
        .catch((err) => {
          console.error("Could not copy text: ", err);
          // Fallback to prompt if clipboard fails
          window.prompt("Copy to clipboard: Ctrl+C, Enter", shareUrl);
        });
    } else {
      // Older browser fallback
      window.prompt("Copy to clipboard: Ctrl+C, Enter", shareUrl);
    }
  };

  return (
    <>
      <div className={styles.blogMainDiv}>
        <div className={styles.blogContainer}>
          <div className={styles.contentSubDiv}>
            <p className={styles.ttl}>
              <Link to={"/"}>Home</Link> / <Link to={"/article"}>Blog</Link> /{" "}
              {blogData?.heading || "Latest Design Trends & Agency Update"}
            </p>
            <h1 className={styles.contentSubDivh1} id="blogdh1">
              {blogData?.heading || "Latest Design Trends & Agency Update"}
            </h1>
            <p className={styles.contentSubDivp} id="blogp">
              {blogData?.description ||
                "Explore the freshest updates from our agency, including the latest design trends, successful projects, and industry insights. Stay connected to the world of creativity and innovation with stories that inspire and inform."}
            </p>

            <div className={styles.timeMainDiv}>
              <div className={styles.timeViewDiv}>
                <p className={styles.timeDiv}>
                  {formatDate(blogData.createdAt)}
                </p>
                <div className={styles.viewDiv}>
                  <span className={styles.viewIcon}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className={styles.viewCount}>
                    {formatViewCount(viewCount)} views
                  </span>
                </div>
                <button
                  className={`${styles.likeBtn} ${
                    isLike ? styles.liked : styles.disliked
                  }`}
                  onClick={handleLikeClick}
                  disabled={isLoading}
                >
                  {isLike ? (
                    <>
                      <span className={styles.likeIcon}>
                        <GrLike color={isLike ? "#4caf50" : "#666"} size={17} />
                      </span>
                      <span>{formatViewCount(likeCount)}</span>
                    </>
                  ) : (
                    <>
                      <span className={styles.dislikeIcon}>
                        <GrLike color={isLike ? "#4caf50" : "#666"} size={17} />
                      </span>
                      <span>{formatViewCount(likeCount)}</span>
                    </>
                  )}
                </button>
              </div>

              <div className={styles.actionButtons}>
                {/* Like/Dislike Button */}

                <button
                  className={styles.timeDivBtn}
                  onClick={toggleSharePopup}
                >
                  Share this article{" "}
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M20.7914 12.6082C21.0355 12.3989 21.1575 12.2943 21.2023 12.1698C21.2415 12.0605 21.2415 11.941 21.2023 11.8317C21.1575 11.7072 21.0355 11.6026 20.7914 11.3934L12.3206 4.13275C11.9004 3.77256 11.6903 3.59246 11.5124 3.58804C11.3578 3.58421 11.2101 3.65213 11.1124 3.77201C11 3.90995 11 4.18668 11 4.74016V9.03541C8.86532 9.40887 6.91159 10.4905 5.45971 12.1146C3.87682 13.8853 3.00123 16.1767 3 18.5517V19.1637C4.04934 17.8996 5.35951 16.8773 6.84076 16.1667C8.1467 15.5402 9.55842 15.1691 11 15.0713V19.2614C11 19.8149 11 20.0916 11.1124 20.2296C11.2101 20.3494 11.3578 20.4174 11.5124 20.4135C11.6903 20.4091 11.9004 20.229 12.3206 19.8688L20.7914 12.6082Z"
                        fill="#212121"
                        stroke="#212121"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <div className={styles.detailsImageDiv}>
              <img
                src={
                  blogData?.bannerImage
                    ? `${process.env.PUBLIC_IMAGE_URL}/${blogData?.bannerImage}`
                    : "/blogdummy.webp"
                }
                alt={blogData?.heading}
                loading="lazy"
              />
            </div>

            <div
              className={styles.editorCons}
              id="editCon"
              dangerouslySetInnerHTML={{ __html: blogData.content }}
            />

            {blogData?.otherBlogs?.length > 0 && (
              <h3 className={styles.relatedBlogTitle}>Related Blog</h3>
            )}
            <div className={styles.blogGrid}>
              {blogData?.otherBlogs?.length > 0
                ? blogData.otherBlogs.map((blog: any) => (
                    <Link to={`/blog/${blog.titleUrl}`} key={blog._id}>
                      <div className={styles.blogCard}>
                        <div className={styles.blogImageContainer}>
                          <BlurhashImage
                            src={`${process.env.PUBLIC_IMAGE_URL}/${blog.bannerImage}`}
                            alt={blog.heading}
                            className={styles.blogImage}
                            blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["} // Default blurhash or from your API
                          />
                        </div>
                        <div className={styles.blogInfo}>
                          <span className={styles.blogDate}>
                            {formatDate(blog.createdAt)}
                          </span>
                          <h3 className={styles.blogTitle}>{blog.heading}</h3>
                        </div>
                      </div>
                    </Link>
                  ))
                : null}
            </div>
          </div>
          <RelatedBlogService blogData={blogData} />
        </div>
      </div>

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

export default BlogDetailSec;
