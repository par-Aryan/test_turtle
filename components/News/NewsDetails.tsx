import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import newsData from "../../data/newsData.json";
import styles from "./NewsDetail.module.scss";
import axios from "axios";

const NewsDetails = () => {
  const [data, setData] = useState<any>({});
  const router = useRouter();
  const { id } = router.query;

  // useEffect(() => {
  //   if (url) {
  //     let temp = newsData.news.find((e) => e.id === url);
  //     setData(temp);
  //   }
  // }, [url]);

  useEffect(() => {
    if (id) {
      axios
        .get(`${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/news/getById/${id}`)
        .then((response) => {
          setData(response.data);
          console.log("News data:", response.data);
        })
        .catch((error) => {
          console.error("Error fetching news:", error);
        });
      // setData(temp);
    }
  }, [id]);

  return (
    <div className={styles.blogDetailMainDiv}>
      <div className={styles.blogDetailContainer}>
        <div className={styles.blogDetailSubDiv}>
          <div className={styles.heroSection}>
            <div className={styles.heroHeding}>
              <h2 className={styles.newsTitle}>{data.hero?.title}</h2>
              <p className={styles.newsDate}>{data.date}</p>
            </div>
            {/* {data.mainHeroImg && ( */}
            <div className={styles.heroImage}>
              <img
                src={
                  data.hero?.image?.url
                    ? `${process.env.PUBLIC_IMAGE_URL}/${data.hero?.image?.url}`
                    : ""
                }
                alt={data.hero?.image?.alt}
              />
            </div>
            {/* )} */}
          </div>
          <div className={styles.contentSection}>
            {data.hero?.introText && (
              <p className={styles.contentSubTitle}>{data.hero?.introText}</p>
            )}
            {data.points?.map((item: any, index: number) => (
              <div key={index} className={styles.contentBlock}>
                <h3 className={styles.pointTitle}>{item.title}</h3>
                <div className={styles.descriptionContainer}>
                  {Array.isArray(item.description) ? (
                    item.description.map((desc: any, descIndex: number) => (
                      <p key={descIndex} className={styles.pointDesc}>
                        {desc}
                      </p>
                    ))
                  ) : (
                    <p className={styles.pointDesc}>{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
