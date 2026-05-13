import { useState } from "react";
import ChatWindow from "../ChatWindow/ChatWindow";
import SlideBar from "../SlideBar/SlideBar";
import styles from "./chatmain.module.scss";

const ChatMain = () => {
  const [userInfo, setUserInfo] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  return (
    <>
      <div className={styles.mainchatBot}>
        <div className={styles.containerchatBot}>
          <div className={styles.subchatBot}>
            <SlideBar
              userInfo={userInfo}
              setUserInfo={setUserInfo}
              isMobile={isMobile}
              setIsMobile={setIsMobile}
            />
            <ChatWindow
              userInfo={userInfo}
              setUserInfo={setUserInfo}
              isMobile={isMobile}
              setIsMobile={setIsMobile}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatMain;
