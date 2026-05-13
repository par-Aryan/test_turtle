// Message.tsx
import React, { useEffect, useRef, useState } from "react";
import styles from "./message.module.scss";
import axios from "axios";
import { IoMdCloseCircleOutline } from "react-icons/io";
import {
  FiExternalLink,
  FiArrowLeft,
  FiPlus,
  FiTrash2,
  FiMessageSquare,
  FiClock,
} from "react-icons/fi";
import ScrollContainer from "react-indiana-drag-scroll";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";
import useVoiceRecognition from "./useVoiceRecognition";
import { Link, useLocation } from "@remix-run/react";
import getUserLocationInfo from "./getUserLocationInfo";
import toast from "react-hot-toast";

interface MessageProps {
  onClose: () => void;
  isMessageOpen: boolean;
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

interface Conversation {
  _id: string;
  user_id: string;
  title: string;
  created_at: string;
  last_activity: string;
  context_data: any;
}

interface ApiResponse {
  answer: string;
  follow_up_questions: string[];
  suggested_questions: string[];
  source_documents: RelatedServiceLink[];
  related_works: RelatedWorkLink[];
  should_collect_email?: boolean;
}

type ViewType = "home" | "messages" | "chat";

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

const Message: React.FC<MessageProps> = ({ onClose, isMessageOpen }) => {
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emojiPickerVisible, setEmojiPickerVisible] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const emojiButtonRef = useRef<HTMLButtonElement>(null);
  const prevMessagesLength = useRef(0);

  // View state
  const [currentView, setCurrentView] = useState<ViewType>("chat");

