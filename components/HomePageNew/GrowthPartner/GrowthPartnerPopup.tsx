// ProfilePopup.jsx
import { useRef, useEffect } from "react";
import styles from "./GrowthPartnerPopup.module.scss";
import { Link } from "@remix-run/react";

const GrowthPartnerPopup = ({ isOpen, onClose, profileData }: any) => {
  const popupRef = useRef<any>(null);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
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

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.container} ref={popupRef}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>

        <div className={styles.profileHeader}>
          <div className={styles.avatarContainer}>
            <img
              src={
                profileData?.profileImage?.imageURL
                  ? `${process.env.PUBLIC_IMAGE_URL}/${profileData.profileImage.imageURL}`
                  : "/homenew/partner/1.png"
              }
              alt={`${profileData.firstName} ${profileData.lastName}'s avatar`}
              width={100}
              height={100}
              className={styles.avatar}
            />
          </div>

          <h2
            className={styles.name}
          >{`${profileData.firstName} ${profileData.lastName}`}</h2>
          <p className={styles.title}>
            {profileData.position || "Strategic Partnership Executive"}
          </p>
          {profileData.username && (
            <p className={styles.username}>@{profileData.username}</p>
          )}
        </div>

        <div className={styles.infoContainer}>
          <div className={styles.tagRow}>
            {profileData.industry && (
              <div className={styles.tag}>
                <span className={styles.tagIcon}>🏢</span>
                <span className={styles.tagText}>{profileData.industry}</span>
              </div>
            )}
            {profileData.location && (
              <div className={styles.tag}>
                <span className={styles.tagIcon}>
                  {profileData.flagImage ? (
                    <img
                      src={profileData.flagImage}
                      alt={`${profileData.firstName} ${profileData.lastName}'s avatar`}
                      width={20}
                    />
                  ) : (
                    "🌍"
                  )}
                </span>
                <span className={styles.tagText}>{profileData.location}</span>
              </div>
            )}
          </div>

          <div className={styles.contactInfo}>
            {profileData.phoneNumber && (
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <span className={styles.contactText}>
                  {profileData.phoneNumber}
                </span>
              </div>
            )}

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>✉️</span>
              <span className={styles.contactText}>{profileData.email}</span>
            </div>

            {profileData.linkedIn && (
              <Link to={profileData.linkedIn} target="_blank">
                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>💼</span>
                  <span className={styles.contactText}>
                    {profileData.linkedIn}
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>

        <Link
          to={`mailto:${profileData.email}`}
          className={styles.contactButton}
        >
          <p>Contact</p>
        </Link>
      </div>
    </div>
  );
};

export default GrowthPartnerPopup;
