import { useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Cookies from "js-cookie";
import setAuthHeader from "utils/setAuth";
import axios from "axios";
import { useSocket } from "hooks/SocketProvider";

// Function to get or generate UUID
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

// Function to handle guest login with UUID
const handleGuestLogin = async (connectSocket: any) => {
  try {
    // Get or generate UUID
    const guestUUID = getOrGenerateUUID();

    axios({
      method: "post",
      url: `${process.env.VITE_BASE_URL}/auth/guestForWeb`,
      data: { deviceId: guestUUID },
    })
      .then((res) => {
        localStorage.setItem(
          "auth-token",
          res.headers["X-Auth-Token"] || res.headers["x-auth-token"]
        );
        setAuthHeader(
          res.headers["X-Auth-Token"] || res.headers["x-auth-token"]
        );
        Cookies.set(
          "auth-token",
          res.headers["X-Auth-Token"] || (res.headers["x-auth-token"] as any)
        );
        connectSocket(res.data._id);
      })
      .catch((error: any) => {
        console.log(error);
      });
  } catch (error) {
    console.error("Guest login failed:", error);
  }
};

// Function to check if user is already logged in (normal login)
const checkIfLoggedIn = () => {
  const authToken = localStorage.getItem("auth-token");
  const isLoggedIn = Cookies.get("isLoggedIn");
  return authToken || isLoggedIn === "true";
};

// Function to set auth header

// Main initialization logic
const initializeAuth = (connectSocket: any) => {
  if (!checkIfLoggedIn()) {
    handleGuestLogin(connectSocket);
  }
};

const AuthInitializer = () => {
  const { connectSocket, disconnectSocket } = useSocket();
  useEffect(() => {
    initializeAuth(connectSocket);

    return () => {
      disconnectSocket();
    };
  }, []);

  return null; // This component doesn't render anything
};

export default AuthInitializer;
