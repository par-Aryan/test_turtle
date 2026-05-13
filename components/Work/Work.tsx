import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  Suspense,
} from "react";
import styles from "./Work.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";
import CardsSkeleton from "./cardSkeleton/cardSkeleton";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
  useParams,
} from "@remix-run/react";
import { FiFilter, FiSearch } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";
import { Select } from "antd";
import Footer1 from "components/Footer/Footer1";
import GooglePagination from "components/GooglePagination/GooglePagination";

const { Option } = Select;

// Global mute state - shared with MediaCarousel and other components
let globalMuteState = true;
const muteStateListeners = new Set<(muted: boolean) => void>();

// Function to update global mute state and notify all components
const setGlobalMuteState = (muted: boolean) => {
  globalMuteState = muted;
  muteStateListeners.forEach((listener) => listener(muted));
};

// Function to subscribe to global mute state changes
const subscribeToMuteState = (listener: (muted: boolean) => void) => {
  muteStateListeners.add(listener);
  return () => muteStateListeners.delete(listener);
};

interface Project {
  id: string;
  imgSrc: string;
  title: string;
  titleUrl: string;
  description: string;
  alt: string;
  category: string;
  subCategory: string;
  caseStydyId: string;
  videoURL: string | null;
  url?: string;
  thumbUrl?: string | null;
}

