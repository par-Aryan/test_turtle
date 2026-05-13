import React from "react";
import styles from "./ratingprogressdetail.module.scss";

const RatingProgressDetail = ({ gigDataDetail }: any) => {
  const totalRatings: any = Object.values(
    gigDataDetail?.ratingDistribution || {}
  ).reduce((sum: any, count) => sum + (count || 0), 0);
  // Data for the ratings
  const ratingData = {
    average: 4.2,
    totalRatings: "275",
    totalReviews: "60",
    distribution: [
      {
        stars: 5,
        count: gigDataDetail?.ratingDistribution?.["5"] || 0,
        percentage: totalRatings
          ? ((gigDataDetail?.ratingDistribution?.["5"] || 0) / totalRatings) *
            100
          : 0,
      },
      {
        stars: 4,
        count: gigDataDetail?.ratingDistribution?.["4"] || 0,
        percentage: totalRatings
          ? ((gigDataDetail?.ratingDistribution?.["4"] || 0) / totalRatings) *
            100
          : 0,
      },
      {
        stars: 3,
        count: gigDataDetail?.ratingDistribution?.["3"] || 0,
        percentage: totalRatings
          ? ((gigDataDetail?.ratingDistribution?.["3"] || 0) / totalRatings) *
            100
          : 0,
      },
      {
        stars: 2,
        count: gigDataDetail?.ratingDistribution?.["2"] || 0,
        percentage: totalRatings
          ? ((gigDataDetail?.ratingDistribution?.["2"] || 0) / totalRatings) *
            100
          : 0,
      },
      {
        stars: 1,
        count: gigDataDetail?.ratingDistribution?.["1"] || 0,
        percentage: totalRatings
          ? ((gigDataDetail?.ratingDistribution?.["1"] || 0) / totalRatings) *
            100
          : 0,
      },
    ],
  };

  const metrics = [
    {
      name: "Design",
      score: parseFloat(gigDataDetail?.avgDesignRating?.toFixed(1)),
    },
    {
      name: "Communication",
      score: parseFloat(gigDataDetail?.avgCommunicationating?.toFixed(1)),
    },
    {
      name: "Value for money",
      score: parseFloat(gigDataDetail?.avgValueForMoneyRating?.toFixed(1)),
    },
  ];

  // Helper function to render star icons
  const renderStars = (count: any) => {
    return (
      <span className={styles.starIcon}>
        <img src="/service/ratestar.png" alt="" />
      </span>
    );
  };

  // Helper function to render progress bars
  const renderProgressBar = ({ percentage, count, color }: any) => {
    return (
      <div className={styles.mainprogressBarContainer}>
        <div className={styles.subprogressBarContainer}>
          <div
            className={styles.progressBar}
            style={{
              width: `${percentage}%`,
              backgroundColor: color,
            }}
          ></div>
        </div>
        <span className={styles.progressCount}>({count})</span>
      </div>
    );
  };

  // Helper function to render circular progress
  const renderCircularProgress = ({ score, label }: any) => {
    // Calculate percentage for the circle
    const percentage = (score / 5) * 100;

    return (
      <div className={styles.metricContainer}>
        <div className={styles.circularProgress}>
          <svg viewBox="0 0 36 36" className={styles.circularChart}>
            <path
              className={styles.circleBackground}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className={styles.circle}
              strokeDasharray={`${percentage}, 100`}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <text x="18" y="20.35" className={styles.circleText}>
              {score}
            </text>
          </svg>
        </div>
        <div className={styles.metricName}>{label}</div>
      </div>
    );
  };

  return (
    <>
      <div className={styles.border}></div>
      <div className={styles.container}>
        <h2 className={styles.heading}>Rating & Reviews</h2>

        <div className={styles.mainratingContainer}>
          <div className={styles.subratingContainer}>
            <div className={styles.overallRating}>
              <div className={styles.inoverallRating}>
                <div className={styles.averageRating}>
                  {gigDataDetail.serviceId?.averageRating}
                </div>
                <div className={styles.starContainer}>{renderStars(5)}</div>
              </div>

              <div className={styles.ratingText}>
                {/* {ratingData.totalRatings} Rating
                <br />
                &
                <br /> */}
                {gigDataDetail.serviceId?.totalReviews} Reviews
              </div>
            </div>

            <div className={styles.distributionContainer}>
              {ratingData.distribution.map((item) => (
                <div key={item.stars} className={styles.distributionRow}>
                  <div className={styles.starCount}>
                    {item.stars} {renderStars(1)}
                  </div>
                  {renderProgressBar({
                    percentage: item.percentage,
                    count: item.count,
                    color:
                      item.stars === 5
                        ? "#388E3C"
                        : item.stars === 4
                        ? "#388E3C"
                        : item.stars === 3
                        ? "#CDDC39"
                        : item.stars === 2
                        ? "#FF9F00"
                        : "#FF4A4A",
                  })}
                </div>
              ))}
            </div>

            <div className={styles.metricsContainer}>
              {metrics.map((metric) => (
                <div key={metric.name} className={styles.metric}>
                  {renderCircularProgress({
                    score: metric.score,
                    label: metric.name,
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RatingProgressDetail;