  // Chat history related states
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<
    string | null
  >(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isLoadingConversation, setIsLoadingConversation] = useState(false);
  const [deletingConversationId, setDeletingConversationId] = useState<
    string | null
  >(null);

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

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [initialMessageShown, setInitialMessageShown] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  const segments = pathname.replace(/^\/|\/$/g, "").split("/");
  const hasFourSegments = segments.length === 4;
  const [wishlistStates, setWishlistStates] = useState<{
    [key: string]: boolean;
  }>({});

  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);

  // Email collection states
  const [shouldCollectEmail, setShouldCollectEmail] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [isSubmittingEmail, setIsSubmittingEmail] = useState(false);

  const services = [
    "Need help with logo design",
    "Need an SEO audit",
    "Looking for UI/UX design",
    "Looking for website development",
    "Looking for AI chatbot development",
  ];

  // Fetch chat history
  const fetchChatHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const response = await axios.get(
        `${process.env.VITE_CHATBOT_API}/conversations`,
      );
      setConversations(response.data);
    } catch (error) {
      console.error("Error fetching chat history:", error);
      toast.error("Failed to load chat history");
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Delete conversation
  const deleteConversation = async (
    conversationId: string,
    event: React.MouseEvent,
  ) => {
    event.stopPropagation();

    if (!confirm("Are you sure you want to delete this conversation?")) {
      return;
    }

    setDeletingConversationId(conversationId);

    try {
      await axios.patch(
        `${process.env.VITE_CHATBOT_API}/conversations/${conversationId}/delete`,
      );

      setConversations((prev) =>
        prev.filter((conv) => conv._id !== conversationId),
      );

      if (currentConversationId === conversationId) {
        setCurrentConversationId(null);
        setMessages([]);
        createNewConversation();
      }

      toast.success("Conversation deleted successfully");
    } catch (error) {
      console.error("Error deleting conversation:", error);
      toast.error("Failed to delete conversation");
    } finally {
      setDeletingConversationId(null);
    }
  };

  // Create new conversation
  const createNewConversation = async () => {
    try {
      const response = await axios.post(
        `${process.env.VITE_CHATBOT_API}/conversations`,
      );
      const newConversation = response.data;
      setCurrentConversationId(newConversation._id);
      setCurrentView("chat");

      setConversations((prev) => [newConversation, ...prev]);

      if (hasFourSegments) {
        let title = document.title;
        const ogImageTag = document.querySelector(
          'meta[property="og:image"]',
        ) as HTMLMetaElement;
        const ogImage = ogImageTag ? ogImageTag.content : "/chatbot10.svg";

        const initialMessage: any = {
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
        setInitialMessageShown(true);
      } else {
        setMessages([]);
      }
    } catch (error) {
      console.error("Error creating new conversation:", error);
      toast.error("Failed to create new conversation");
    }
  };

  // Handle voice transcript updates
  useEffect(() => {
    if (transcript) {
      setInputMessage(transcript);
    }
  }, [transcript]);

  // Auto-focus input when in chat view
  useEffect(() => {
    if (inputRef.current && currentView === "chat") {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isMessageOpen, currentView]);

  // Load chat history and create new conversation when component mounts
  useEffect(() => {
    if (isMessageOpen) {
      fetchChatHistory();
      createNewConversation();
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

  const handleClose = () => {
    if (isListening) {
      stopListening();
    }
    setMessages([]);
    setCurrentConversationId(null);
    onClose();
  };

  const handleBackToChat = () => {
    setIsLoading(false);
    setIsLoadingConversation(false);
    setCurrentView("chat");
  };

  const handleNewChat = () => {
    setMessages([]);
    setCurrentConversationId(null);
    createNewConversation();
  };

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
    conversationId: string,
  ): Promise<ApiResponse> => {
    try {
      const locationInfo = await getUserLocationInfo();
      const response = await axios.post(
        `${process.env.VITE_CHATBOT_API}/conversations/${conversationId}/messages`,
        {
          question: question,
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

  const collectEmailAPI = async (email: string): Promise<void> => {
    try {
      await axios.post(
        `${process.env.VITE_CHATBOT_API}/conversations/${currentConversationId}/collect-email`,
        {
          email: email,
        },
      );
    } catch (error) {
      console.error("Error collecting email:", error);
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
              isWishlist: link.isWishlist || false,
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

    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleEmailSubmit = async () => {
    if (emailInput.trim() && !isSubmittingEmail && currentConversationId) {
      setIsSubmittingEmail(true);
      try {
        await collectEmailAPI(emailInput);
        setShouldCollectEmail(false);
        setEmailInput("");
        toast.success("Email collected successfully!");
      } catch (error) {
        console.error("Error submitting email:", error);
        toast.error("Failed to submit email. Please try again.");
      } finally {
        setIsSubmittingEmail(false);
      }
    }
  };

  const handleVoiceButtonClick = async () => {
    const currentPermission = await testMicrophoneAccess();

    if (currentPermission === "denied") {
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

    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const sendMessage = async (messageText: string) => {
    if (messageText.trim() && !isLoading && currentConversationId) {
      const userMessage: ChatMessage = {
        id: messages.length + 1,
        text: messageText,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "user",
      };

      setMessages((prev) => [...prev, userMessage]);
      const currentQuestion = messageText;
      setInputMessage("");
      setIsLoading(true);

      if (isListening) {
        stopListening();
      }

      const loadingMessage: ChatMessage = {
        id: messages.length + 2,
        text: "",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "receiver",
        isLoading: true,
      };

      setMessages((prev) => [...prev, loadingMessage]);

      try {
        const currentPageUrl = window.location.href;
        const currentPageTitle = document.title;
        const apiResponse = await callChatbotAPI(
          currentQuestion,
          currentPageUrl,
          currentPageTitle,
          currentConversationId,
        );

        let enhancedServiceLinks = apiResponse.source_documents || [];
        let enhancedWorkLinks = apiResponse.related_works || [];

        if (enhancedServiceLinks.length > 0) {
          enhancedServiceLinks = await enhanceRelatedServiceLinks(
            enhancedServiceLinks,
          );
        }

        if (enhancedWorkLinks.length > 0) {
          enhancedWorkLinks = await enhanceRelatedWorkLinks(enhancedWorkLinks);
        }

        // Check if email collection is required
        if (apiResponse.should_collect_email) {
          setShouldCollectEmail(true);
        }

        setMessages((prev) => {
          const withoutLoading = prev.filter((msg) => !msg.isLoading);
          const botResponse: ChatMessage = {
            id: prev.length + 1,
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
            id: prev.length + 1,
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

  const handleSendMessage = async () => {
    if (inputMessage.trim() && !isLoading) {
      await sendMessage(inputMessage);
    }
  };

  // Load conversation messages
  const loadConversationMessages = async (conversationId: string) => {
    setIsLoadingConversation(true);
    setIsLoading(true);

    try {
      const response = await axios.get(
        `${process.env.VITE_CHATBOT_API}/conversations/${conversationId}/messages`,
      );
      const messagesData = response.data;

      const formattedMessages: ChatMessage[] = [];

      for (let index = 0; index < messagesData.length; index++) {
        const msg = messagesData[index];

        let enhancedServiceLinks = msg.source_documents || [];
        let enhancedWorkLinks = msg.related_works || [];

        if (enhancedServiceLinks.length > 0) {
          enhancedServiceLinks = await enhanceRelatedServiceLinks(
            enhancedServiceLinks,
          );
        }

        if (enhancedWorkLinks.length > 0) {
          enhancedWorkLinks = await enhanceRelatedWorkLinks(enhancedWorkLinks);
        }

        const formattedMessage: ChatMessage = {
          id: index + 111000,
          text: msg.content || msg.text,
          time: new Date(msg.created_at || Date.now()).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          sender: msg.sender === "user" ? "user" : "receiver",
          follow_up_questions: msg.suggested_questions || [],
          suggested_questions: msg.suggested_questions || [],
          relatedServicelink: enhancedServiceLinks,
          related_works_link: enhancedWorkLinks,
        };

        formattedMessages.push(formattedMessage);
      }

      setMessages(formattedMessages);
      setCurrentConversationId(conversationId);
      setCurrentView("chat");
    } catch (error) {
      console.error("Error loading conversation messages:", error);
      toast.error("Failed to load conversation");
    } finally {
      setIsLoadingConversation(false);
      setIsLoading(false);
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

  const renderMessageContent = (message: ChatMessage) => {
    const handleWishlistToggle = async (
      serviceTitle: string,
      currentWishlistStatus: boolean,
      source: string,
    ) => {
      const token = localStorage.getItem("auth-token");

      try {
        const endpoint = currentWishlistStatus
          ? `${process.env.VITE_CHATBOT_API}/wishlist/remove`
          : `${process.env.VITE_CHATBOT_API}/wishlist`;

        const response = await axios.post(
          endpoint,
          {
            metaTag: serviceTitle,
            url: source,
          },
          {
            headers: {
              Authorization: token ? `${token}` : "",
            },
          },
        );

        if (response.status === 200 || response.status === 201) {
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
            <img src="/chatbot/shelly.webp" alt="Profile" />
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

            {!message.isLoading &&
              !message.isAnimating &&
              message.related_works_link &&
              message.related_works_link.length > 0 && (
                <div className={styles.relatedSection}>
                  <h4 className={styles.sectionTitle}>Related Works:</h4>
                  <div className={styles.relatedLinksContainerImg}>
                    {message.related_works_link.map((work, index) => (
                      <div
                        key={index * 9}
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
                      const isWishlisted = wishlistStates.hasOwnProperty(
                        serviceTitle,
                      )
                        ? wishlistStates[serviceTitle]
                        : link.isWishlist;

                      return (
                        <div
                          key={i * 2}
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
                            {/* {isWishlisted === false ? (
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
                                    link.source,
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
                                    link.source,
                                  );
                                }}
                                style={{ cursor: "pointer" }}
                              />
                            )} */}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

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
                        key={index * 15}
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

  // HOME VIEW - Removed as we now go directly to chat
  // Users now start directly in chat mode when clicking "Ask Shelly"

  /*
  if (currentView === "home") {
    // Home view code commented out since we go directly to chat
  }
  */

  // MESSAGES VIEW (All Chat History)
  if (currentView === "messages") {
    return (
      <div className={styles.messageContainer}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <button className={styles.backButton} onClick={handleBackToChat}>
              <FiArrowLeft color="white" size={20} />
            </button>
            <h3 className={styles.headerTitle}>Messages</h3>
          </div>
          <button className={styles.menuButton} onClick={handleClose}>
            <IoMdCloseCircleOutline color="white" size={22} />
          </button>
        </div>

        <div className={styles.messagesViewContent}>
          {/* Loading Overlay */}
          {isLoadingConversation && (
            <div className={styles.conversationLoadingOverlay}>
              <div className={styles.conversationLoadingContent}>
                <LoadingDots />
                <p>Loading conversation...</p>
                <small>Enhancing links and content</small>
              </div>
            </div>
          )}

          {/* Message Hint */}
          {/* <div className={styles.messageHint}>
            <div className={styles.messageHintAvatar}>
              <img src="/fav.png" alt="Avatar" />
            </div>
            <div className={styles.messageHintContent}>
              <h5>You'll get replies here and in your email: ...</h5>
              <p>Appinventiv • Just now</p>
            </div>
            <span className={styles.unreadDot}></span>
          </div> */}

          {/* All Conversations */}
          {isLoadingHistory ? (
            <div className={styles.historyLoading}>
              <LoadingDots />
            </div>
          ) : conversations.length === 0 ? (
            <div className={styles.noHistory}>
              <img src="/chatbot/shelly.webp" alt="No history" width={60} />
              <p>No conversations yet. Start a new one!</p>
            </div>
          ) : (
            <div className={styles.conversationsList}>
              {conversations.map((conversation) => (
                <div
                  key={conversation._id}
                  className={`${styles.conversationItem} ${
                    isLoadingConversation ? styles.conversationItemDisabled : ""
                  }`}
                  onClick={() =>
                    !isLoadingConversation &&
                    loadConversationMessages(conversation._id)
                  }
                >
                  <div className={styles.conversationAvatar}>
                    <img src="/fav.png" alt="Avatar" />
                  </div>
                  <div className={styles.conversationContent}>
                    <h5>{conversation.title}</h5>
                    <p>
                      {new Date(conversation.created_at).toLocaleDateString()} •{" "}
                      {new Date(conversation.created_at).toLocaleTimeString(
                        [],
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </p>
                  </div>
                  <div className={styles.conversationActions}>
                    <FiExternalLink size={20} />
                    <button
                      className={styles.deleteButton}
                      onClick={(e) => deleteConversation(conversation._id, e)}
                      disabled={deletingConversationId === conversation._id}
                      title="Delete conversation"
                    >
                      {deletingConversationId === conversation._id ? (
                        <div className={styles.deleteSpinner}></div>
                      ) : (
                        <FiTrash2 size={20} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Bottom Send Message Button */}
        <div className={styles.bottomSendButton}>
          <button
            className={styles.sendMessageButton}
            onClick={createNewConversation}
            disabled={isLoadingConversation}
          >
            Send us a message
            <FiMessageSquare size={20} />
          </button>
        </div>

        {/* Bottom Navigation */}
        <div className={styles.bottomNav}>
          <button className={styles.navButton} onClick={handleNewChat}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Home</span>
          </button>
          <button className={`${styles.navButton} ${styles.navButtonActive}`}>
            <FiMessageSquare size={24} />
            <span>Messages</span>
          </button>
        </div>
      </div>
    );
  }

  // CHAT VIEW (Actual Conversation)
  return (
    <div className={styles.messageContainer} style={{ height: "80vh" }}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.profile}>
            <img
              src="/chatbot/shelly.webp"
              alt="Profile"
              className={styles.avatar}
            />
            <div className={styles.profileInfo}>
              <span className={styles.name}>Ask Shelly</span>
              <span className={styles.status}>I am here to help you!</span>
            </div>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.historyButton}
            disabled={isLoading}
            onClick={() => {
              setMessages([]);
              fetchChatHistory();
              setTimeout(() => {
                setCurrentView("messages");
              }, 100);
            }}
            title="Chat History"
          >
            <FiClock color={isLoading ? "gray" : "white"} size={20} />
          </button>
          <button className={styles.menuButton} onClick={handleClose}>
            <IoMdCloseCircleOutline color="white" size={22} />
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
                  key={index * 63}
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

      {/* Email Collection Component */}
      {shouldCollectEmail && (
        <div className={styles.emailCollectionContainer}>
          <div className={styles.emailCollectionContent}>
            {/* <h4>📧 Please provide your email</h4> */}
            <p>We will response back to you with in 30min.</p>
            <div className={styles.emailInputGroup}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className={styles.emailInput}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleEmailSubmit();
                  }
                }}
              />
              <button
                className={styles.emailSubmitButton}
                onClick={handleEmailSubmit}
                disabled={isSubmittingEmail || !emailInput.trim()}
              >
                {isSubmittingEmail ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={styles.inputArea}>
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
          disabled={!currentConversationId}
          onKeyPress={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
        />
        <div className={styles.inputButtons}>
          <button
            type="button"
            className={`${styles.sendButton} ${
              isListening ? styles.voiceActive : ""
            } ${micPermission === "denied" ? styles.voiceDenied : ""}`}
            onClick={handleVoiceButtonClick}
            disabled={!isSupported || isLoading || !currentConversationId}
            title={
              !currentConversationId
                ? "Start a conversation first"
                : !isSupported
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
            disabled={isLoading || !currentConversationId}
          >
            <img
              src="/service/emoji.svg"
              alt="Emoji"
              className={styles.iconImg}
            />
          </button>

          <button
            className={styles.sendButton}
            onClick={handleSendMessage}
            disabled={
              isLoading || !inputMessage.trim() || !currentConversationId
            }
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
