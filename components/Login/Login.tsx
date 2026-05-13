import React, { useState, useRef, useEffect } from "react";
import style from "./Login.module.scss";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import Cookies from "js-cookie";
import { IoCloseOutline } from "react-icons/io5";
import toast from "react-hot-toast";
import setAuthHeader from "../../utils/setAuth";
import { v4 as uuidv4 } from "uuid";

const Login = ({ setIsLogin, isLogin }: any) => {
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
  const googleLogin = (tokenResponse: any) => {
    const guestUUID = getOrGenerateUUID();
    axios({
      method: "get",
      url: `https://www.googleapis.com/oauth2/v3/userinfo`,
      headers: {
        Authorization: `Bearer ${tokenResponse.access_token}`,
      },
    })
      .then((res) => {
        // console.log("alll--------------", res.data);
        let payload = {
          firstName: res.data ? res.data.given_name : "XYZ",
          lastName: res.data ? res.data.family_name : "XYZ",
          email: res.data ? res.data.email : "xyz@gmail.com",
          isEmailVerified: res.data.email_verified,
          profileUrl: res.data
            ? res.data.picture
            : "https://open-ai.sgp1.digitaloceanspaces.com/images/user-circle%201.png",
          // pushToken: tokenResponse.access_token,
          deviceId: guestUUID,
        };
        axios({
          method: "post",
          url: `${process.env.VITE_BASE_URL}/auth/web/loginWithGoogle`,

          data: payload,
          headers: {
            "google-id-token": tokenResponse.access_token,
          },
        })
          .then((res) => {
            // console.log("data which get from log in", res.data);

            localStorage.setItem(
              "auth-token",
              res.headers["X-Auth-Token"] || res.headers["x-auth-token"]
            );
            setAuthHeader(
              res.headers["X-Auth-Token"] || res.headers["x-auth-token"]
            );
            Cookies.set(
              "auth-token",
              res.headers["X-Auth-Token"] ||
                (res.headers["x-auth-token"] as any)
            );

            Cookies.set("isLoggedIn", true as any, { expires: 365 });
            toast.success("Successfully login!");
            setIsLogin(false);
            window.location.reload();
          })

          .catch((error: any) => {
            console.log(error);
            toast.error(error.response.data.message || "Something went wrong");
          });
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const login = useGoogleLogin({
    onSuccess: (tokenResponse: any) => {
      googleLogin(tokenResponse);
    },
  });

  //  open/close popup
  let menuRef: any = useRef();

  useEffect(() => {
    let handler = (e: any) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsLogin(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  return (
    <>
      <div className={style.loginMainDiv}>
        <div className={style.loginContainer}>
          <div className={style.loginSubDiv} ref={menuRef}>
            <div className={style.subdivRightdiv}>
              {/* <div className={style.rparaDiv}>
                <h1>Create Chat</h1>
                <h1>like Anyone</h1>
              </div> */}

              <div className={style.anchorsContainer}>
                <img src="/logo.png" loading="lazy" alt="google" />
              </div>
            </div>

            <div className={style.subdivLeftdiv}>
              <div
                className={style.closeloginpage}
                onClick={() => {
                  setIsLogin(false);
                }}
              >
                <IoCloseOutline className={style.cloicon} />
              </div>
              {/* <div className={style.backgradient}>
                            
                            </div> */}
              <div className={style.voiceLogo}>
                <img
                  src="/logo.svg"
                  loading="lazy"
                  alt="10turtle – Best Website Design & Development Company In UAE"
                />
                {/* <p>VoiceGen AI</p> */}
              </div>

              <div className={style.loginTitle}>
                <h2>Welcome to 10turtle</h2>
              </div>
              <div className={style.loginButtons}>
                <div onClick={() => login()} className={style.googleButton}>
                  <img src="/glogo.png" loading="lazy" alt="google" />
                  <p>Continue with Google</p>
                </div>
              </div>
              <p className={style.privacy}>
                By Proceeding, you agree to our{" "}
                <a
                  href="/terms-and-conditions"
                  target="_blank"
                  rel="noreferrer"
                >
                  Terms of use
                </a>
                . Read our{" "}
                <a href="/privacy-policy" target="_blank" rel="noreferrer">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
