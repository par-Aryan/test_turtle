// contexts/SocketContext.tsx
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  connectSocket: (userId: string) => void;
  disconnectSocket: () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
};

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [permission, setPermission] = useState("default");

  const requestPermission = async () => {
    if (permission !== "granted" && permission !== "denied") {
      console.log("Requesting notification permission...");
      const result = await Notification.requestPermission();
      setPermission(result);
    }
  };

  const sendNotification = (message: string, title: string = "New Message") => {
    if (permission === "granted") {
      new Notification(title, {
        body: message,
        icon: "/fav.png", // Add your app icon path
        badge: "/fav.png",
      });
    }
  };

  const connectSocket = (userId: string) => {
    const token = localStorage.getItem("auth-token");
    if (!token) return;

    // Close existing socket connection if any
    if (socketRef.current) {
      socketRef.current.disconnect();
    }

    // Create new socket connection
    const socket = io(process.env.VITE_BASE_URL, {
      auth: {
        token: token,
      },
      transports: ["websocket"],
    });

    // Socket event listeners
    socket.on("connect", () => {
      console.log("Global Socket connected:", socket.id);
      setIsConnected(true);
      // Join the chat room
      socket.emit("auth", userId);
    });

    socket.on("new_message", (data: any) => {
      console.log("New message received globally:", data);

      // Send notification regardless of current page
      sendNotification(
        data.message || "You have a new message",
        data.senderName || "New Message"
      );
    });

    socket.on("disconnect", () => {
      console.log("Global Socket disconnected");
      setIsConnected(false);
    });

    socket.on("connect_error", (error: any) => {
      console.error("Global Socket connection error:", error);
      setIsConnected(false);
    });

    socketRef.current = socket;
  };

  const disconnectSocket = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      setIsConnected(false);
    }
  };

  useEffect(() => {
    requestPermission();

    // Cleanup function
    return () => {
      disconnectSocket();
    };
  }, []);

  return (
    <SocketContext.Provider
      value={{
        socket: socketRef.current,
        isConnected,
        connectSocket,
        disconnectSocket,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
