import React, { useEffect, useState } from "react";
import styles from "./News.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";
import moment from "moment";
import ReactPaginate from "react-paginate";
import { Link } from "@remix-run/react";

const News = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [newsData, setNewsData] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  const getCategories = async () => {
    try {
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/ai-news/category`
      );
      setCategories(["All", ...response.data.categories]);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const getBlog = async (category: any, page: number = 1) => {
    try {
      setLoading(true);
      const res = await axios({
        method: "get",
        url: `${process.env.VITE_BASE_URL}/ai-news/blog`,
        params: {
          page: page,
          filter: category === "All" ? "All" : category,
          limit: 12,
        },
      });

      setNewsData(res.data.news);
      setTotalPages(Math.ceil(res.data.count / 10)); // Fixed total pages calculation
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories on component mount
  useEffect(() => {
    getCategories();
  }, []);

  // Fetch blog data when category or page changes
  useEffect(() => {
    const categoryToFetch =
      selectedCategory === "All" ? "All" : selectedCategory;
    getBlog(categoryToFetch, pageNumber);
  }, [selectedCategory, pageNumber]); // Added pageNumber dependency

  const handlePageClick = (event: any) => {
    setPageNumber(event.selected + 1);
    window.scrollTo(0, 0);
  };

  // Handle category change - reset to page 1
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setPageNumber(1); // Reset to first page when category changes
  };

  return (
    <div className={styles.workMain}>
      <div className={styles.workContainer}>
        <div className={styles.workSub}>
          <div className={styles.workHeader}>
            <div className={styles.workHeading}>
              <h3>News</h3>
            </div>

            <div className={styles.workCategory}>
              <ScrollContainer
                className={styles.scrollContainer}
                horizontal={true}
                vertical={false}
                hideScrollbars={true}
                activationDistance={10}
              >
                <div className={styles.workingCategory}>
                  {categories.map((category: any, index) => (
                    <p
                      key={index + 999}
                      onClick={() => handleCategoryChange(category)}
                      className={`${styles.categoryItem} ${
                        selectedCategory === category ? styles.selectedItem : ""
                      }`}
                    >
                      {category}
                    </p>
                  ))}
                </div>
              </ScrollContainer>
            </div>
          </div>

          {loading ? (
            <div className={styles.projectsDiv}>
              {[...Array(6)].map((_, index) => (
                <div key={index} className={styles.shimmerCard}>
                  <div className={styles.shimmerImage}></div>
                  <div className={styles.shimmerTitle}></div>
                  <div className={styles.shimmerDate}></div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.projectsDiv}>
              {newsData.map((news) => (
                <Link
                  to={`/news/${news.titleUrl}`}
                  key={news._id}
                  target="_blank"
                >
                  <div className={styles.project}>
                    <img
                      src={news?.imageUrl ? `${news?.imageUrl}` : ""}
                      alt={`${news?.imageCaption}`}
                    />
                    <p>
                      {news.title
                        ? `${news.title}`.slice(0, 55) +
                          (`${news.title}`.length > 55 ? "..." : "")
                        : null}
                    </p>
                    <span>{news?.relativeTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div>
            {totalPages > 1 && (
              <nav className={styles.nav}>
                <ReactPaginate
                  breakLabel="..."
                  nextLabel="Next"
                  onPageChange={handlePageClick}
                  pageRangeDisplayed={1}
                  pageCount={totalPages}
                  previousLabel="Pre"
                  containerClassName={"pagination"}
                  previousLinkClassName={"pagination__link"}
                  nextLinkClassName={"pagination__link"}
                  nextClassName={newsData.length < 10 ? "pagination__next" : ""}
                  disabledClassName={"pagination__link--disabled"}
                  activeClassName={"pagination__link--active"}
                  forcePage={pageNumber - 1} // Add this to sync current page
                />
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
