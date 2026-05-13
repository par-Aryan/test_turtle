import React, { useEffect, useState } from "react";
import styles from "./GooglePagination.module.scss"; // Adjust path as needed
import { Link } from "@remix-run/react";

interface GooglePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  baseUrl?: string; // Optional base URL for generating links
  queryString?: string; // Optional query string to append
}

const GooglePagination: React.FC<GooglePaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  baseUrl = "/work",
  queryString = "",
}) => {
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = isMobile ? 5 : 10;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages with current page in middle when possible
      const halfVisible = Math.floor(maxVisiblePages / 2);
      let startPage = Math.max(1, currentPage - halfVisible);
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      // Adjust start if we're near the end
      if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const pages = getPageNumbers();
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  // Generate URL for a given page number
  const getPageUrl = (page: number) => {
    if (page === 1) {
      return `${baseUrl}${queryString ? `?${queryString}` : ""}`;
    }
    return `${baseUrl}/page/${page}${queryString ? `?${queryString}` : ""}`;
  };

  const renderGoogleLogo = () => {
    const logoText =
      "1" + "0".repeat(Math.min(pages.length, isMobile ? 5 : 10)) + "turtle";

    return (
      <>
        <div className={styles.googleLogo}>
          {hasPrevious && (
            <>
              <Link
                to={getPageUrl(currentPage - 1)}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(currentPage - 1);
                }}
                className={styles.navButton1}
                style={{ marginRight: "10px", textDecoration: "none" }}
              >
                {"<"}
              </Link>
            </>
          )}
          {logoText.split("").map((char, index) => {
            let isActive = false;
            let pageIndex = -1;

            if (char === "0") {
              pageIndex =
                logoText
                  .slice(0, index + 1)
                  .split("")
                  .filter((c) => c === "0").length - 1;
              isActive = pages[pageIndex] === currentPage;
            }

            return (
              <>
                {char === "0" ? (
                  <Link
                    key={char + index}
                    to={getPageUrl(pageIndex + 1)}
                    className={`${styles.logoChar} ${
                      isActive ? styles.active : ""
                    }`}
                    style={{
                      color: isActive ? "#EF6122" : "#000",
                      cursor: "pointer",
                      textDecoration: "none",
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      onPageChange(pageIndex + 1);
                    }}
                  >
                    {char}
                  </Link>
                ) : (
                  <span
                    key={char + index}
                    className={`${styles.logoChar} ${
                      isActive ? styles.active : ""
                    }`}
                    style={{
                      color:
                        char === "G" ? "#000" : isActive ? "#EF6122" : "#000",
                      cursor: "default",
                    }}
                  >
                    {char}
                  </span>
                )}
              </>
            );
          })}
          {hasNext && (
            <>
              <Link
                to={getPageUrl(currentPage + 1)}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(currentPage + 1);
                }}
                className={styles.navButton1}
                style={{ marginLeft: "10px", textDecoration: "none" }}
              >
                {">"}
              </Link>
            </>
          )}
        </div>
      </>
    );
  };

  return (
    <div className={styles.paginationContainer}>
      {renderGoogleLogo()}

      <div className={styles.paginationControls}>
        {hasPrevious && (
          <>
            <Link
              to={getPageUrl(currentPage - 1)}
              onClick={(e) => {
                e.preventDefault();
                onPageChange(currentPage - 1);
              }}
              className={styles.navButton}
              style={{ textDecoration: "none" }}
            >
              {isMobile ? "<" : "< Previous"}
            </Link>
            {/* <span className={styles.separator}>|</span> */}
          </>
        )}

        {pages.map((page) => (
          <Link
            key={page}
            to={getPageUrl(page)}
            onClick={(e) => {
              e.preventDefault();
              onPageChange(page);
            }}
            className={`${styles.pageButton} ${
              page === currentPage ? styles.activePage : ""
            }`}
            style={{ textDecoration: "none" }}
          >
            {page}
          </Link>
        ))}

        {hasNext && (
          <>
            {/* <span className={styles.separator}>|</span> */}
            <Link
              to={getPageUrl(currentPage + 1)}
              onClick={(e) => {
                e.preventDefault();
                onPageChange(currentPage + 1);
              }}
              className={styles.navButton}
              style={{ textDecoration: "none" }}
            >
              {isMobile ? ">" : "Next >"}
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default GooglePagination;
