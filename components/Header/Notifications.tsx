import React, { useState } from "react";
import styles from "./notification.module.scss";
import { IoClose } from "react-icons/io5";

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
    id: 3,
    icon: "/missionlogo.png",
    title: "Welcome to picnic",
    category: "Graphics & Design / Logo Design",
    description: "I want to ask about the group chat...",
    active: true,
  },
];

const Notifications = ({ isOpen, onClose }: any) => {
  const [chatItems, setChatItems] = useState(data);
  return (
    <>
      {isOpen && (
        <div className={styles.mainDiv}>
          <div className={styles.subDiv}>
            <div className={styles.messageContainer}>
              <div className={styles.messageHeding}>
                <h2>Notification</h2>
                <IoClose onClick={onClose} className={styles.closeBtn} />
              </div>

              <div className={styles.mainmodelContainer}>
                {chatItems.map((item: any) => (
                  <div key={item.id} className={styles.modelItem}>
                    <div className={styles.modelAvatar}>
                      <img src={item.icon} alt={item.title} />
                      <div className={styles.activeIndicator}>
                        {item.active ? (
                          <img src="/chat/online.png" alt="online" />
                        ) : (
                          <img src="/chat/ofline.png" alt="ofline" />
                        )}
                      </div>
                    </div>
                    <div className={styles.modelDetails}>
                      <>
                        <div className={styles.modelContainer}>
                          <div className={styles.models}>
                            <div className={styles.modelHeader}>
                              <h1>{item.title}</h1>
                            </div>
                            {/* <h2>{item.category}</h2> */}
                            <p>{item.description}</p>
                          </div>
                        </div>
                      </>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.messageBtn}>
              <button>See all notifications</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Notifications;
