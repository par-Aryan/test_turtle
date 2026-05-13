// authUtils.js
import { v4 as uuidv4 } from "uuid";
import Cookies from "js-cookie";
import axios from "axios";
import setAuthHeader from "./setAuth";

// Client-side: Get or generate UUID and store token
export const getOrGenerateUUID = () => {
  if (typeof window === "undefined") return null; // Avoid running on server
  let uuid = Cookies.get("guest-uuid");
  if (!uuid) {
    uuid = uuidv4();
    Cookies.set("guest-uuid", uuid, { expires: 365 });
  }
  return uuid;
};

// Client-side: Handle guest login
export const handleGuestLogin = async () => {
  if (typeof window === "undefined") return null; // Avoid running on server
  try {
    const guestUUID = getOrGenerateUUID();
    const response = await fetch(
      `${process.env.VITE_BASE_URL}/auth/guestForWeb`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ uuid: guestUUID }),
      }
    );
    const res = await response.json();
    if (res.token) {
      Cookies.set("auth-token", res.token, { expires: 365 }); // Store in cookies
      return res.token;
    }
    return null;
  } catch (error) {
    console.error("Guest login failed:", error);
    return null;
  }
};

export const handleGuestLoginServer = async () => {
  const guestUUID = uuidv4(); // Generate UUID server-side
  try {
    const response = await axios({
      method: "post",
      url: `${process.env.VITE_BASE_URL}/auth/guestForWeb`,
      data: { deviceId: guestUUID },
    });

    // Extract token from headers
    const token =
      response.headers["X-Auth-Token"] || response.headers["x-auth-token"];
    if (!token) {
      throw new Error("No auth token returned from guest login API");
    }

    return token; // Return the token to be used in the loader
  } catch (error) {
    console.error("Server-side guest login failed:", error);
    throw error; // Re-throw to be handled by the caller (loader)
  }
};

// Server-side: Get token from cookies
export const getTokenFromRequest = (request) => {
  const cookieHeader = request.headers.get("Cookie");
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(";").reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split("=");
    acc[key] = value;
    return acc;
  }, {});
  return cookies["auth-token"] || null;
};
