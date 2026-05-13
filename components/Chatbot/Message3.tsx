// Message.tsx
import React, { useEffect, useRef, useState } from "react";
import styles from "./message.module.scss";
import axios from "axios";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { FiExternalLink } from "react-icons/fi";
import ScrollContainer from "react-indiana-drag-scroll";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";
import useVoiceRecognition from "./useVoiceRecognition";
import { useLocation } from "@remix-run/react";
import getUserLocationInfo from "./getUserLocationInfo";
import toast from "react-hot-toast";

interface MessageProps {
  onClose: () => void;
  chatRoomId: string;
  lastMessage: string | null;
}

interface RelatedServiceLink {
  source: string;
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

interface RelatedWorkLink {
  title: string;
  url: string;
  description?: string;
  image?: string;
}

interface ChatMessage {
  id: number;
  text: string;
  time: string;
  sender: "user" | "receiver";
  follow_up_questions?: string[];
  suggested_questions?: string[];
  relatedServicelink?: RelatedServiceLink[];
  related_works_link?: RelatedWorkLink[];
  isLoading?: boolean;
  isAnimating?: boolean;
  img?: string;
}

interface ApiResponse {
  answer: string;
  follow_up_questions: string[];
  suggested_questions: string[];
  source_documents: RelatedServiceLink[];
  related_works: RelatedWorkLink[];
}

const generateSessionId = (): string => {
  const timestamp = Date.now();
  const randomNum = Math.floor(Math.random() * 1000000);
  const randomStr = Math.random().toString(36).substring(2, 15);
  return `session_${timestamp}_${randomNum}_${randomStr}`;
};

// New component for animated text
const AnimatedText: React.FC<{
  htmlContent: string;
  onComplete: () => void;
  speed?: number;
  onTextUpdate?: () => void;
}> = ({ htmlContent, onComplete, speed = 30, onTextUpdate }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const stripHtml = (html: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const reconstructHtml = (
    originalHtml: string,
    plainText: string,
    endIndex: number,
  ) => {
    const visibleText = plainText.substring(0, endIndex);

    if (endIndex >= plainText.length) {
      return originalHtml;
    }

    const lines = visibleText.split("\n");
    return lines.map((line) => (line.trim() ? `<p>${line}</p>` : "")).join("");
  };

  useEffect(() => {
    const plainText = stripHtml(htmlContent);

    if (currentIndex < plainText.length) {
      intervalRef.current = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setDisplayedText(
          reconstructHtml(htmlContent, plainText, currentIndex + 1),
        );
        if (onTextUpdate) {
          onTextUpdate();
        }
      }, speed);
    } else {
      setDisplayedText(htmlContent);
      onComplete();
    }

    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [currentIndex, htmlContent, speed, onComplete, onTextUpdate]);

  return (
    <div>
      <div dangerouslySetInnerHTML={{ __html: displayedText }} />
    </div>
  );
};

// ==================== ENHANCED LOCAL STORAGE UTILITY FUNCTIONS ====================

// Check if localStorage is available
const isLocalStorageAvailable = (): boolean => {
  try {
    const test = "__localStorage_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
};

// Clean up old chat histories
const cleanupOldChatHistories = () => {
  if (!isLocalStorageAvailable()) return;

  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("chatbot_messages_")) {
        try {
          const data = localStorage.getItem(key);
          if (data) {
            const parsed = JSON.parse(data);
            const age = Date.now() - (parsed.timestamp || 0);
            // Remove histories older than 7 days
            if (age > 7 * 24 * 60 * 60 * 1000) {
              keysToRemove.push(key);
            }
          }
        } catch (parseError) {
          // Remove corrupted entries
          keysToRemove.push(key);
        }
      }
    }

    keysToRemove.forEach((key) => localStorage.removeItem(key));
    if (keysToRemove.length > 0) {
      console.log(`Cleaned up ${keysToRemove.length} old chat histories`);
    }
  } catch (error) {
    console.error("Error cleaning up old chat histories:", error);
  }
};

const generateStorageKey = (sessionId: string, pathname: string): string => {
  return `chatbot_messages_${sessionId}_${pathname.replace(/\//g, "_")}`;
};

const generateFallbackStorageKey = (pathname: string): string => {
  return `chatbot_messages_${pathname.replace(/\//g, "_")}`;
};

