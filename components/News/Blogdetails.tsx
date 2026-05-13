import React, { useState, useEffect } from "react";
import styles from "./BlogDetails.module.scss";
import moment from "moment";
import axios from "axios";
import style from "./News.module.scss";
import { Link } from "@remix-run/react";

const Blogdetails = ({ blogData }: any) => {
  console.log("Received blogData in component:", blogData);
  // const [newsData, setNewsData] = useState<any[]>([]);

  if (!blogData || Object.keys(blogData).length === 0) {
    return <p>Loading...</p>; // Handle empty or loading state
  }

  // const getBlog = async (category: any) => {
  //   try {
  //     const res = await axios({
  //       method: "get",
  //       url: `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL_BLOG}/blog/get`,
  //     });
  //     // console.log("blog data: ", res.data.blog)
  //     setNewsData(res.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   getBlog("All");
  // }, []);

  return (
    <>
      <div className={styles.blogMainDiv}>
        <div className={styles.blogContainer}>
          <div className={styles.contentSubDiv}>
            <h1 className={styles.contentSubDivh1} id="blogdh1">
              {blogData?.title}
            </h1>

            {/* <div className={styles.detailsImageDiv}>
              <img
                src={
                  blogData?.imageUrl
                    ? `${blogData?.imageUrl}`
                    : "/blogdummy.webp"
                }
                alt={blogData?.title}
                loading="lazy"
              />
            </div> */}

            <p className={styles.contentSubDivp} id="blogp">
              {blogData?.description ? blogData?.description : "none"}
            </p>

            <div
              className={styles.editorCons}
              id="editCon"
              dangerouslySetInnerHTML={{ __html: blogData?.html }}
            />
          </div>

          {/* <div className={styles.relatedBlogDiv}>
            <h2 className={styles.relatedBlogTitle}>Related Blog</h2>
            <div className={style.projectsDiv}>
              {blogData.recentBlog.length === 0 && <p>No Related Blog</p>}
              {blogData.recentBlog?.slice(0, 3).map((news: any) => (
                <Link to={`/news/${news.url}?id=${news._id}`} key={news._id}>
                  <div className={style.project}>
                    <img
                      src={
                        news.image.imageURL
                          ? `${process.env.PUBLIC_IMAGE_URL}/${news.image.imageURL}`
                          : ""
                      }
                      alt={`${news.title}`}
                    />
                    <p>
                      {" "}
                      {news.title
                        ? `${news.title}`.slice(0, 55) +
                          (`${news.title}`.length > 55 ? "..." : "")
                        : null}
                    </p>
                    <span>{moment(news.createdAt).format("ll")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Blogdetails;
