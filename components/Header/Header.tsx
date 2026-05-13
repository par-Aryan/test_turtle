import React, { useEffect, useState } from "react";
import style from "./header.module.scss";
// import { usePromptContext } from "../../context/Context";
import { createPortal } from "react-dom";
import Login from "../Login/Login";
import Cookies from "js-cookie";
import { usePromptContext } from "../../context/Context";
import setAuthHeader from "../../utils/setAuth";
import axios from "axios";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link, useLocation } from "@remix-run/react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfilePopupOpen, setIsProfilePopupOpen] = useState(false);

  const isLoggedIn = Cookies.get("isLoggedIn");
  // const [showlogin, setShowlogin] = useState(false);
  const { userData, setUserData } = usePromptContext();
  const location = useLocation(); // Remix equivalent to useRouter
  const { pathname } = location;
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrolledPastHowWork, setScrolledPastHowWork] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (token) {
      setAuthHeader(token);
    }
    if (isLoggedIn) {
      axios({
        method: "get",
        url: `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/user`,
      })
        .then((res) => {
          // console.log("data which get from log in", res.data);
          setUserData(res.data);
        })

        .catch((error: any) => {
          console.log(error);
        });
    }
  }, []);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    // Always show header when at the top of the page
    if (currentScrollY <= 0) {
      setScrolledPastHowWork(false);
      setShow(true);
      setLastScrollY(0);
      return;
    }

    // Normal scroll behavior
    if (currentScrollY > lastScrollY) {
      // Scrolling down
      setScrolledPastHowWork(true);
      setShow(false);
    } else {
      // Scrolling up
      setScrolledPastHowWork(true);
      setShow(true);
    }

    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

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

    return () => {
      document.removeEventListener("click", handleClickOutsideProfile);
    };
  }, [isProfilePopupOpen]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    Cookies.remove("isLoggedIn");
    window.location.href = "/";
  };

  // console.log("userData", scrolledPastHowWork);

  return (
    <>
      <div
        className={`${style.clrCon} ${
          scrolledPastHowWork ? style.scrolled : ""
        } ${show ? `${style.visible}` : `${style.hidden}`} }`}
        // className={`${style.clrCon} ${
        //   scrolledPastHowWork ? style.scrolled : ""
        // }`}
      >
        <div className={style.container}>
          <Link to="/">
            <div className={style.logo}>
              <img
                src="/logo.svg"
                alt="10turtle – Best Website Design & Development Company In UAE"
              />
            </div>
          </Link>

          <div className={style.menuFlex}>
            {/* Hamburger Menu for Mobile */}
            <div
              className={`${style.hamburgerMenu} ${
                isMenuOpen ? style.open : ""
              }`}
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div
              className={`${style.menuCon} ${
                isMenuOpen ? style.mobileMenuOpen : ""
              }`}
            >
              <ul className={style.menuSub}>
                <Link to="/work">
                  <li className={pathname === "/work" ? style.active : ""}>
                    Work
                  </li>
                </Link>
                <Link to="/scope">
                  <li className={pathname === "/scope" ? style.active : ""}>
                    Scope
                  </li>
                </Link>
                <Link to="/pricing">
                  <li className={pathname === "/pricing" ? style.active : ""}>
                    Pricing
                  </li>
                </Link>
                {/* <Link href="/news">
                <li className={pathname === "/news" ? style.active : ""}>
                  News
                </li>
              </Link> */}
                <Link to="/contact">
                  <li className={pathname === "/contact" ? style.active : ""}>
                    Contact
                  </li>
                </Link>
              </ul>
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
                            : "/monkey.png"
                        }
                        loading="lazy"
                        alt="profile image"
                      />
                      <p>{`${userData?.firstName} ${userData?.lastName}`}</p>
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
              <div className={style.btnCon} onClick={() => setIsLogin(true)}>
                <img src={"/header/userlogin.svg"} alt="10turtle" />
                <button className={style.signInBtn}>Login</button>
              </div>
            )}
            {/* <div className={style.btnBookCall}>
              <button className={style.bookCallBtn}>Book a call</button>
            </div> */}
            <div className={style.searchLogo}>
              <Link to="/search">
                <img src="/header/search.svg" alt="10turtle" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {isProfilePopupOpen && (
        <div
          className={style.mainprofilepopup}
          onMouseLeave={() => setIsProfilePopupOpen(!isProfilePopupOpen)}
        >
          <div className={style.profilepopup}>
            <div className={style.setting}>
              <img
                src={
                  userData?.profileImage?.imageURL
                    ? `${process.env.PUBLIC_IMAGE_URL}/${userData?.profileImage?.imageURL}`
                    : "/monkey.png"
                }
                loading="lazy"
                alt="10turtle"
              />
              <Link to="/myorder">
                <p>My Payment</p>
              </Link>
            </div>

            <div className={style.setting} onClick={handleLogout}>
              <img src="/logout.svg" loading="lazy" alt="10turtle" />
              <p>Logout</p>
            </div>
          </div>
        </div>
      )}

      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!
        )}
    </>
  );
};

export default Header;