const Work = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const params = useParams();

  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const pageFromUrl = parseInt(params.pageNumber || "1", 10);
  const [currentPage, setCurrentPage] = useState(pageFromUrl);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [industry, setIndustry] = useState<any>([]);
  const [subCategory, setSubCategory] = useState<any>([]);

  // Video state management - removed individual mute state
  const [hoveredVideos, setHoveredVideos] = useState<Set<string>>(new Set());
  const [playingVideos, setPlayingVideos] = useState<Set<string>>(new Set());

  // Use global mute state instead of individual mute state
  const [globalMuted, setGlobalMuted] = useState(globalMuteState);

  const [videoProgress, setVideoProgress] = useState<{ [key: string]: number }>(
    {},
  );

  // Refs
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement }>({});
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeouts = useRef<{ [key: string]: NodeJS.Timeout }>({});
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalItems, setTotalItems] = useState<any>(0);
  const [isMobile, setIsMobile] = useState(false);

  // URL state
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("title") || "",
  );
  const [selectedIndustry, setSelectedIndustry] = useState(
    searchParams.get("industry") || "All",
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState(
    searchParams.get("subCategoryTitleUrl") || "All",
  );
  const [filterOpen, setFilterOpen] = useState(true);

  const ITEMS_PER_PAGE = 12;

  // Subscribe to global mute state changes
  useEffect(() => {
    const unsubscribe = subscribeToMuteState((muted: boolean) => {
      setGlobalMuted(muted);
      // Update all video elements immediately
      Object.values(videoRefs.current).forEach((video) => {
        if (video) {
          video.muted = muted;
        }
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Optimized video event handlers - updated to use global mute state
  const setupVideoHandlers = useCallback(
    (video: HTMLVideoElement, videoId: string) => {
      const handlePlay = () =>
        setPlayingVideos((prev) => new Set([...prev, videoId]));
      const handlePause = () =>
        setPlayingVideos((prev) => {
          const newSet = new Set(prev);
          newSet.delete(videoId);
          return newSet;
        });
      const handleEnded = () => {
        setPlayingVideos((prev) => {
          const newSet = new Set(prev);
          newSet.delete(videoId);
          return newSet;
        });
        setVideoProgress((prev) => ({ ...prev, [videoId]: 0 }));
        video.currentTime = 0;
      };
      const handleTimeUpdate = () => {
        if (video.duration) {
          const progress = (video.currentTime / video.duration) * 100;
          setVideoProgress((prev) => ({
            ...prev,
            [videoId]: Math.min(100, Math.max(0, progress)),
          }));
        }
      };

      video.addEventListener("play", handlePlay);
      video.addEventListener("pause", handlePause);
      video.addEventListener("ended", handleEnded);
      video.addEventListener("timeupdate", handleTimeUpdate);

      // Set initial state to global mute state
      video.muted = globalMuted;

      return () => {
        video.removeEventListener("play", handlePlay);
        video.removeEventListener("pause", handlePause);
        video.removeEventListener("ended", handleEnded);
        video.removeEventListener("timeupdate", handleTimeUpdate);
      };
    },
    [globalMuted],
  );

  // Video ref setup
  const setupVideoRef = useCallback(
    (element: HTMLVideoElement | null, id: string) => {
      if (element) {
        videoRefs.current[id] = element;
        return setupVideoHandlers(element, id);
      } else {
        delete videoRefs.current[id];
      }
    },
    [setupVideoHandlers],
  );

  // Hover handlers with debouncing
  const handleMouseEnter = useCallback((id: string) => {
    // Clear any existing timeout for this video
    if (hoverTimeouts.current[id]) {
      clearTimeout(hoverTimeouts.current[id]);
    }

    setHoveredVideos((prev) => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });

    // Delay video play to prevent flickering on quick hovers
    hoverTimeouts.current[id] = setTimeout(() => {
      const videoElement = videoRefs.current[id];
      if (videoElement) {
        videoElement.play().catch((err) => {
          console.log("Auto-play prevented:", err);
        });
      }
    }, 100);
  }, []);

  const handleMouseLeave = useCallback((id: string) => {
    // Clear timeout if user leaves before delay
    if (hoverTimeouts.current[id]) {
      clearTimeout(hoverTimeouts.current[id]);
      delete hoverTimeouts.current[id];
    }

    setHoveredVideos((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });

    const videoElement = videoRefs.current[id];
    if (videoElement) {
      videoElement.pause();
      videoElement.currentTime = 0;
    }

    setPlayingVideos((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });

    setVideoProgress((prev) => ({ ...prev, [id]: 0 }));
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(
    (e: React.MouseEvent, videoId: string) => {
      e.preventDefault();
      e.stopPropagation();

      const videoElement = videoRefs.current[videoId];
      if (!videoElement) return;

      if (playingVideos.has(videoId)) {
        videoElement.pause();
      } else {
        videoElement.play().catch((err) => {
          console.log("Play error:", err);
        });
      }
    },
    [playingVideos],
  );

  // Toggle mute - now updates global mute state
  const toggleMute = useCallback(
    (e: React.MouseEvent, videoId: string) => {
      e.preventDefault();
      e.stopPropagation();

      const videoElement = videoRefs.current[videoId];
      if (!videoElement) return;

      const newMutedState = !globalMuted;

      // Update global mute state - this will automatically update all components
      setGlobalMuteState(newMutedState);
    },
    [globalMuted],
  );

  // API functions remain the same...
  const GetProjectData = async (
    page: number = 1,
    appendData: boolean = false,
  ) => {
    if (page === 1) {
      setLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      let apiUrl = "";
      const isSearchRoute = location.pathname.includes("/search/searchWork");
      const titleParam = searchParams.get("title");
      const industryParam = searchParams.get("industry");
      const subCategoryParam = searchParams.get("subCategoryTitleUrl");
      const hasSearchParams = !!(
        titleParam ||
        industryParam ||
        subCategoryParam
      );

      if (isSearchRoute || hasSearchParams) {
        const title = titleParam || "All";
        const industry = industryParam || "All";
        const subCategoryTitleUrl = subCategoryParam || "All";

        apiUrl = `${
          process.env.VITE_BASE_URL
        }/search/searchWork?title=${encodeURIComponent(
          title,
        )}&industry=${encodeURIComponent(
          industry,
        )}&subCategoryTitleUrl=${encodeURIComponent(
          subCategoryTitleUrl,
        )}&page=${page}&limit=${ITEMS_PER_PAGE}`;
      } else {
        apiUrl = `${process.env.VITE_BASE_URL}/search/searchWork?title=All&industry=All&subCategoryTitleUrl=All&page=${page}&limit=${ITEMS_PER_PAGE}`;
      }

      const response = await axios.get(apiUrl);
      const totalCount = response.data.meta?.totalPages || 1; // Adjust based on your API response
      setTotalPages(totalCount);
      setTotalItems(response.data.meta?.totalCount || 0);

      let projectsData = response.data.paginatedResults || [];
      // if (response.data.data) {
      //   projectsData = response.data.data;
      // }

      const transformedProjects: Project[] = projectsData.map((val: any) => ({
        id: val._id,
        imgSrc: `${process.env.PUBLIC_IMAGE_URL}/${val.imageURL}`,
        title: val.title,
        titleUrl: val.titleUrl,
        description: val.description,
        alt: val.title,
        category: val.type,
        subCategory: val.subCategory,
        caseStydyId: val.caseStydyId,
        videoURL: val.videoURL
          ? `${process.env.PUBLIC_IMAGE_URL}/${val.videoURL}`
          : null,
        thumbUrl: val.thumbUrl
          ? `${process.env.PUBLIC_IMAGE_URL}/${val.thumbUrl}`
          : null,
      }));

      const hasMore = transformedProjects.length === ITEMS_PER_PAGE;
      setHasMoreData(hasMore);

      if (appendData && page > 1) {
        setFilteredProjects((prev) => [...prev, ...transformedProjects]);
      } else {
        setFilteredProjects(transformedProjects);
        // Reset video states when loading new data
        setHoveredVideos(new Set());
        setPlayingVideos(new Set());
        setVideoProgress({});
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      if (!appendData) {
        setFilteredProjects([]);
      }
      setHasMoreData(false);
    } finally {
      setLoading(false);
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    // Build query string from current search params
    const params = new URLSearchParams();
    if (searchQuery && searchQuery !== "All") {
      params.set("title", searchQuery);
    }
    if (selectedIndustry && selectedIndustry !== "All") {
      params.set("industry", selectedIndustry);
    }
    if (selectedSubCategory && selectedSubCategory !== "All") {
      params.set("subCategoryTitleUrl", selectedSubCategory);
    }
    const queryString = params.toString();

    // Navigate to proper URL
    const newPath =
      page === 1
        ? `/work${queryString ? `?${queryString}` : ""}`
        : `/work/page/${page}${queryString ? `?${queryString}` : ""}`;

    navigate(newPath, { replace: false });
    setTimeout(() => {
      window.scrollTo({ top: isMobile ? 500 : 800, behavior: "smooth" });
    }, 500);
  };

  const getIndustry = async () => {
    try {
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/workIndustry`,
      );
      let data = response.data.data.map((item: any) => ({
        title: item.name,
        titleUrl: item.titleUrl,
      }));
      setIndustry([{ title: "All", titleUrl: "All" }, ...data]);
    } catch (error) {
      console.error("Error fetching industries:", error);
    }
  };

  const getSubcategory = async () => {
    try {
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/subCategory`,
      );
      let data = response.data.map((item: any) => ({
        title: item.title,
        titleUrl: item.titleUrl,
      }));
      setSubCategory([{ title: "All", titleUrl: "All" }, ...data]);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

  // URL and search handlers remain the same...
  const updateURL = (
    title: string,
    industry: string,
    subCategoryTitleUrl: string,
  ) => {
    const params = new URLSearchParams();

    if (title && title !== "All") {
      params.set("title", title);
    }
    if (industry && industry !== "All") {
      params.set("industry", industry);
    }
    if (subCategoryTitleUrl && subCategoryTitleUrl !== "All") {
      params.set("subCategoryTitleUrl", subCategoryTitleUrl);
    }

    const queryString = params.toString();
    const newPath = queryString ? `/work?${queryString}` : "/work";
    navigate(newPath, { replace: true, preventScrollReset: true });
  };

  const handleSearch = () => {
    updateURL(searchQuery || "All", selectedIndustry, selectedSubCategory);
    setCurrentPage(1);
    GetProjectData(1, false);
  };

  const handleIndustryChange = (value: string) => {
    setSelectedIndustry(value);
    updateURL(searchQuery, value, selectedSubCategory);
  };

  const handleSubCategoryChange = (value: string) => {
    setSelectedSubCategory(value);
    updateURL(searchQuery, selectedIndustry, value);
  };

  const handleTrendingSearch = (search: string) => {
    setSearchQuery(search);
    updateURL(search, selectedIndustry, selectedSubCategory);
  };

  // Effects
  useEffect(() => {
    getIndustry();
    getSubcategory();
  }, []);

  useEffect(() => {
    if (industry.length > 0 && subCategory.length > 0) {
      const pageFromUrl = parseInt(params.pageNumber || "1", 10);
      setCurrentPage(pageFromUrl);
      GetProjectData(pageFromUrl, false);
    }
  }, [location.pathname, location.search, industry, subCategory]);

  useEffect(() => {
    setSearchQuery(searchParams.get("title") || "");
    setSelectedIndustry(searchParams.get("industry") || "All");
    setSelectedSubCategory(searchParams.get("subCategoryTitleUrl") || "All");

    // Sync page number from URL
    const pageFromUrl = parseInt(params.pageNumber || "1", 10);
    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl);
    }
  }, [searchParams, params.pageNumber]);

  // Intersection Observer
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && hasMoreData && !isLoadingMore && !loading) {
        const nextPage = currentPage + 1;
        setCurrentPage(nextPage);
        GetProjectData(nextPage, true);
      }
    },
    [hasMoreData, isLoadingMore, loading, currentPage],
  );

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "100px",
      threshold: 0.1,
    };

    observerRef.current = new IntersectionObserver(handleObserver, option);

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      Object.values(hoverTimeouts.current).forEach((timeout) => {
        if (timeout) clearTimeout(timeout);
      });
    };
  }, []);

  const renderVideoControls = (project: Project, isHovered: boolean) => {
    const videoId = `main-${project.id}`;
    const isPlaying = playingVideos.has(videoId);
    const progress = videoProgress[videoId] || 0;

    return (
      <div className={styles.videoControls}>
        <div className={styles.playButtonContainer}>
          <svg
            className={styles.progressRing}
            width='40'
            height='40'
            viewBox='0 0 40 40'>
            <circle
              cx='20'
              cy='20'
              r='18'
              fill='none'
              stroke='rgba(0, 0, 0, 0.6)'
              strokeWidth='5'
            />
            <circle
              cx='20'
              cy='20'
              r='18'
              fill='none'
              stroke='white'
              strokeWidth='5'
              strokeLinecap='round'
              strokeDasharray={`${2 * Math.PI * 18}`}
              strokeDashoffset={`${2 * Math.PI * 18 * (1 - progress / 100)}`}
              transform='rotate(-90 20 20)'
              style={{ transition: "stroke-dashoffset 0.1s ease-out" }}
            />
          </svg>

          <button
            className={styles.controlButton}
            onClick={(e) => togglePlay(e, videoId)}
            aria-label={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className={styles.controlIcon}
                viewBox='0 0 20 20'
                fill='currentColor'>
                <path
                  fillRule='evenodd'
                  d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z'
                  clipRule='evenodd'
                />
              </svg>
            ) : (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className={styles.controlIcon}
                viewBox='0 0 20 20'
                fill='currentColor'>
                <path
                  fillRule='evenodd'
                  d='M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z'
                  clipRule='evenodd'
                />
              </svg>
            )}
          </button>
        </div>

        {isHovered && (
          <button
            className={styles.controlButton}
            onClick={(e) => toggleMute(e, videoId)}
            aria-label={globalMuted ? "Unmute" : "Mute"}>
            {globalMuted ? (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className={styles.controlIcon1}
                viewBox='0 0 20 20'
                fill='currentColor'>
                <path
                  fillRule='evenodd'
                  d='M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z'
                  clipRule='evenodd'
                />
              </svg>
            ) : (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className={styles.controlIcon1}
                viewBox='0 0 20 20'
                fill='currentColor'>
                <path
                  fillRule='evenodd'
                  d='M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z'
                  clipRule='evenodd'
                />
              </svg>
            )}
          </button>
        )}
      </div>
    );
  };

  const renderProjects = () => {
    if (loading) {
      return <CardsSkeleton />;
    }

    return (
      <div className={styles.projectsDiv}>
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => {
            const videoId = `main-${project.id}`;
            const isHovered = hoveredVideos.has(videoId);

            const isVideoFile = (url?: string | null) =>
              /\.(mp4|webm|ogg)(\?.*)?$/i.test(url || "");

            const isImageFile = (url?: string | null) =>
              /\.(jpg|jpeg|png|webp|avif)(\?.*)?$/i.test(url || "");

            // 1. Decide video source
            const videoSrc = isVideoFile(project.imgSrc)
              ? project.imgSrc
              : isVideoFile(project.videoURL)
              ? project.videoURL
              : null;

            // 2. Decide image source (ONLY valid images)
            const imageSrc: any = isImageFile(project.imgSrc)
              ? project.imgSrc
              : isImageFile(project.thumbUrl)
              ? project.thumbUrl
              : "/thumb.png";

            return (
              <Link
                to={
                  project?.caseStydyId === "Graphics"
                    ? `/graphics/${project.url}`
                    : `/work/${project.titleUrl}`
                }
                key={project.id}
                target='_blank'>
                <div
                  className={styles.project}
                  onMouseEnter={() => {
                    if (videoSrc) {
                      handleMouseEnter(videoId);
                    }
                  }}
                  onMouseLeave={() => {
                    if (videoSrc) {
                      handleMouseLeave(videoId);
                    }
                  }}>
                  <div className={styles.heightDiv}>
                    {videoSrc ? (
                      <>
                        {isHovered ? (
                          <video
                            ref={(el) => setupVideoRef(el, videoId)}
                            loop
                            playsInline
                            preload='metadata'
                            className={styles.mainVideo}
                            width='100%'
                            poster={imageSrc}>
                            <source src={videoSrc} type='video/mp4' />
                          </video>
                        ) : (
                          <BlurhashImage
                            src={imageSrc}
                            alt={project.title || "Project image"}
                            className={styles.media}
                            blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["}
                          />
                        )}

                        {renderVideoControls(project, isHovered)}
                      </>
                    ) : (
                      <BlurhashImage
                        src={imageSrc}
                        alt={project.title || "Project image"}
                        className={styles.media}
                        blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["}
                      />
                    )}
                  </div>
                  <h3>{project.title}</h3>
                  <p className={styles.des}>{project.description}</p>
                </div>
              </Link>
            );
          })
        ) : (
          <p className={styles.noData}>No projects found</p>
        )}
      </div>
    );
  };

  const trendingSearches = [
    "Landing Page",
    "E-commerce",
    "Mobile app",
    "Logo design",
    "Dashboard",
    "Icons",
  ];

  return (
    <>
      <div className={styles.workMain}>
        <div className={styles.workContainer}>
          <div className={styles.container}>
            <h1 className={styles.title}>EXPLORE OUR WORK</h1>
            <p className={styles.subtitle}>
              Dive into a curated showcase of impactful work, crafted to elevate
              Your Brand!
            </p>

            <div className={styles.searchContainer}>
              <div className={styles.searchBar}>
                <FiSearch className={styles.searchIcon} />
                <input
                  type='text'
                  placeholder='What project are you looking for?'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  className={styles.searchInput}
                />
                <IoClose
                  className={styles.searchIcon1}
                  size={20}
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedIndustry("All");
                    setSelectedSubCategory("All");
                    updateURL("", "All", "All");
                  }}
                />
              </div>
              <div
                className={styles.filterContainer1}
                onClick={() => setFilterOpen(!filterOpen)}>
                <FiFilter />
              </div>
              <button className={styles.searchButton} onClick={handleSearch}>
                Search
              </button>
            </div>

            <div className={styles.trendingSearches}>
              <p>Trending searches</p>
              {trendingSearches.map((search, index) => (
                <button
                  key={index}
                  className={styles.trendingItem}
                  onClick={() => handleTrendingSearch(search)}>
                  {search}
                </button>
              ))}
            </div>
          </div>

          {filterOpen && subCategory.length > 0 && industry.length > 0 && (
            <div className={styles.filtersContainer}>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Sub Category</label>
                <Select
                  value={selectedSubCategory}
                  onChange={handleSubCategoryChange}
                  placeholder='Select Sub Category'
                  size='large'>
                  {subCategory?.map((item: any, index: number) => (
                    <Option
                      key={index}
                      value={item.titleUrl}
                      data-lenis-prevent>
                      {item.title}
                    </Option>
                  ))}
                </Select>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Industry</label>
                <Select
                  value={selectedIndustry}
                  onChange={handleIndustryChange}
                  placeholder='Select Industry'
                  size='large'>
                  {industry?.map((item: any, index: number) => (
                    <Option
                      key={index}
                      value={item.titleUrl}
                      data-lenis-prevent>
                      {item.title}
                    </Option>
                  ))}
                </Select>
              </div>
            </div>
          )}

          <div className={styles.workSub}>
            <div className={styles.selectedCategory}></div>
            <p className={styles.latestProject}>
              Showing the latest {totalItems} projects
            </p>
            {renderProjects()}

            {/* {hasMoreData && (
              <div
                ref={loadMoreRef}
                className={styles.loadMoreTrigger}
                style={{ margin: "20px 0" }}
              ></div>
            )} */}

            {filteredProjects.length > 0 && totalPages > 1 && (
              <GooglePagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                baseUrl='/work'
                queryString={(() => {
                  const params = new URLSearchParams();
                  if (searchQuery && searchQuery !== "All") {
                    params.set("title", searchQuery);
                  }
                  if (selectedIndustry && selectedIndustry !== "All") {
                    params.set("industry", selectedIndustry);
                  }
                  if (selectedSubCategory && selectedSubCategory !== "All") {
                    params.set("subCategoryTitleUrl", selectedSubCategory);
                  }
                  return params.toString();
                })()}
              />
            )}
          </div>
        </div>
      </div>
      {filteredProjects.length > 0 && <Footer1 />}
    </>
  );
};

export default Work;