const getStoredSessionId = (pathname: string): string | null => {
  try {
    if (!isLocalStorageAvailable()) return null;
    const sessionKey = `chatbot_session_${pathname.replace(/\//g, "_")}`;
    return localStorage.getItem(sessionKey);
  } catch (error) {
    console.error("Error getting stored session ID:", error);
    return null;
  }
};

const storeSessionId = (sessionId: string, pathname: string) => {
  try {
    if (!isLocalStorageAvailable()) return;
    const sessionKey = `chatbot_session_${pathname.replace(/\//g, "_")}`;
    localStorage.setItem(sessionKey, sessionId);
  } catch (error) {
    console.error("Error storing session ID:", error);
  }
};

const saveMessagesToStorage = (
  messages: ChatMessage[],
  sessionId: string,
  pathname: string,
) => {
  if (!isLocalStorageAvailable()) {
    console.warn("localStorage not available, skipping save");
    return;
  }

  try {
    const messagesToSave = messages.filter(
      (msg) => !msg.isLoading && !msg.isAnimating,
    );

    const dataToSave = {
      messages: messagesToSave,
      timestamp: Date.now(),
      sessionId: sessionId,
      pathname: pathname,
    };

    // Save with session ID
    const storageKey = generateStorageKey(sessionId, pathname);
    localStorage.setItem(storageKey, JSON.stringify(dataToSave));

    // Also save as fallback without session ID
    const fallbackKey = generateFallbackStorageKey(pathname);
    localStorage.setItem(fallbackKey, JSON.stringify(dataToSave));
  } catch (error: any) {
    console.error("Error saving messages to localStorage:", error);

    // Handle quota exceeded
    if (error.name === "QuotaExceededError") {
      console.warn("LocalStorage quota exceeded, cleaning up old data");
      cleanupOldChatHistories();

      // Try saving again after cleanup
      try {
        const storageKey = generateStorageKey(sessionId, pathname);
        const dataToSave = {
          messages: messages.filter(
            (msg) => !msg.isLoading && !msg.isAnimating,
          ),
          timestamp: Date.now(),
          sessionId: sessionId,
          pathname: pathname,
        };
        localStorage.setItem(storageKey, JSON.stringify(dataToSave));
      } catch (retryError) {
        console.error("Failed to save even after cleanup:", retryError);
      }
    }
  }
};

const loadMessagesFromStorage = (
  sessionId: string,
  pathname: string,
): ChatMessage[] => {
  if (!isLocalStorageAvailable()) {
    console.warn("localStorage not available");
    return [];
  }

  try {
    // Try with session ID first
    const storageKey = generateStorageKey(sessionId, pathname);
    let stored = localStorage.getItem(storageKey);

    if (stored) {
      const parsedData = JSON.parse(stored);
      if (parsedData.messages && Array.isArray(parsedData.messages)) {
        return parsedData.messages;
      }
    }

    // Fallback: try to find any stored messages for this pathname
    const fallbackKey = generateFallbackStorageKey(pathname);
    stored = localStorage.getItem(fallbackKey);

    if (stored) {
      const parsedData = JSON.parse(stored);
      if (parsedData.messages && Array.isArray(parsedData.messages)) {
        // Update the session ID in storage to current one
        saveMessagesToStorage(parsedData.messages, sessionId, pathname);
        return parsedData.messages;
      }
    }
  } catch (error) {
    console.error("Error loading messages from localStorage:", error);
    // Try to clean up corrupted data
    try {
      const storageKey = generateStorageKey(sessionId, pathname);
      const fallbackKey = generateFallbackStorageKey(pathname);
      localStorage.removeItem(storageKey);
      localStorage.removeItem(fallbackKey);
    } catch (cleanupError) {
      console.error("Error cleaning up corrupted data:", cleanupError);
    }
  }
  return [];
};

const clearChatHistory = (sessionId: string, pathname: string) => {
  try {
    if (!isLocalStorageAvailable()) return;

    const storageKey = generateStorageKey(sessionId, pathname);
    const fallbackKey = generateFallbackStorageKey(pathname);
    const sessionKey = `chatbot_session_${pathname.replace(/\//g, "_")}`;

    localStorage.removeItem(storageKey);
    localStorage.removeItem(fallbackKey);
    localStorage.removeItem(sessionKey); // Also remove session ID
  } catch (error) {
    console.error("Error clearing chat history:", error);
  }
};

// ==================== MAIN COMPONENT ====================

