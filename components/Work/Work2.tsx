import React, { useEffect, useRef, useState } from "react";
import styles from "./Work.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";
import CardsSkeleton from "./cardSkeleton/cardSkeleton";
import { Link, useLocation } from "@remix-run/react";

// Define a more strict type for projects
interface Project {
  id: string;
  imgSrc: string;
  title: string;
  titleUrl: string; // Use titleUrl for URL-friendly titles
  description: string;
  alt: string;
  category: string;
  subCategory: string;
  caseStydyId: string;
  videoURL: string | null;
  url?: string;
}

const Work2 = () => {
  const location = useLocation();
  const [categories, setCategories] = useState<string[]>(["All Projects"]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectFilter, setSelectedFilter] = useState("All Projects");
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [allProjectsData, setAllProjectsData] = useState<Project[]>([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [subCat, setSubCat] = useState<string[]>(["All Projects"]);
  const [hoveredImages, setHoveredImages] = useState<{
    [key: string]: boolean;
  }>({});
  const [playingVideos, setPlayingVideos] = useState<{
    [key: string]: boolean;
  }>({});
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement }>({});

  // Determine initial selected category based on URL
  const getInitialCategory = (availableCategories: string[]) => {
    const pathCategory = location.pathname.split("/").pop();
    if (!pathCategory) return "All Projects";

    const matchedCategory = availableCategories.find(
      (category) =>
        category.replace(/\s+/g, "").toLowerCase() ===
        pathCategory.toLowerCase()
    );

    return matchedCategory || "All Projects";
  };

  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Projects");

  // Fetch categories
  const GetData = async () => {
    setLoading(true);
    try {
      const categoriesResponse = await axios.get(
        `${process.env.VITE_BASE_URL}/category/names`
      );

      const fetchedCategories = ["All Projects", ...categoriesResponse.data];
      setCategories(fetchedCategories);

      // Update selected category after fetching categories
      const initialCategory = getInitialCategory(fetchedCategories);
      setSelectedCategory(initialCategory);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Fetch subcategories based on selected category
  const GetSubcategories = async (categoryType: string) => {
    try {
      const response = await axios.get(
        `${
          process.env.VITE_BASE_URL
        }/category/subcategory/names?type=${encodeURIComponent(
          categoryType === "All Projects" ? "All" : categoryType
        )}`
      );

      const fetchedSubcategories = ["All Projects", ...response.data];
      setSubCat(fetchedSubcategories);
      setSelectedFilter("All Projects");
    } catch (error) {
      console.error("Error fetching subcategories:", error);
      setSubCat(["All Projects"]);
    }
  };

  // Fetch project data based on selected category
  const GetProjectData = async (category: string) => {
    setLoading(true);
    try {
      // Normalize category for API call
      const apiCategory = category === "All Projects" ? "All" : category;

      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/category/${encodeURIComponent(
          apiCategory
        )}`
      );

      // Transform project data
      const transformedProjects: Project[] = response.data.map((val: any) => ({
        id: val._id,
        imgSrc: `${process.env.PUBLIC_IMAGE_URL}/${val.imageURL}`,
        title: val.title,
        description: val.description,
        alt: val.title,
        category: val.type,
        subCategory: val.subCategory,
        caseStydyId: val.caseStydyId,
        videoURL: val.videoURL
          ? `${process.env.PUBLIC_IMAGE_URL}/${val.videoURL}`
          : null,
      }));

      // Set projects and all project data
      const slicedProjects = transformedProjects.slice(0, visibleCount);
      setProjects(slicedProjects);
      setAllProjectsData(transformedProjects);
      setFilteredProjects(slicedProjects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setProjects([]);
      setAllProjectsData([]);
      setFilteredProjects([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    GetData();
  }, []);

  // Fetch projects and subcategories when category changes
  useEffect(() => {
    if (selectedCategory === "All Projects") {
      return;
    }
    if (selectedCategory) {
      setVisibleCount(12);
      GetSubcategories(selectedCategory);
      GetProjectData(selectedCategory);
      const pathCategory = location.pathname.split("/").pop();
      console.log("Selected Category:", selectedCategory);
      console.log("Selected pathCategory:", pathCategory);
    }
  }, [selectedCategory]);

  // Handle view more functionality
  const handleViewMore = () => {
    const nextCount = visibleCount + 12;
    setVisibleCount(nextCount);
    const newProjects = allProjectsData.slice(0, nextCount);
    setProjects(newProjects);
    setFilteredProjects(newProjects);
  };

  // Filter projects by subcategory
  const filterDataByCategory = (filter: string) => {
    setLoading(true);
    setSelectedFilter(filter);

    // If 'All Projects' is selected, show all projects
    if (filter === "All Projects") {
      const initialProjects = allProjectsData.slice(0, visibleCount);
      setFilteredProjects(initialProjects);
    } else {
      // Filter projects by subcategory
      const filteredResults = allProjectsData.filter((item) => {
        const subcategoryField = item?.subCategory || "";
        return subcategoryField.toLowerCase() === filter.toLowerCase();
      });

      const slicedResults = filteredResults.slice(0, visibleCount);
      setFilteredProjects(slicedResults);
    }

    setTimeout(() => setLoading(false), 500);
  };

  // Hover effect handlers with auto-play
  const handleMouseEnter = (id: string) => {
    setHoveredImages((prev) => ({ ...prev, [id]: true }));

    // Auto-play on hover if video exists
    const videoElement = videoRefs.current[id];
    if (videoElement) {
      videoElement
        .play()
        .then(() => {
          // Only set playing to true if play was successful
          setPlayingVideos((prev) => ({ ...prev, [id]: true }));
        })
        .catch((err) => {
          console.log("Auto-play prevented:", err);
          // Ensure playing state reflects actual video state
          setPlayingVideos((prev) => ({ ...prev, [id]: false }));
        });
    }
  };

  const handleMouseLeave = (id: string) => {
    setHoveredImages((prev) => ({ ...prev, [id]: false }));

    // Pause video on mouse leave
    const videoElement = videoRefs.current[id];
    if (videoElement) {
      videoElement.pause();
    }

    // Reset playing state on mouse leave
    setPlayingVideos((prev) => ({ ...prev, [id]: false }));
  };

  // Play/Pause video functionality
  const togglePlay = (e: React.MouseEvent, videoId: string) => {
    e.preventDefault();
    e.stopPropagation();

    const videoElement = videoRefs.current[videoId];

    if (videoElement) {
      if (playingVideos[videoId]) {
        videoElement.pause();
        // State will be updated by the pause event listener
      } else {
        videoElement.play().catch((err) => {
          console.log("Play error:", err);
          // Ensure state reflects actual video state
          setPlayingVideos((prev) => ({ ...prev, [videoId]: false }));
        });
        // State will be updated by the play event listener if successful
      }
    }
  };

  // Set up video references and handle video events
  const setupVideoRef = (element: HTMLVideoElement | null, id: string) => {
    if (element) {
      videoRefs.current[id] = element;

      // Handle ended event
      element.addEventListener("ended", () => {
        setPlayingVideos((prev) => ({ ...prev, [id]: false }));
      });

      // Add play event listener to sync state
      element.addEventListener("play", () => {
        setPlayingVideos((prev) => ({ ...prev, [id]: true }));
      });

      // Add pause event listener to sync state
      element.addEventListener("pause", () => {
        setPlayingVideos((prev) => ({ ...prev, [id]: false }));
      });

      // Set initial muted state
      // element.muted = isMuted;
    }
  };

  // Render project cards
  const renderProjects = () => {
    if (loading) {
      return <CardsSkeleton />;
    }

    return (
      <div className={styles.projectsDiv}>
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <Link
              to={
                project?.caseStydyId === "Graphics"
                  ? `/graphics/${project.url}`
                  : `/work/${project.titleUrl}`
              }
              key={project.id}
              target="_blank"
            >
              <div
                className={styles.project}
                onMouseEnter={() => {
                  if (project.videoURL) {
                    handleMouseEnter(`main-${project.id}`);
                  }
                }}
                onMouseLeave={() => {
                  if (project.videoURL) {
                    handleMouseLeave(`main-${project.id}`);
                  }
                }}
              >
                <div className={styles.heightDiv}>
                  {project.videoURL ? (
                    <>
                      {hoveredImages[`main-${project.id}`] ? (
                        <video
                          ref={(el) => setupVideoRef(el, `main-${project.id}`)}
                          muted
                          loop
                          className={styles.mainVideo}
                          width="100%"
                          style={{
                            backgroundImage: `url(${project.imgSrc})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        >
                          <source src={project.videoURL} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <img src={project.imgSrc} alt={project.title} />
                      )}

                      {hoveredImages[`main-${project.id}`] ? (
                        <div className={styles.videoControls}>
                          <button
                            className={styles.controlButton}
                            onClick={(e) => togglePlay(e, `main-${project.id}`)}
                            aria-label={
                              playingVideos[`main-${project.id}`]
                                ? "Pause"
                                : "Play"
                            }
                          >
                            {playingVideos[`main-${project.id}`] ? (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={styles.controlIcon}
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            ) : (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={styles.controlIcon}
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className={styles.videoControls}>
                          <button
                            className={styles.controlButton}
                            onClick={(e) => togglePlay(e, `main-${project.id}`)}
                            aria-label={
                              playingVideos[`main-${project.id}`]
                                ? "Pause"
                                : "Play"
                            }
                          >
                            {playingVideos[`main-${project.id}`] ? (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={styles.controlIcon}
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            ) : (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={styles.controlIcon}
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <img src={project.imgSrc} alt={project.title} />
                  )}
                </div>
                <h3>{project.title}</h3>
                <p className={styles.des}>{project.description}</p>
              </div>
            </Link>
          ))
        ) : (
          <p className={styles.noData}>No projects found</p>
        )}
      </div>
    );
  };

  return (
    <div className={styles.workMain}>
      <div className={styles.workContainer}>
        <div className={styles.workSub}>
          <div className={styles.workHeader}>
            <div className={styles.workHeading}>
              <h1>Works</h1>
            </div>

            <div className={styles.workCategory}>
              <ScrollContainer className={styles.scrollContainer}>
                <ul className={styles.workingCategory}>
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to={
                        category === "All Projects"
                          ? "/work"
                          : `/work/category/${category
                              .replace(/\s+/g, "")
                              .toLowerCase()}`
                      }
                      preventScrollReset={true}
                    >
                      <li
                        onClick={() => setSelectedCategory(category)}
                        className={`${styles.categoryItem} ${
                          selectedCategory === category
                            ? styles.selectedItem
                            : ""
                        }`}
                      >
                        {category}
                      </li>
                    </Link>
                  ))}
                </ul>
              </ScrollContainer>
            </div>
          </div>

          {selectedCategory === "All Projects" ? (
            <div className={styles.filterContainer}>
              <div className={styles.filterContent}>
                {subCat.map((filter, i) => (
                  <div
                    key={i}
                    className={
                      selectFilter === filter
                        ? styles.activeFilterItem
                        : styles.filterItem
                    }
                    onClick={() => filterDataByCategory(filter)}
                  >
                    <h5>{filter}</h5>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className={styles.filterContainer}>
              <div className={styles.filterContent}>
                {subCat.map((filter, i) => (
                  <div
                    key={i}
                    className={
                      selectFilter === filter
                        ? styles.activeFilterItem
                        : styles.filterItem
                    }
                    onClick={() => filterDataByCategory(filter)}
                  >
                    <h5>{filter}</h5>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.selectedCategory}>
            <h3>{selectedCategory}</h3>
          </div>
          <p className={styles.latestProject}>
            Showing the latest {filteredProjects?.length} projects
          </p>
          {renderProjects()}

          {allProjectsData.length > filteredProjects.length &&
            filteredProjects.length >= 12 && (
              <div className={styles.exploreProjectsDiv}>
                <button onClick={handleViewMore} className={styles.exploreBtn}>
                  View More
                </button>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Work2;
