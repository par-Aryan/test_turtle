import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./cardSkeleton.module.scss"; 

const ProjectCardSkeleton = () => {
  return (

    <div className={styles.container}>

    <div className={styles.projectSkeleton}>
      <div className={styles.imageWrapper}>
        <Skeleton className={styles.loading} width="100%" />
      </div>
      <p className={styles.des}>
        <Skeleton count={2} />
      </p>
    </div>

    </div>
  );
};

const ProjectsSkeleton = () => {
  return (
    <div className={styles.projectsDiv}>
      {[...Array(9)].map((_, index) => (
        <ProjectCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default ProjectsSkeleton;
