import styles from "./NextCaseStudy.module.scss";

const NextCaseStudy = ({ data, isv2 }: any) => {
  // console.log(isv2, "yuyuyuy");

  const file = data?.relatedCaseStudy?.imageURL || "";

  // check if it's video
  const isVideo = /\.(mp4|webm|ogg)$/i.test(file);
  return (
    <div className={styles.nextCaseStudyMain}>
      <a
        href={`/work/${data?.relatedCaseStudy?.titleUrl}`}
        key={data.relatedCaseStudy._id}>
        <div
          className={`${
            isv2 ? styles.nextCaseStudySubV2 : styles.nextCaseStudySub
          } `}>
          <div className={styles.NextCaseStudyContainer}>
            <div className={styles.nextProjectSection}>
              <div
                className={`${
                  isv2 ? styles.nextProjectTextv2 : styles.nextProjectText
                }`}>
                {/* <Link
                href={`/work/${data?.relatedCaseStudy?.titleUrl}`}
                key={data.relatedCaseStudy._id}
              >
                <a> */}
                <p>Next Project</p>

                {isv2 && <img src='/arrow-1.svg' alt='arrow' />}
                {/* </a>
              </Link> */}
              </div>
            </div>
            <div className={styles.nextProjectHeader}>
              <div
                className={`${
                  isv2 ? styles.mainHeadingv2 : styles.mainHeading
                }`}>
                <h2>{data?.relatedCaseStudy?.title}</h2>
              </div>
              <div
                className={`${isv2 ? styles.subHeadingv2 : styles.subHeading}`}>
                <p>{data?.relatedCaseStudy?.description} </p>
              </div>
            </div>
            <div className={styles.nextProjectImgSection}>
              <div className={styles.nextProjectImg}>
                {isVideo ? (
                  <video
                    src={`${process.env.PUBLIC_IMAGE_URL}/${file}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload='metadata' // important for faster poster display
                    poster='/placeholder.png'
                  />
                ) : (
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.relatedCaseStudy?.imageURL}`}
                    alt={data?.relatedCaseStudy?.title}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

export default NextCaseStudy;
