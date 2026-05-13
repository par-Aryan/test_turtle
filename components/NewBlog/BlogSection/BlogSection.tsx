import React, { useEffect, useState, useCallback, useRef } from "react";
import styles from "./BlogSection.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";
import { Link, useParams, useNavigate } from "@remix-run/react";
import BlurhashImage from "components/BlurhashImage/BlurhashImage";

// Function to find category/subcategory by comparing titleUrl
const findByTitleUrl = (items: any[], titleUrl: string) => {
  return items.find((item) => item.titleUrl === titleUrl);
};

// Date formatting utility
const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month}, ${year}`;
  } catch (error) {
    console.error("Error formatting date:", error);
    return "N/A";
  }
};

// Define interfaces for type safety
interface SubCategory {
  _id: string;
  title: string;
  titleUrl: string;
}

interface MainCategory {
  mainCategory: string;
  titleUrl: string;
  subCategories: SubCategory[];
}

interface Blog {
  id: string;
  title: string;
  image: string;
  heading: string;
  titleUrl: string;
  description: string;
  createdAt: string;
  blogType: string;
}

interface BlogSectionProps {
  category?: string;
  subcategory?: string;
}

const BlogSection: React.FC<BlogSectionProps> = ({
  category: propCategory,
  subcategory: propSubcategory,
}) => {
  const params = useParams();
  const navigate = useNavigate();
  const [activeSubCategory, setActiveSubCategory] =
    useState<SubCategory | null>(null);
  const [mainCatData, setMainCatData] = useState<MainCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<MainCategory | null>(
    null,
  );
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [popData, setPopData] = useState<any>([]);

  // Get category and subcategory from URL params or props
  const categoryParam = propCategory || params.category;
  const subcategoryParam = propSubcategory || params.subcategory;

  // Memoized fetch functions to prevent unnecessary re-renders
  const getMainCategory = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/mainCategory/getMainCategoryWithBlog`,
      );

      const categories = response.data;
      setMainCatData(categories);

      // Find category from URL param or use first category
      let selectedCategory: MainCategory | null = null;
      let selectedSubCategory: SubCategory | null = null;

      if (categoryParam && categories.length > 0) {
        // Try to find the category from URL parameter by comparing titleUrl
        selectedCategory = findByTitleUrl(categories, categoryParam);
      }

      // If no category found from URL or no URL param, use first category
      if (!selectedCategory && categories.length > 0) {
        selectedCategory = categories[0];
      }

      if (selectedCategory) {
        setActiveCategory(selectedCategory);

        // Handle subcategory selection
        if (
          selectedCategory.subCategories &&
          selectedCategory.subCategories.length > 0
        ) {
          if (subcategoryParam) {
            // Try to find subcategory from URL parameter by comparing titleUrl
            selectedSubCategory = findByTitleUrl(
              selectedCategory.subCategories,
              subcategoryParam,
            );
          }

          // If no subcategory found from URL or no URL param, use first subcategory
          if (!selectedSubCategory) {
            selectedSubCategory = selectedCategory.subCategories[0];
          }

          setActiveSubCategory(selectedSubCategory);

          // Update URL if needed for the new path structure
          if (categoryParam || subcategoryParam) {
            const expectedCategoryTitleUrl = selectedCategory.titleUrl;
            const expectedSubcategoryTitleUrl = selectedSubCategory.titleUrl;

            if (
              categoryParam !== expectedCategoryTitleUrl ||
              subcategoryParam !== expectedSubcategoryTitleUrl
            ) {
              navigate(
                `/article/${expectedCategoryTitleUrl}/${expectedSubcategoryTitleUrl}`,
                { replace: true },
              );
            }
          }
        }
      }

      setError(null);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setError("Failed to fetch categories");
    } finally {
      setIsLoading(false);
    }
  }, [categoryParam, subcategoryParam, navigate]);

  const [blogsLoading, setBlogsLoading] = useState(false);

  const getBlogs = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      setBlogsLoading(true);
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/serviceBlog/BySubCategory?subCategory=${id}`,
      );

      // Handling the specific response structure
      let fetchedBlogs: Blog[] = [];

      if (response.data.success && Array.isArray(response.data.data)) {
        fetchedBlogs = response.data.data.map((blog: any) => ({
          id: blog._id,
          title: blog.title || "Untitled Blog",
          titleUrl: blog.titleUrl || "No Title URL",
          image: blog.bannerImage
            ? `${process.env.VITE_BASE_URL}/${blog.bannerImage}`
            : "/default-image.webp",
          heading: blog.heading || "No Heading",
          description: blog.description || "No Description",
          createdAt: blog.createdAt, // Keep original createdAt
          blogType: blog.blogType || "Unknown",
        }));
      }

      setBlogs(fetchedBlogs);
      setError(null);
      setTimeout(() => {
        setBlogsLoading(false);
      }, 500);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setError("Failed to fetch blogs");
      setBlogs([]);
      setTimeout(() => {
        setBlogsLoading(false);
      }, 500);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setBlogsLoading(false);
      }, 500);
    }
  }, []);

  const getPopularBlogs = useCallback(async () => {
    try {
      const response = await axios.get(
        `${process.env.VITE_BASE_URL}/serviceBlog/populareServiceBlog`,
        {
          method: "GET",
        },
      );
      const data = await response.data;
      setPopData(data.data);
    } catch (error) {
      console.error("Error fetching popular blogs:", error);
    }
  }, []);

  // Initial fetch of main categories
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      await getMainCategory();
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [getMainCategory]);

  // Fetch blogs when subcategory changes
  // useEffect(() => {
  //   let isMounted = true;

  //   const fetchBlogs = async () => {
  //     if (activeSubCategory?._id) {
  //       await getBlogs(activeSubCategory._id);
  //     }
  //   };

  //   fetchBlogs();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, [activeSubCategory, getBlogs]);

  const lastFetchedId = useRef<string | null>(null);

  useEffect(() => {
    if (!activeSubCategory?._id) return;

    if (lastFetchedId.current === activeSubCategory._id) return;

    lastFetchedId.current = activeSubCategory._id;

    getBlogs(activeSubCategory._id);
  }, [activeSubCategory, getBlogs]);

  // Fetch popular blogs
  useEffect(() => {
    getPopularBlogs();
  }, [getPopularBlogs]);

  // Handle category selection with URL update
  const handleCategorySelect = (category: MainCategory) => {
    setActiveCategory(category);

    // Reset subcategory to first one in the new category
    let newSubCategory: SubCategory | null = null;
    if (category.subCategories && category.subCategories.length > 0) {
      newSubCategory = category.subCategories[0];
      setActiveSubCategory(newSubCategory);
    } else {
      setActiveSubCategory(null);
    }

    // Navigate to new URL
    if (newSubCategory) {
      navigate(`/article/${category.titleUrl}/${newSubCategory.titleUrl}`);
    } else {
      // If no subcategory, navigate to blog with just category (fallback)
      navigate(`/blog?category=${category.titleUrl}`);
    }
  };

  // Handle subcategory selection with URL update
  const handleSubCategorySelect = (subCategory: SubCategory) => {
    setActiveSubCategory(subCategory);

    // Navigate to new URL
    if (activeCategory?.titleUrl) {
      navigate(`/article/${activeCategory.titleUrl}/${subCategory.titleUrl}`);
    }
  };

  console.log(blogsLoading, "uiuiuiiui");

  // Render error state
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      {blogs.length === 0 ? (
        <div className={styles.loadingDots}>
          <div className={styles.dot}></div>
          <div className={styles.dot}></div>
          <div className={styles.dot}></div>
        </div>
      ) : (
        <div className={styles.container}>
          <div className={styles.sidebar}>
            <h3 className={styles.sidebarTitle}>Blogs category</h3>

            {/* Category List */}
            <ul className={styles.categoryList}>
              {mainCatData.map((category, index) => (
                <Link
                  to={`/article/${category.titleUrl}/${
                    category.subCategories[0]?.titleUrl || ""
                  }`}
                  // className={`${styles.categoryItem} ${
                  //   activeCategory?.mainCategory === category.mainCategory
                  //     ? styles.active
                  //     : ""
                  // }`}
                  onClick={() => handleCategorySelect(category)}
                  key={index}>
                  <li
                    // key={index}
                    className={`${styles.categoryItem} ${
                      activeCategory?.mainCategory === category.mainCategory
                        ? styles.active
                        : ""
                    }`}
                    // onClick={() => handleCategorySelect(category)}
                  >
                    {category.mainCategory}
                  </li>
                </Link>
              ))}
            </ul>

            {/* Category Dropdown */}
            <div className={styles.categorySelectContainer}>
              <select
                className={styles.categorySelect}
                value={activeCategory?.mainCategory || ""}
                onChange={(e) => {
                  const selectedCategory = mainCatData.find(
                    (cat) => cat.mainCategory === e.target.value,
                  );
                  if (selectedCategory) {
                    handleCategorySelect(selectedCategory);
                  }
                }}>
                {mainCatData.map((category, index) => (
                  <option key={index} value={category.mainCategory}>
                    {category.mainCategory}
                  </option>
                ))}
              </select>
            </div>

            {/* Popular Blogs */}
            <h3 className={styles.sidebarTitle}>Popular blogs</h3>
            <ul className={styles.popularBlogsList}>
              {popData &&
                popData.length > 0 &&
                popData.slice(0, 10).map((blog: any, index: number) => (
                  <Link to={`/blog/${blog.titleUrl}`} key={index}>
                    <li className={styles.popularBlogItem}>{blog.heading}</li>
                  </Link>
                ))}
            </ul>
          </div>

          <div className={styles.mainContent}>
            <p className={styles.ttl}>
              <Link to={"/"}>Home</Link> / <Link to={"/article"}>Blog</Link> /
              <Link
                to={`/article/${activeCategory?.titleUrl}/${activeSubCategory?.titleUrl}`}>
                {activeCategory?.mainCategory}
              </Link>{" "}
              / {activeSubCategory?.title}
            </p>
            <h2 className={styles.mainTitle}>{activeCategory?.mainCategory}</h2>

            {/* Subcategory Navigation */}
            <nav className={styles.mainNavigation}>
              <ScrollContainer className={styles.scrollContainer}>
                <div className={styles.categoryList}>
                  {activeCategory?.subCategories?.map((subCategory, index) => (
                    <Link
                      to={`/article/${activeCategory?.titleUrl}/${subCategory.titleUrl}`}
                      className={`${styles.categoryItem} ${
                        activeSubCategory?.title === subCategory.title
                          ? styles.active
                          : ""
                      }`}
                      onClick={() => handleSubCategorySelect(subCategory)}
                      key={index}>
                      <span
                      // key={index}
                      // className={`${styles.categoryItem} ${
                      //   activeSubCategory?.title === subCategory.title
                      //     ? styles.active
                      //     : ""
                      // }`}
                      // onClick={() => handleSubCategorySelect(subCategory)}
                      >
                        {subCategory.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </ScrollContainer>
            </nav>

            {/* Blog Grid */}
            {blogsLoading ? (
              <>
                <div className={styles.loadingContainer}>
                  <div className={styles.content}>
                    {/* Spinner */}
                    <div className={styles.logoMainDiv}>
                      <img
                        src='/loading1.gif'
                        alt='10turtle Logo'
                        className={styles.logo}
                      />
                    </div>
                    {/* <div className={styles.spinner}></div>
        <p className={styles.text}>Loading...</p> */}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className={styles.blogGrid}>
                  {blogs.length > 0 ? (
                    blogs.map((blog) => (
                      <Link to={`/blog/${blog.titleUrl}`} key={blog.id}>
                        <div className={styles.blogCard}>
                          <div className={styles.blogImageContainer}>
                            <BlurhashImage
                              src={`${process.env.PUBLIC_IMAGE_URL}/${blog.image}`}
                              alt={blog.heading || "10turtle Blog image"}
                              className={styles.blogImage}
                              blurhash={"L88XFE~pb^IBxvxut6Rk004on4x["} // Default blurhash or from your API
                            />
                          </div>
                          <div className={styles.blogInfo}>
                            <span className={styles.blogDate}>
                              {formatDate(blog.createdAt)}
                            </span>
                            <h3 className={styles.blogTitle}>{blog.heading}</h3>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p>No blogs found for this subcategory.</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default BlogSection;
