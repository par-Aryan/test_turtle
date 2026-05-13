// components/BlogSection.jsx
import React, { useState } from "react";
import styles from "./BlogSection.module.scss";
import ScrollContainer from "react-indiana-drag-scroll";
import BlogDetailSec from "../BlogDetailSec/BlogDetailSec";
import BlogSideSec from "./BlogSideSec";

const BlogSecUnder = ({ blogData }: any) => {
  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <BlogDetailSec blogData={blogData} />
      </div>
      <BlogSideSec blogData={blogData} />
    </div>
  );
};

export default BlogSecUnder;