const Message: React.FC<any> = ({
  onClose,
  chatRoomId,
  lastMessage,
  isMessageOpen,
}) => {
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emojiPickerVisible, setEmojiPickerVisible] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const emojiButtonRef = useRef<HTMLButtonElement>(null);
  const prevMessagesLength = useRef(0);
  const [sessionId, setSessionId] = useState<string>("");
  const [nextMessageId, setNextMessageId] = useState(1); // Track next message ID

  // Voice recognition hook
  const {
    isListening,
    transcript,
    isSupported,
    micPermission,
    startListening,
    stopListening,
    requestMicrophonePermission,
    testMicrophoneAccess,
  } = useVoiceRecognition();

  const handleClose = () => {
    // Save current messages before closing
    if (sessionId && messages.length > 0) {
      saveMessagesToStorage(messages, sessionId, normalizedPath);
    }

    // Stop voice recognition if it's active
    if (isListening) {
      stopListening();
    }
    onClose();
  };

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [initialMessageShown, setInitialMessageShown] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  const segments = pathname.replace(/^\/|\/$/g, "").split("/");
  const hasFourSegments = segments.length === 4;
  const normalizedPath = hasFourSegments ? pathname : "/main";
  const [wishlistStates, setWishlistStates] = useState<{
    [key: string]: boolean;
  }>({});

  // Initialize session ID and cleanup old data
  useEffect(() => {
    // Clean up old histories on mount
    cleanupOldChatHistories();

    let storedSessionId = getStoredSessionId(normalizedPath);
    if (!storedSessionId) {
      storedSessionId = generateSessionId();
      storeSessionId(storedSessionId, normalizedPath);
    }
    setSessionId(storedSessionId);
    console.log("Session ID set:", storedSessionId);
  }, [normalizedPath]);

  // Load messages when sessionId is available
  useEffect(() => {
    if (sessionId) {
      // Load messages from localStorage first
      const storedMessages = loadMessagesFromStorage(sessionId, normalizedPath);

      if (storedMessages.length > 0) {
        // If we have stored messages, use them
        setMessages(storedMessages);
        // Set next ID based on loaded messages
        const maxId = Math.max(...storedMessages.map((msg) => msg.id));
        setNextMessageId(maxId + 1);
        setInitialMessageShown(true);
      } else {
        // Otherwise, show initial message for service pages
        if (hasFourSegments) {
          let title = document.title;
          const ogImageTag = document.querySelector(
            'meta[property="og:image"]',
          ) as HTMLMetaElement;
          const ogImage = ogImageTag ? ogImageTag.content : "/chatbot10.svg";

          const initialMessage: ChatMessage = {
            id: 1,
            text: `<img src="${ogImage}" alt="Service image" width="40px" style="margin-right: 8px; vertical-align: middle;" /> Ask about this ${title}`,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            sender: "receiver",
            img: ogImage,
          };
          setMessages([initialMessage]);
          setNextMessageId(2); // Next message will be ID 2
          setInitialMessageShown(true);
        } else {
          setMessages([]);
          setNextMessageId(1);
        }
      }
    }
  }, [sessionId, hasFourSegments, normalizedPath]);

  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    if (sessionId && messages.length > 0) {
      // Debounce the save operation
      const timeoutId = setTimeout(() => {
        saveMessagesToStorage(messages, sessionId, normalizedPath);
      }, 500);

      return () => clearTimeout(timeoutId);
    }
  }, [messages, sessionId, normalizedPath]);

  const suggestions = [
    "Hello! How can I assist you?",
    "What can I help you with today?",
    "Do you need any support?",
    "How can I make your day better?",
  ];

  const services = [
    "Need help with logo design",
    "Need an SEO audit",
    "Looking for UI/UX design",
    "Looking for website redesign",
    "Looking for AI chatbot Development",
  ];

  // Handle voice transcript updates
  useEffect(() => {
    console.log("Transcript updated:", transcript);
    if (transcript) {
      setInputMessage(transcript);
    }
  }, [transcript]);

  // Auto-focus input when component mounts
  useEffect(() => {
    if (inputRef.current) {
      // Small delay to ensure the component is fully rendered
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isMessageOpen]);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node) &&
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target as Node)
      ) {
        setEmojiPickerVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const scrollToBottom = () => {
    if (messagesContainerRef.current && shouldAutoScroll) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const handleTextUpdate = () => {
    setTimeout(() => {
      scrollToBottom();
    }, 10);
  };

  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        messagesContainerRef.current;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
      setShouldAutoScroll(isAtBottom);
    }
  };

  useEffect(() => {
    if (messages.length > prevMessagesLength.current) {
      setShouldAutoScroll(true);
      scrollToBottom();
    }
    prevMessagesLength.current = messages.length;
  }, [messages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const callChatbotAPI = async (
    question: string,
    url: string,
    title: string,
  ): Promise<ApiResponse> => {
    try {
      const locationInfo = await getUserLocationInfo();
      const response = await axios.post(
        // `${process.env.VITE_CHATBOT_API}/predict`,
        `http://172.168.16.107:8000/predict`,
        // `http://172.168.17.95:8000/predict`,
        {
          question: question,
          session_id: sessionId,
          url: url,
          title: hasFourSegments ? title : null,
          ip_address: locationInfo.ip,
          country: locationInfo.country,
        },
      );
      return response.data;
    } catch (error) {
      console.error("Error calling chatbot API:", error);
      throw error;
    }
  };

  const LinkPreviewAPI = async (urls: string[]): Promise<any> => {
    try {
      const response = await axios.post(
        `${process.env.VITE_LINKPREVIEW_API}/api/scrape-metadata-cheerio`,
        {
          url: urls,
        },
      );
      return response.data;
    } catch (error) {
      console.error("Error calling link preview API:", error);
      throw error;
    }
  };

  const enhanceRelatedServiceLinks = async (
    serviceLinks: any[],
  ): Promise<any[]> => {
    try {
      const urls = serviceLinks.map((link) => link.source);
      const linkPreviewResponse = await LinkPreviewAPI(urls);

      if (
        linkPreviewResponse.success &&
        linkPreviewResponse.results.length > 0
      ) {
        return serviceLinks.map((link) => {
          const matchingResult = linkPreviewResponse.results.find(
            (result: any) => result.url === link.source,
          );
          if (matchingResult && matchingResult.success) {
            return {
              source: link.source,
              title: matchingResult.data.title
                ? matchingResult.data.title
                : "10turtle: Ai-Powered Graphic, Web Design, SEO & Software Company",
              description: matchingResult.data.description
                ? matchingResult.data.description
                : "Professional service by 10turtle",
              image: matchingResult.data.image
                ? matchingResult.data.image
                : "/thumb.png",
              url: matchingResult.data.url
                ? matchingResult.data.url
                : link.source,
            };
          }
          return link;
        });
      }

      return serviceLinks;
    } catch (error) {
      console.error("Error enhancing service links:", error);
      return serviceLinks;
    }
  };

  const enhanceRelatedWorkLinks = async (
    workLinks: RelatedWorkLink[],
  ): Promise<RelatedWorkLink[]> => {
    try {
      const urls = workLinks.map((link) => link.url);
      const linkPreviewResponse = await LinkPreviewAPI(urls);

      if (
        linkPreviewResponse.success &&
        linkPreviewResponse.results.length > 0
      ) {
        return workLinks.map((link) => {
          const matchingResult = linkPreviewResponse.results.find(
            (result: any) => result.url === link.url,
          );
          if (matchingResult && matchingResult.success) {
            return {
              ...link,
              description: matchingResult.data.description
                ? matchingResult.data.description
                : "Professional work by 10turtle",
              image: matchingResult.data.image
                ? matchingResult.data.image
                : "/thumb.png",
            };
          }
          return {
            ...link,
            description: "Professional work by 10turtle",
            image: "/thumb.png",
          };
        });
      }

      return workLinks.map((link) => ({
        ...link,
        description: "Professional work by 10turtle",
        image: "/thumb.png",
      }));
    } catch (error) {
      console.error("Error enhancing work links:", error);
      return workLinks.map((link) => ({
        ...link,
        description: "Professional work by 10turtle",
        image: "/thumb.png",
      }));
    }
  };

  const handleEmojiPickerToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEmojiPickerVisible(!emojiPickerVisible);
  };

  const addEmoji = (emojiData: any) => {
    setInputMessage((prevMessage) => prevMessage + emojiData.native);
    setEmojiPickerVisible(false);

    // Focus input after adding emoji
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleVoiceButtonClick = async () => {
    // Always test current microphone access before proceeding
    const currentPermission = await testMicrophoneAccess();

    if (currentPermission === "denied") {
      // Show instructions for enabling microphone access
      const userAgent = navigator.userAgent;
      let instructions = "";

      if (userAgent.includes("Chrome")) {
        instructions =
          '1. Click the camera/microphone icon in the address bar\n2. Select "Allow" for microphone\n3. Refresh the page';
      } else if (userAgent.includes("Safari")) {
        instructions =
          '1. Go to Safari > Settings for This Website\n2. Set Microphone to "Allow"\n3. Refresh the page';
      } else if (userAgent.includes("Firefox")) {
        instructions =
          '1. Click the microphone icon in the address bar\n2. Select "Allow"\n3. Refresh the page';
      } else {
        instructions =
          '1. Look for the microphone icon in your address bar\n2. Click it and select "Allow"\n3. Refresh the page';
      }

      alert(
        `Microphone access is currently blocked. To enable it:\n\n${instructions}`,
      );
      return;
    }

    // If permission is granted or prompt, try to start listening
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() && !isLoading) {
      const userMessage: ChatMessage = {
        id: nextMessageId,
        text: inputMessage,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "user",
      };

      setMessages((prev) => [...prev, userMessage]);
      setNextMessageId((prev) => prev + 1);

      const currentQuestion = inputMessage;
      setInputMessage("");
      setIsLoading(true);

      // Stop listening if currently active
      if (isListening) {
        stopListening();
      }

      const loadingMessage: ChatMessage = {
        id: nextMessageId + 1,
        text: "",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "receiver",
        isLoading: true,
      };

      setMessages((prev) => [...prev, loadingMessage]);
      setNextMessageId((prev) => prev + 1);

      try {
        const currentPageUrl = window.location.href;
        const currentPageTitle = document.title;
        const apiResponse = await callChatbotAPI(
          currentQuestion,
          currentPageUrl,
          currentPageTitle,
        );

        let enhancedServiceLinks = apiResponse.source_documents || [];
        let enhancedWorkLinks = apiResponse.related_works || [];

        // Enhance both service and work links
        if (enhancedServiceLinks.length > 0) {
          enhancedServiceLinks = await enhanceRelatedServiceLinks(
            enhancedServiceLinks,
          );
        }

        if (enhancedWorkLinks.length > 0) {
          enhancedWorkLinks = await enhanceRelatedWorkLinks(enhancedWorkLinks);
        }

        setMessages((prev) => {
          const withoutLoading = prev.filter((msg) => !msg.isLoading);
          const botResponse: ChatMessage = {
            id:
              withoutLoading.length > 0
                ? Math.max(...withoutLoading.map((m) => m.id)) + 1
                : 1,
            text: apiResponse.answer,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            sender: "receiver",
            follow_up_questions: apiResponse.suggested_questions || [],
            relatedServicelink: enhancedServiceLinks || [],
            related_works_link: enhancedWorkLinks || [],
            isAnimating: true,
          };
          return [...withoutLoading, botResponse];
        });
      } catch (error) {
        setMessages((prev) => {
          const withoutLoading = prev.filter((msg) => !msg.isLoading);
          const errorMessage: ChatMessage = {
            id:
              withoutLoading.length > 0
                ? Math.max(...withoutLoading.map((m) => m.id)) + 1
                : 1,
            text: "<p>Sorry, I'm having trouble connecting right now. Please try again later.</p>",
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            sender: "receiver",
            follow_up_questions: [],
            relatedServicelink: [],
            related_works_link: [],
            isAnimating: true,
          };
          return [...withoutLoading, errorMessage];
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const sendMessage = async (messageText: string) => {
    if (messageText.trim() && !isLoading) {
      const userMessage: ChatMessage = {
        id: nextMessageId,
        text: messageText,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "user",
      };

      setMessages((prev) => [...prev, userMessage]);
      setNextMessageId((prev) => prev + 1);

      const currentQuestion = messageText;
      setInputMessage("");
      setIsLoading(true);

      const loadingMessage: ChatMessage = {
        id: nextMessageId + 1,
        text: "",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "receiver",
        isLoading: true,
      };

      setMessages((prev) => [...prev, loadingMessage]);
      setNextMessageId((prev) => prev + 1);

      try {
        const currentPageUrl = window.location.href;
        const currentPageTitle = document.title;
        const apiResponse = await callChatbotAPI(
          currentQuestion,
          currentPageUrl,
          currentPageTitle,
        );

        let enhancedServiceLinks = apiResponse.source_documents || [];
        let enhancedWorkLinks = apiResponse.related_works || [];

        // Enhance both service and work links
        if (enhancedServiceLinks.length > 0) {
          enhancedServiceLinks = await enhanceRelatedServiceLinks(
            enhancedServiceLinks,
          );
        }

        if (enhancedWorkLinks.length > 0) {
          enhancedWorkLinks = await enhanceRelatedWorkLinks(enhancedWorkLinks);
        }

        setMessages((prev) => {
          const withoutLoading = prev.filter((msg) => !msg.isLoading);
          const botResponse: ChatMessage = {
            id:
              withoutLoading.length > 0
                ? Math.max(...withoutLoading.map((m) => m.id)) + 1
                : 1,
            text: apiResponse.answer,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            sender: "receiver",
            follow_up_questions: apiResponse.suggested_questions || [],
            relatedServicelink: enhancedServiceLinks || [],
            related_works_link: enhancedWorkLinks || [],
            isAnimating: true,
          };
          return [...withoutLoading, botResponse];
        });
      } catch (error) {
        setMessages((prev) => {
          const withoutLoading = prev.filter((msg) => !msg.isLoading);
          const errorMessage: ChatMessage = {
            id:
              withoutLoading.length > 0
                ? Math.max(...withoutLoading.map((m) => m.id)) + 1
                : 1,
            text: "<p>Sorry, I'm having trouble connecting right now. Please try again later.</p>",
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            sender: "receiver",
            follow_up_questions: [],
            relatedServicelink: [],
            related_works_link: [],
            isAnimating: true,
          };
          return [...withoutLoading, errorMessage];
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleAnimationComplete = (messageId: number) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, isAnimating: false } : msg,
      ),
    );
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const handleFollowUpClick = (question: string) => {
    sendMessage(question);
  };

  const handleServiceLinkClick = (url: string) => {
    window.open(url, "_blank");
  };

  const handleWorkLinkClick = (url: string) => {
    window.open(url, "_blank");
  };

  const formatServiceUrl = (url: string) => {
    const parts = url.split("/");
    return parts[parts.length - 1]
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const LoadingDots = () => (
    <div className={styles.loadingDots}>
      <div className={styles.dot}></div>
      <div className={styles.dot}></div>
      <div className={styles.dot}></div>
    </div>
  );

  const handleResetChat = () => {
    // Clear localStorage
    clearChatHistory(sessionId, normalizedPath);

    // Reset messages to initial state
    if (hasFourSegments) {
      let title = document.title;
      const ogImageTag = document.querySelector(
        'meta[property="og:image"]',
      ) as HTMLMetaElement;
      const ogImage = ogImageTag ? ogImageTag.content : "/chatbot10.svg";

      const initialMessage: ChatMessage = {
        id: 1,
        text: `<img src="${ogImage}" alt="Service image" width="40px" style="margin-right: 8px; vertical-align: middle;" /> Ask about this ${title}`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "receiver",
        img: ogImage,
      };
      setMessages([initialMessage]);
      setNextMessageId(2);
    } else {
      setMessages([]);
      setNextMessageId(1);
    }

    // Clear input
    setInputMessage("");

    // Stop voice recognition if active
    if (isListening) {
      stopListening();
    }

    // Generate new session ID and STORE it
    const newSessionId = generateSessionId();
    storeSessionId(newSessionId, normalizedPath); // ← FIXED: Store the new session ID
    setSessionId(newSessionId);

    // Focus input
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const renderMessageContent = (message: ChatMessage) => {
    const handleWishlistToggle = async (
      serviceTitle: string,
      currentWishlistStatus: boolean,
    ) => {
      const token = localStorage.getItem("auth-token");

      try {
        // Determine which endpoint to use based on current wishlist status
        const endpoint = currentWishlistStatus
          ? `http://172.168.16.107:8123/wishlist/remove`
          : // ? `${process.env.VITE_CHATBOT_API}/wishlist/metatag`
            `http://172.168.16.107:8123/wishlist`;
        // : `${process.env.VITE_CHATBOT_API}/wishlist`;

        const response = await axios.post(
          endpoint,
          {
            metaTag: serviceTitle, // Using title instead of ID as requested
          },
          {
            headers: {
              Authorization: token ? `${token}` : "",
            },
          },
        );

        if (response.status === 200 || response.status === 201) {
          // Update local state to toggle wishlist status
          setWishlistStates((prev) => ({
            ...prev,
            [serviceTitle]: !currentWishlistStatus,
          }));

          toast.success(
            currentWishlistStatus
              ? "Removed from wishlist"
              : "Added to wishlist",
            {
              duration: 4000,
              icon: currentWishlistStatus ? "❌" : "✅",
              ariaProps: {
                role: "status",
                "aria-live": "polite",
              },
              removeDelay: 1000,
            },
          );
        } else {
          console.error("Failed to update wishlist");
          toast.error("Something went wrong");
        }
      } catch (error) {
        console.error("Error updating wishlist:", error);
        toast.error("Failed to update wishlist");
      }
    };

    if (message.sender === "user") {
      return (
        <div key={message.id} className={styles.userMessageItem}>
          <div className={styles.userMsg}>
            <div className={styles.userMessageText}>
              <p>{message.text}</p>
            </div>
            <div className={styles.userMessageTime}>
              <span className={styles.usermessageTime}>{message.time}</span>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div key={message.id} className={styles.receivemessageItem}>
          <div className={styles.receivemessageAvatar}>
            <img src="/chatbot10.svg" alt="Profile" />
          </div>
          <div className={styles.receiveMsg}>
            <div className={styles.receivemessageText}>
              {message.isLoading ? (
                <LoadingDots />
              ) : message.isAnimating ? (
                <AnimatedText
                  htmlContent={message.text}
                  onComplete={() => handleAnimationComplete(message.id)}
                  onTextUpdate={handleTextUpdate}
                  speed={20}
                />
              ) : (
                <div dangerouslySetInnerHTML={{ __html: message.text }} />
              )}
            </div>
            {/* Related Works with enhanced preview */}
            {!message.isLoading &&
              !message.isAnimating &&
              message.related_works_link &&
              message.related_works_link.length > 0 && (
                <div className={styles.relatedSection}>
                  <h4 className={styles.sectionTitle}>Related Works:</h4>
                  <div className={styles.relatedLinksContainerImg}>
                    {message.related_works_link.map((work, index) => (
                      <div
                        key={index}
                        className={styles.ogCard}
                        onClick={() => handleWorkLinkClick(work.url)}
                      >
                        <div className={styles.ogImage}>
                          <img
                            src={work.image || "/thumb.png"}
                            alt={work.title || "Work"}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/thumb.png";
                            }}
                          />
                        </div>
                        <div className={styles.ogDetails}>
                          <h5>{work.title}</h5>
                          <p>
                            {work.description ||
                              "Professional work by 10turtle"}
                          </p>
                        </div>
                        <FiExternalLink size={16} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            {/* Related service card with img */} 
            {!message.isLoading &&
              !message.isAnimating &&
              message.relatedServicelink &&
              message.relatedServicelink?.length > 0 && (
                <div className={styles.relatedSection}>
                  <h4 className={styles.sectionTitle}>Related Services:</h4>
                  <div className={styles.relatedLinksContainerImg}>
                    {message.relatedServicelink.map((link: any, i) => {
                      const serviceTitle =
                        link.title || formatServiceUrl(link.source);
                      const isWishlisted =
                        wishlistStates[serviceTitle] || false;

                      return (
                        <div
                          key={i}
                          className={styles.ogCard}
                          onClick={() => handleServiceLinkClick(link.source)}
                        >
                          <div className={styles.ogImage}>
                            <img
                              src={link.image || "/thumb.png"}
                              alt={link.title || "Service"}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  "/thumb.png";
                              }}
                            />

                            {/* Wishlist Button */}
                          </div>

                          <div className={styles.ogDetails}>
                            <h5>{serviceTitle}</h5>
                            <p>
                              {link.description ||
                                "Professional service by 10Turtle"}
                            </p>
                          </div>

                          <div className={styles.wishlistContainer}>
                            <FiExternalLink size={16} />
                            {isWishlisted === false ? (
                              <img
                                src="/heart.svg"
                                alt="wishlist"
                                className={styles.serviceWishImg}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();

                                  handleWishlistToggle(
                                    serviceTitle,
                                    isWishlisted,
                                  );
                                }}
                                style={{ cursor: "pointer" }}
                              />
                            ) : (
                              <img
                                src="/fillheart.svg"
                                alt="wishlist"
                                className={styles.serviceWishImg}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();

                                  handleWishlistToggle(
                                    serviceTitle,
                                    isWishlisted,
                                  );
                                }}
                                style={{ cursor: "pointer" }}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            {/* Follow-up Questions */}
            {!message.isLoading &&
              !message.isAnimating &&
              message.follow_up_questions &&
              message.follow_up_questions.length > 0 && (
                <div className={styles.followUpSection}>
                  <h4 className={styles.sectionTitle1}>
                    Any questions about this service
                  </h4>
                  <div className={styles.followUpContainer}>
                    {message.follow_up_questions.map((question, index) => (
                      <button
                        key={index}
                        className={styles.followUpQuestion}
                        onClick={() => handleFollowUpClick(question)}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            {!message.isLoading && (
              <div className={styles.receiveMessageTime}>
                <span className={styles.receivemessageTime}>
                  {message.time}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
  };

  return (
    <div
      className={styles.messageContainer}
      style={{
        height: lastMessage !== null ? "80vh" : "",
      }}
    >
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.profile}>
            <img src="/fav.png" alt="Profile" className={styles.avatar} />
            <div className={styles.profileInfo}>
              <span className={styles.name}>AskTurtle</span>
              <span className={styles.status}>I am here to help you!</span>
            </div>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.resetButton}
            onClick={handleResetChat}
            title="Reset Chat"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C9.25022 4 6.82447 5.38734 5.38451 7.50024"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 7.50024H5.38451V4.88477"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button className={styles.menuButton} onClick={handleClose}>
            <IoMdCloseCircleOutline color="white" size={20} />
          </button>
        </div>
      </div>

      {messages.length !== 0 ? (
        <div
          className={styles.messageContent}
          ref={messagesContainerRef}
          onScroll={handleScroll}
        >
          {messages.map((msg) => renderMessageContent(msg))}
        </div>
      ) : (
        <div className={styles.messageContent1}>
          <div className={styles.noMessages}>
            <h3>Confused? Ask us anything!</h3>
            <div
              className={styles.suggestionContainer}
              style={{ justifyContent: "center" }}
            >
              {services.map((suggestion, index) => (
                <div
                  key={index}
                  className={styles.suggestedMessage}
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={styles.inputArea}>
        {/* Emoji Picker Container */}
        {emojiPickerVisible && (
          <div className={styles.emojiPickerContainer} ref={emojiPickerRef}>
            <Picker
              data={data}
              onEmojiSelect={addEmoji}
              skinTonePosition="none"
              previewPosition="none"
              maxFrequentRows={2}
              emojiSize={20}
              emojiButtonSize={36}
              dynamicWidth={true}
              perLine="7"
            />
          </div>
        )}

        {/* Voice status indicator */}
        {isListening && (
          <div className={styles.voiceStatusIndicator}>
            <div className={styles.voiceAnimation}>
              <div className={styles.voiceWave}></div>
              <div className={styles.voiceWave}></div>
              <div className={styles.voiceWave}></div>
            </div>
            <span>Listening...</span>
          </div>
        )}

        <input
          ref={inputRef}
          type="text"
          placeholder={isListening ? "Listening..." : "Send Your Message Here"}
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          className={styles.messageInput}
          maxLength={2500}
          onKeyPress={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
        />
        <div className={styles.inputButtons}>
          {/* Voice Button */}
          <button
            type="button"
            className={`${styles.sendButton} ${
              isListening ? styles.voiceActive : ""
            } ${micPermission === "denied" ? styles.voiceDenied : ""}`}
            onClick={handleVoiceButtonClick}
            disabled={!isSupported || isLoading}
            title={
              !isSupported
                ? "Voice recognition not supported in this browser"
                : micPermission === "denied"
                ? "Microphone access denied. Click to see instructions."
                : micPermission === "granted"
                ? isListening
                  ? "Stop listening"
                  : "Start voice input"
                : "Request microphone permission"
            }
          >
            <img
              src="/service/voice.svg"
              alt="Voice"
              className={styles.iconImg}
              style={{
                filter: isListening
                  ? "brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(346%) brightness(104%) contrast(97%)"
                  : micPermission === "denied"
                  ? "brightness(0) saturate(100%) invert(50%) sepia(0%) saturate(1000%) hue-rotate(0deg) brightness(70%) contrast(100%)"
                  : "none",
              }}
            />
            {micPermission === "prompt" && (
              <div className={styles.permissionIndicator}>!</div>
            )}
          </button>

          <button
            ref={emojiButtonRef}
            className={styles.sendButton}
            onClick={handleEmojiPickerToggle}
            type="button"
            disabled={isLoading}
          >
            <img
              src="/service/emoji.svg"
              alt="Emoji"
              className={styles.iconImg}
            />
          </button>

          {/* Send Button */}
          <button
            className={styles.sendButton}
            onClick={handleSendMessage}
            disabled={isLoading || !inputMessage.trim()}
          >
            <img
              src="/service/send.svg"
              alt="Send"
              className={styles.iconImg}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Message;
