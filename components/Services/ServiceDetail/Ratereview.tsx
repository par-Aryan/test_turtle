import { lazy, Suspense, useMemo, useState } from "react";
import styles from "./ratereview.module.scss";
import Relatedview from "./Relatedservice";
import Ratingprogressdetail from "./Ratingprogressdetail";
const Rating = lazy(() =>
  import("react-simple-star-rating").then((module) => ({
    default: module.Rating,
  }))
);

const staticReviews = [
  {
    comment: "Excellent service, will definitely recommend.",
    communication: 5,
    country: "Australia",
    design: 4,
    rating: 5,
    userName: "Morgan M.",
    userProfileImage:
      "images/1746597543937_681af6a7b0a3d797bac8e84a_images (6).jfif",
    valueForMoney: 5,
    _id: "68a56b799de0b0a01d989c40",
  },
  {
    comment: "Great quality but a bit expensive.",
    communication: 4,
    country: "Australia",
    design: 4,
    rating: 4,
    userName: "Tahira H.",
    userProfileImage:
      "images/1746597543937_681af6a7b0a3d797bac8e84a_images (6).jfif",
    valueForMoney: 2,
    _id: "68a56b799de0b0a01d989c41",
  },
  {
    comment: "Not bad, just expected more features.",
    communication: 3,
    country: "Australia",
    design: 3,
    rating: 3,
    userName: "Kelen D.",
    userProfileImage:
      "images/1746597543937_681af6a7b0a3d797bac8e84a_images (6).jfif",
    valueForMoney: 3,
    _id: "68a56b799de0b0a01d989c42",
  },
  {
    comment: "Quick response, but product needs improvement.",
    communication: 4,
    country: "Australia",
    design: 2,
    rating: 3,
    userName: "Zack R.",
    userProfileImage:
      "images/1746597543937_681af6a7b0a3d797bac8e84a_images (6).jfif",
    valueForMoney: 3,
    _id: "68a56b799de0b0a01d989c43",
  },
  {
    comment: "Good value for the price, happy overall.",
    communication: 4,
    country: "Australia",
    design: 3,
    rating: 4,
    userName: "Sobia S.",
    userProfileImage:
      "images/1746597543937_681af6a7b0a3d797bac8e84a_images (6).jfif",
    valueForMoney: 4,
    _id: "68a56b799de0b0a01d989c44",
  },
];

