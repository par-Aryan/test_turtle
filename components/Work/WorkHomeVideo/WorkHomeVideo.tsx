import React, { useEffect, useRef, useState } from "react";
import styles from "./WorkHomeVideo.module.scss";
import { InView } from "react-intersection-observer";
import { Link, useNavigate, useSearchParams } from "@remix-run/react";
import axios from "axios";
import { Select } from "antd";
import { IoClose } from "react-icons/io5";
import LiquidGlass from "components/LiquidGlass/LiquidGlass";

const { Option } = Select;

const WorkHomeVideo = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("title") || "",
  );
  const [isMuted, setIsMuted] = useState(true);
  const videoRef1 = useRef<any>(null);

  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(
    searchParams.get("subCategoryTitleUrl") || "All",
  );
  const [selectedIndustry, setSelectedIndustry] = useState(
    searchParams.get("industry") || "All",
  );
  const [industry, setIndustry] = useState<any>([]);
  const [subCategory, setSubCategory] = useState<any>([]);

  const placeholders = [
    "Graphics Design",
    "AI Services",
    "Canva",
    "Mobile App",
    "Digital Marketing",
    "Web Development",
    "Video Editing",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
        setIsAnimating(false);
      }, 200);
    }, 2000); // Changes every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Load industry and subcategory data on mount
  useEffect(() => {
    getIndustry();
    getSubcategory();
  }, []);

  // Update state when URL params change
  useEffect(() => {
    setSearchQuery(searchParams.get("title") || "");
    setSelectedIndustry(searchParams.get("industry") || "All");
    setSelectedSubCategory(searchParams.get("subCategoryTitleUrl") || "All");
  }, [searchParams]);

  // API functions
  const getIndustry = async () => {
    try {
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/workIndustry`,
      );
      let data = response.data.data.map((item: any) => ({
        title: item.name,
        titleUrl: item.titleUrl,
      }));
      setIndustry([{ title: "Select Industry", titleUrl: "All" }, ...data]);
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
      setSubCategory([{ title: "Select Category", titleUrl: "All" }, ...data]);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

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
    navigate(newPath, { replace: false });
  };

  const scrollToWorkSection = () => {
    const isMobile = window.innerWidth <= 768;

    setTimeout(() => {
      window.scrollTo({ top: isMobile ? 500 : 800, behavior: "smooth" });
    }, 500);
  };

  const handleSearch = (e: any) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    updateURL(trimmedQuery || "All", selectedIndustry, selectedSubCategory);
    scrollToWorkSection();
  };

  const handleIndustryChange = (value: string) => {
    setSelectedIndustry(value);
    updateURL(searchQuery, value, selectedSubCategory);
    scrollToWorkSection();
  };

  const handleSubCategoryChange = (value: string) => {
    setSelectedSubCategory(value);
    updateURL(searchQuery, selectedIndustry, value);
    scrollToWorkSection();
  };

  const handleTrendingSearch = (searchTerm: string) => {
    setSearchQuery(searchTerm);
    updateURL(searchTerm, selectedIndustry, selectedSubCategory);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedIndustry("All");
    setSelectedSubCategory("All");
    updateURL("", "All", "All");
  };

  const toggleMute = () => {
    if (videoRef1.current) {
      const newMutedState = !isMuted;
      videoRef1.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
    <>
      {/* <h1 style={{ display: "none" }}>10turtle Work</h1> */}
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h1 className={styles.headline}>
              DISCOVER THE <br />
              WORLD'S TOP <span>DESIGNS</span>
            </h1>
            <p className={styles.subheadline}>
              Explore work from the most talented and accomplished designers
              ready to take on your next project.
            </p>

            {/* Filter Section */}
            {subCategory.length > 0 && industry.length > 0 && (
              <div className={styles.filterSection}>
                <div className={styles.filterDropdowns}>
                  <LiquidGlass borderRadius={8}>
                    <Select
                      value={selectedSubCategory}
                      onChange={handleSubCategoryChange}
                      placeholder="Select Subcategory"
                      size="large"
                      className={styles.filterSelect}
                    >
                      {subCategory?.map((item: any, index: number) => (
                        <Option
                          key={index}
                          value={item.titleUrl}
                          data-lenis-prevent
                        >
                          {item.title}
                        </Option>
                      ))}
                    </Select>
                  </LiquidGlass>
                  <LiquidGlass borderRadius={8}>
                    <Select
                      value={selectedIndustry}
                      onChange={handleIndustryChange}
                      placeholder="Select Industry"
                      size="large"
                      className={styles.filterSelect}
                    >
                      {industry?.map((item: any, index: number) => (
                        <Option
                          key={index}
                          value={item.titleUrl}
                          data-lenis-prevent
                        >
                          {item.title}
                        </Option>
                      ))}
                    </Select>
                  </LiquidGlass>
                </div>
              </div>
            )}

            {/* Search Section */}
            <LiquidGlass borderRadius={10} className={styles.searchContainer}>
              <form onSubmit={handleSearch} className={styles.searchForm}>
                <div className={styles.searchInputWrapper}>
                  <svg
                    className={styles.searchIcon}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="What project are you looking for?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {(searchQuery ||
                    selectedIndustry !== "All" ||
                    selectedSubCategory !== "All") && (
                    <IoClose
                      size={20}
                      color="#fff"
                      onClick={handleClearFilters}
                      style={{ cursor: "pointer" }}
                    />
                  )}
                </div>
                <button type="submit" className={styles.searchButton}>
                  Search
                </button>
              </form>
            </LiquidGlass>

            {/* Trending Searches */}
            <div className={styles.serviceLinks}>
              <span className={styles.workLink}>Trending searches</span>
              <button
                className={styles.serviceLink}
                onClick={() => handleTrendingSearch("Landing Page")}
              >
                Landing Page
              </button>
              <button
                className={styles.serviceLink}
                onClick={() => handleTrendingSearch("E-commerce")}
              >
                E-commerce
              </button>
              <button
                className={styles.serviceLink}
                onClick={() => handleTrendingSearch("Mobile app")}
              >
                Mobile app
              </button>
              <button
                className={styles.serviceLink}
                onClick={() => handleTrendingSearch("Logo design")}
              >
                Logo design
              </button>
              <button
                className={styles.serviceLink}
                onClick={() => handleTrendingSearch("Dashboard")}
              >
                Dashboard
              </button>
              <button
                className={styles.serviceLink}
                onClick={() => handleTrendingSearch("Icons")}
              >
                Icons
              </button>
            </div>
          </div>
          <div className={styles.videoSection}>
            <video
              ref={videoRef1}
              className={styles.video}
              onClick={toggleMute}
              autoPlay
              muted
              // muted={isMuted}
              playsInline
              loop
              poster="/thumboverlay.png"
              preload="auto"
              controlsList="nodownload"
            >
              {/* <source src="/homevideo2.mp4" type="video/mp4" /> */}
              <source src="/workvideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className={styles.videoOverlay}></div>
            <video
              ref={videoRef1}
              className={styles.video1}
              autoPlay
              muted
              // muted={isMuted}
              playsInline
              loop
              poster="/thumb.png"
              preload="auto"
              controlsList="nodownload"
              onClick={() => {
                if (videoRef1.current.paused) {
                  videoRef1.current.play(); // Play the video
                } else {
                  videoRef1.current.pause(); // Pause the video
                }
              }}
            >
              <source src="/workvideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </>
  );
};

export default WorkHomeVideo;
