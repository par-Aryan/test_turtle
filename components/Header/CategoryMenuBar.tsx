import { useState, useRef, useEffect } from "react";
import styles from "./CategoryMenuBar.module.scss";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from "@remix-run/react";

const CategoryMenuBar = ({ loaderData }: any) => {
  // console.log("Loader Data in CategoryMenuBar:", loaderData);
  const [data, setData] = useState<any>(loaderData || null);
  const scrollContainerRef = useRef<any>(null);
  const categoryRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoverCategory, setHoverCategory] = useState<number | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<any>({
    left: 0,
    right: "auto",
  });
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLefts, setScrollLeft] = useState<any>(0);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setShowLeftArrow(container.scrollLeft > 0);
      setShowRightArrow(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 5
      );
      updateDropdownPosition(hoverCategory); // Recalculate dropdown position on scroll
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      handleScroll(); // Initial calculation
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, [hoverCategory]);

  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    if (container) container.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    if (container) container.scrollBy({ left: 200, behavior: "smooth" });
  };

  const handleMouseDown = (e: any) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setIsDragging(true);
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
    container.style.cursor = "grabbing";
  };

  const handleTouchStart = (e: any) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
  };

  const handleMouseMove = (e: any) => {
    if (!isDragging) return;
    e.preventDefault();
    const container = scrollContainerRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    container.scrollLeft = scrollLefts - walk;
  };

  const handleTouchMove = (e: any) => {
    if (!isDragging) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    const x = e.touches[0].pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    container.scrollLeft = scrollLefts - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = "grab";
    }
  };

  const handleCategoryMouseEnter = (index: number) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setHoverCategory(index);
    updateDropdownPosition(index); // Recalculate dropdown position on hover
  };

  const handleCategoryMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setHoverCategory(null);
    }, 200);
  };

  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
  };

  const handleDropdownMouseLeave = () => {
    setHoverCategory(null);
  };

  const updateDropdownPosition = (index: number | null) => {
    if (index === null) return;

    const categoryElement = categoryRefs.current[index];
    const container = scrollContainerRef.current;

    if (categoryElement && container) {
      const categoryRect = categoryElement.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      // Get viewport width
      const viewportWidth = window.innerWidth;

      // Estimated dropdown width - larger for multi-column layout
      const estimatedDropdownWidth = 800;

      // Calculate potential left position (relative to viewport)
      const potentialLeft = categoryRect.left;

      // Check overflow conditions
      const wouldOverflowLeft = potentialLeft < 0;
      const wouldOverflowRight =
        potentialLeft + estimatedDropdownWidth > viewportWidth;

      let finalLeft, finalRight;

      if (wouldOverflowRight && !wouldOverflowLeft) {
        // Overflow on right - align dropdown to the right edge of the category
        finalLeft = "auto";
        finalRight = viewportWidth - categoryRect.right;
      } else if (wouldOverflowLeft && !wouldOverflowRight) {
        // Overflow on left - align dropdown to the left edge of the category
        finalLeft = categoryRect.left;
        finalRight = "auto";
      } else if (wouldOverflowLeft && wouldOverflowRight) {
        // Overflow on both sides - center the dropdown or align to viewport edges
        finalLeft = 10; // Small margin from viewport edge
        finalRight = "auto";
      } else {
        // No overflow - use normal positioning relative to container
        finalLeft = categoryRect.left - containerRect.left;
        finalRight = "auto";
      }

      setDropdownPosition({
        left: finalLeft,
        right: finalRight,
      });
    }
  };

  useEffect(() => {
    document.addEventListener("mouseup", stopDragging);
    document.addEventListener("mouseleave", stopDragging);
    window.addEventListener("resize", handleScroll); // Recalculate on window resize

    return () => {
      document.removeEventListener("mouseup", stopDragging);
      document.removeEventListener("mouseleave", stopDragging);
      window.removeEventListener("resize", handleScroll);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  return (
    <div className={styles.categoryMenuBarContainer}>
      {showLeftArrow && (
        <button
          className={`${styles.navArrow} ${styles.leftArrow}`}
          onClick={scrollLeft}
          aria-label="Scroll left"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      )}

      <div
        className={`${styles.categoriesScrollContainer} ${
          isDragging ? styles.dragging : ""
        }`}
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={stopDragging}
      >
        <div className={styles.categoriesWrapper}>
          {data &&
            data?.categories?.map((category: any, index: number) => (
              <Link
                to={`/service/${category.titleUrl}`}
                key={index}
                onClick={handleCategoryMouseLeave}
              >
                <button
                  ref={(el) => (categoryRefs.current[index] = el)}
                  className={`${styles.categoryItem} ${
                    activeCategory === index ? styles.active : ""
                  }`}
                  onClick={() => setActiveCategory(index)}
                  onMouseEnter={() => handleCategoryMouseEnter(index)}
                  onMouseLeave={handleCategoryMouseLeave}
                >
                  {category.mainCategory}
                  {/* <FaAngleDown color="#757575" /> */}
                </button>
              </Link>
            ))}
        </div>
      </div>

      {showRightArrow && (
        <button
          className={`${styles.navArrow} ${styles.rightArrow}`}
          onClick={scrollRight}
          aria-label="Scroll right"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      )}

      {hoverCategory !== null &&
        data &&
        data?.categories[hoverCategory]?.subCategories?.length > 0 &&
        (() => {
          const subCategoryCount =
            data?.categories[hoverCategory]?.subCategories?.length || 0;
          const dropdownSizeClass =
            subCategoryCount === 1
              ? "small"
              : subCategoryCount === 2 || subCategoryCount === 3
              ? "medium"
              : "large";
          const gridColsClass =
            subCategoryCount === 1
              ? "cols-1"
              : subCategoryCount === 2 || subCategoryCount === 3
              ? "cols-2"
              : "cols-3";

          // console.log(
          //   "Dropdown Position:",
          //   dropdownSizeClass,
          //   gridColsClass,
          //   dropdownPosition
          // );

          return (
            <div
              ref={dropdownRef}
              className={`${styles.dropdownContainer} ${styles[dropdownSizeClass]}`}
              style={{
                left:
                  dropdownPosition.left === "auto"
                    ? "auto"
                    : typeof dropdownPosition.left === "number"
                    ? `${dropdownPosition.left}px`
                    : dropdownPosition.left,
                right:
                  dropdownPosition.right === "auto"
                    ? "auto"
                    : typeof dropdownPosition.right === "number"
                    ? `${dropdownPosition.right}px`
                    : dropdownPosition.right,
              }}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <div className={styles.dropdownContent}>
                <div
                  className={`${styles.dropdownGrid} ${styles[gridColsClass]}`}
                >
                  {data?.categories[hoverCategory]?.subCategories?.map(
                    (subCategory: any, j: number) => (
                      <div key={j} className={styles.subcategorySection}>
                        <Link
                          to={`/service/${data?.categories[hoverCategory]?.titleUrl}/${subCategory.titleUrl}`}
                          className={styles.subcategoryTitle}
                          onClick={handleCategoryMouseLeave}
                        >
                          {subCategory.title}
                        </Link>
                        {subCategory.serviceList &&
                          subCategory.serviceList.length > 0 && (
                            <ul className={styles.serviceList}>
                              {subCategory.serviceList.map(
                                (service: any, k: number) => (
                                  <li key={k}>
                                    <Link
                                      to={`/service/${data?.categories[hoverCategory]?.titleUrl}/${subCategory.titleUrl}/${service.titleUrl}`}
                                      className={styles.serviceLink}
                                      onClick={handleCategoryMouseLeave}
                                    >
                                      {service.title}
                                    </Link>
                                  </li>
                                )
                              )}
                            </ul>
                          )}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
};

export default CategoryMenuBar;
