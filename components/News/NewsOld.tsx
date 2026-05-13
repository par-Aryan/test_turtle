import React, { useEffect, useState } from "react";
import styles from "./NewsOld.module.scss";
import Link from "next/link";
import ScrollContainer from "react-indiana-drag-scroll";
import axios from "axios";

const NewsOld = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [newsData, setNewsData] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [workData, setWorkData] = useState<any[]>([]);
  const latestProjects = workData.slice(0, 3);
  const getCategories = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/news/names`
      );

      setCategories(["All", ...response.data]);
      console.log("Categories:", response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const getNewsByCategory = async (category: string) => {
    try {
      const url = `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/news/${category}`;
      const response = await axios.get(url);
      setNewsData(response.data);
      console.log("News data:", response.data);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };
  const GetProjectData = async () => {
    // let id = selectedCategory === "All Projects" ? "All" : selectedCategory;
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/category/All`
      );

      let temp = response.data.map((val: any) => {
        return {
          id: val._id,
          imgSrc: `${process.env.PUBLIC_IMAGE_URL}/${val.imageURL}`,
          title: val.title,
          alt: val.title,
          category: val.type,
          caseStydyId: val.caseStydyId,
          videoURL: `${process.env.PUBLIC_IMAGE_URL}/${val.videoURL}`,
        };
      });
      setWorkData(temp);

      console.log("dataaa", response.data);
    } catch (error) {
      console.error("Error fetching AboutUs:", error);
    }
  };

  useEffect(() => {
    GetProjectData();
  }, [selectedCategory]);
  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    const categoryToFetch =
      selectedCategory === "All" ? "All" : selectedCategory;
    getNewsByCategory(categoryToFetch);
  }, [selectedCategory]);

  return (
    <div className={styles.workMain}>
      <div className={styles.newsBanner}>
        <video
          src="/newsvideo.mp4"
          autoPlay
          loop
          muted
          playsInline
          className={styles.bannerVideo}
        />
      </div>
      <div className={styles.workContainer}>
        <div className={styles.workSub}>
          <div className={styles.workHeader}>
            <div className={styles.workHeading}>
              <h3>News</h3>
            </div>

            <div className={styles.workCategory}>
              <ScrollContainer className={styles.scrollContainer}>
                <ul className={styles.workingCategory}>
                  {categories.map((category) => (
                    <li
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`${styles.categoryItem} ${
                        selectedCategory === category ? styles.selectedItem : ""
                      }`}
                    >
                      {category}
                    </li>
                  ))}
                </ul>
              </ScrollContainer>
            </div>
          </div>

          <div className={styles.projectsDiv}>
            {newsData.map((news) => (
              <Link
                href={`/news/${news.hero.title.split(" ").join("-")}?id=${
                  news._id
                }`}
                key={news._id}
              >
                <div className={styles.project}>
                  <img
                    src={
                      news.hero.image.url
                        ? `${process.env.PUBLIC_IMAGE_URL}/${news.hero.image.url}`
                        : ""
                    }
                    alt={news.hero.image.alt}
                  />
                  <p>{news.hero.title}</p>
                  {/* <p>{news.hero.introText}</p> */}
                  <span>{news.date}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className={styles.latestWorkDiv}>
            <h2>Latest Work</h2>

            <div className={styles.latestProjectsDiv}>
              {latestProjects.map((latestProject) => (
                <Link
                  href={`/work/${latestProject.title.split(" ").join("-")}?id=${
                    latestProject.caseStydyId
                  }`}
                  key={latestProject._id}
                  target="_blank"
                >
                  <div key={latestProject._id} className={styles.latestProject}>
                    <img src={latestProject.imgSrc} alt={"10turtle"} />
                    <h3>{latestProject.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className={styles.exploreProjectsDiv}>
              <Link href="/work">
                <button className={styles.exploreBtn}>
                  Explore all projects
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsOld;