const shuffleArray = (array: any) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
const Ratereview = ({ gigDataDetail }: any) => {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState<any>({});
  const allReviews = useMemo(() => {
    const dynamicReviews = gigDataDetail?.review || [];
    const combinedReviews = [
      ...dynamicReviews.map((review: any) => ({ ...review, isStatic: false })),
      ...staticReviews,
    ];
    return shuffleArray(combinedReviews);
  }, [gigDataDetail?.review]);

  // Show only first 3 reviews initially, or all if showAllReviews is true
  const visibleReviews = showAllReviews ? allReviews : allReviews.slice(0, 3);

  // Toggle the expanded state for each individual review.
  const handleToggleReview = (id: string) => {
    setExpandedReviews((prevExpanded: any) => ({
      ...prevExpanded,
      [id]: !prevExpanded[id],
    }));
  };

  return (
    <>
      <Ratingprogressdetail gigDataDetail={gigDataDetail} />
      <div className={styles.mainreviewsContainer}>
        <div className={styles.subreviewsContainer}>
          <div className={styles.mobileHeading}>
            <h3>{gigDataDetail?.review?.length} Reviews</h3>
            {/* <p>View All</p> */}
          </div>
          <div className={styles.reviewsContainer}>
            {visibleReviews?.length > 0 &&
              visibleReviews?.map((review: any, index: number) => (
                <div key={review._id} className={styles.reviewItem}>
                  <div className={styles.reviewHeader}>
                    {/* <div className={styles.avatarContainer}>
                      <img
                        src={
                          review?.userProfileImage
                            ? `${process.env.PUBLIC_IMAGE_URL}/${review?.userProfileImage}`
                            : "/service/bigimg.png"
                        }
                        alt="User avatar"
                        className={styles.avatar}
                      />
                    </div> */}

                    <div className={styles.userInfo}>
                      <div className={styles.nameContainer}>
                        <p className={styles.userName}>{review.userName}</p>
                        {/* {review.isRepeatClient && (
                        <span className={styles.repeatClient}>
                          <img
                            src="/service/refresh.png"
                            alt="Checkmark"
                            className={styles.checkIcon}
                          />
                          Repeat Client
                        </span>
                      )} */}
                      </div>
                      <p className={styles.userLocation}>{review.location}</p>
                    </div>
                  </div>

                  <div className={styles.border}></div>

                  <div className={styles.ratingContainer}>
                    <div className={styles.stars}>
                      {/* {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          src={
                            i < review.rating
                              ? "/service/star.png"
                              : "/service/star.png"
                          }
                          alt={i < review.rating ? "Filled star" : "Empty star"}
                          className={
                            i < review.rating
                              ? styles.starFilled
                              : styles.starEmpty
                          }
                        />
                        
                      ))} */}
                      <Suspense fallback={<div>Loading Rating...</div>}>
                        <Rating
                          initialValue={review?.rating || 5}
                          size={30}
                          fillColor="#000"
                          readonly
                          allowFraction={true} // Enable fractional ratings
                        />
                      </Suspense>
                    </div>
                    <span className={styles.ratingValue}>
                      {Math.round(review.rating)}
                    </span>
                    {/* <span className={styles.separator}>|</span> */}
                    {/* <span className={styles.timePosted}>{review.time}</span> */}
                  </div>

                  <div className={styles.mainTextDiv}>
                    <p className={styles.reviewText}>
                      {!review.comment || review.comment.trim() === "" ? (
                        <span className={styles.emptyComment}>
                          No comment provided
                        </span>
                      ) : (
                        <>
                          {review.comment.length > 201
                            ? expandedReviews[review._id]
                              ? review.comment
                              : `${review.comment.slice(0, 201)}...`
                            : review.comment}
                          {review.comment.length > 201 && (
                            <span>
                              <button
                                className={styles.seeMoreLink}
                                onClick={() => handleToggleReview(review._id)}
                              >
                                {expandedReviews[review._id]
                                  ? "See less"
                                  : "See more"}
                              </button>
                            </span>
                          )}
                        </>
                      )}
                    </p>

                    {/* {review.hasImage && (
                    <div className={styles.imageContainer}>
                      <img
                        src="/service/sideimg.png"
                        alt="Review attachment"
                        className={styles.reviewImage}
                      />
                    </div>
                  )} */}
                  </div>
                </div>
              ))}

            {allReviews.length > 3 && !showAllReviews && (
              <button
                className={styles.showMoreButton}
                onClick={() => setShowAllReviews(true)}
              >
                Show more Reviews
              </button>
            )}
          </div>
          {allReviews.length > 3 && !showAllReviews && (
            <button
              className={styles.showMoreButtonMobile}
              onClick={() => setShowAllReviews(true)}
            >
              Show more Reviews
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Ratereview;

// {/* <div className={styles.reviewsContainer}>
// {visibleReviews.map((review) => (
//   <div key={review.id} className={styles.reviewItem}>
//     <div className={styles.reviewHeader}>
//       <div className={styles.avatarContainer}>
//         <img
//           src="/service/bigimg.png"
//           alt="User avatar"
//           className={styles.avatar}
//         />
//       </div>

//       <div className={styles.userInfo}>
//         <div className={styles.nameContainer}>
//           <p className={styles.userName}>{review.name}</p>
//           {review.isRepeatClient && (
//             <span className={styles.repeatClient}>
//               <img
//                 src="/service/refresh.png"
//                 alt="Checkmark"
//                 className={styles.checkIcon}
//               />
//               Repeat Client
//             </span>
//           )}
//         </div>
//         <p className={styles.userLocation}>{review.location}</p>
//       </div>
//     </div>

//     <div className={styles.border}></div>

//     <div className={styles.ratingContainer}>
//       <div className={styles.stars}>
//         {[...Array(5)].map((_, i) => (
//           <img
//             key={i}
//             src={
//               i < review.rating
//                 ? "/service/star.png"
//                 : "/service/star.png"
//             }
//             alt={i < review.rating ? "Filled star" : "Empty star"}
//             className={
//               i < review.rating
//                 ? styles.starFilled
//                 : styles.starEmpty
//             }
//           />
//         ))}
//       </div>
//       <span className={styles.ratingValue}>{review.rating}</span>
//       <span className={styles.separator}>|</span>
//       <span className={styles.timePosted}>{review.time}</span>
//     </div>

//     <div className={styles.mainTextDiv}>
//       <p className={styles.reviewText}>
//         {expandedReviews[review.id]
//           ? review.text
//           : `${review.text.slice(0, 200)}...`}
//         <span>
//           <button
//             className={styles.seeMoreLink}
//             onClick={() => handleToggleReview(review.id)}
//           >
//             {expandedReviews[review.id] ? "See less" : "See more"}
//           </button>
//         </span>
//       </p>

//       {review.hasImage && (
//         <div className={styles.imageContainer}>
//           <img
//             src="/service/sideimg.png"
//             alt="Review attachment"
//             className={styles.reviewImage}
//           />
//         </div>
//       )}
//     </div>
//   </div>
// ))}

// {/* {!showAllReviews && (
//   <button
//     className={styles.showMoreButton}
//     onClick={() => setShowAllReviews(true)}
//   >
//     Show more Reviews
//   </button>
// )} */}
// </div> */}
