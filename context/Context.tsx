import React, { ReactNode, useContext, useState } from "react";

export const PromptContext = React.createContext<{
  loginShow: any;
  setLoginShow?: any;
  userData: any;
  setUserData?: any;
  checkoutData: any;
  setCheckoutData?: any;
  showCategoryMenu: boolean;
  setShowCategoryMenu?: any;
  unreadMsgCount?: any;
  setUnreadMsgCount?: any;
}>({
  loginShow: false,
  userData: null,
  checkoutData: null,
  showCategoryMenu: false,
});

export const usePromptContext = () => useContext(PromptContext);

export const PromptProvider = ({ children }: { children: ReactNode }) => {
  const [loginShow, setLoginShow] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [checkoutData, setCheckoutData] = useState<any>(null);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [unreadMsgCount, setUnreadMsgCount] = useState(0);

  return (
    <PromptContext.Provider
      value={{
        setLoginShow,
        loginShow,
        setUserData,
        userData,
        checkoutData,
        setCheckoutData,
        showCategoryMenu,
        setShowCategoryMenu,
        unreadMsgCount,
        setUnreadMsgCount,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
};
