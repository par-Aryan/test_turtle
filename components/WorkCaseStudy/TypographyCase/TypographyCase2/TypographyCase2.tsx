import React from "react";
import styles from "./TypographyCase2.module.scss";
import { Fade } from "react-awesome-reveal";
import { url } from "inspector";

const Typographycase2 = ({ data }: any) => {
  return (
    <>
      {data?.typography && data?.typography?.sectionNumber && (
        <div className={styles.container}>
          <div className={styles.typography2SubDiv}>
            <div className={styles.typography2Head}>
              <div className={styles.typography2HeadText}>
                <span className={styles.typography2Num}>
                  {data?.typography?.sectionNumber}
                </span>
                <Fade direction="up" triggerOnce={true}>
                  <h3 className={styles.typography2Heading}>
                    {data?.typography?.title}
                  </h3>
                  <p className={styles.typography2Text}>
                    {data?.typography?.description || ""}
                  </p>
                </Fade>
              </div>
              <div className={styles.typography2HeadBtns}>
                <Fade direction="up" triggerOnce={true}>
                  <button className={styles.typography2Btn}>
                    Primary typeface
                  </button>
                  <button className={styles.typography2Btn}>
                    Secondary typeface
                  </button>
                </Fade>
              </div>
            </div>

            <div className={styles.typography2BtmImgDiv}>
              <div className={styles.typography2BtmTwoImgDiv}>
                <div
                  className={styles.imgRow}
                  style={{
                    gridTemplateColumns:
                      data?.typography?.images?.length === 1
                        ? "1fr"
                        : "1fr 1fr",
                  }}
                >
                  {data?.typography?.images?.map((item: any) => (
                    <img
                      key={item._id}
                      src={`${process.env.PUBLIC_IMAGE_URL}/${item.url}`}
                      alt={item.alt || "typography 10turtle"}
                    />
                  ))}
                </div>

                {/* <div className={styles.imgRow}>
                <div className={styles.img}>
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.typography?.images[0]?.url}`}
                    alt="userflow"
                    loading="lazy"
                  />
                </div>
                <div className={styles.img}>
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.typography?.images[1]?.url}`}
                    alt="userflow"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className={styles.imgRow}>
                <div className={styles.img}>
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.typography?.images[2]?.url}`}
                    alt="userflow"
                    loading="lazy"
                  />
                </div>
                <div className={styles.img}>
                  <img
                    src={`${process.env.PUBLIC_IMAGE_URL}/${data?.typography?.images[3]?.url}`}
                    alt="userflow"
                    loading="lazy"
                  />
                </div>
              </div> */}

                {/* <div className={styles.imgRow}>
                <div className={styles.img}>
                  <img
                    src={"/casestudy/Dall.png"}
                    alt="userflow"
                    loading="lazy"
                  />
                </div>
                <div className={styles.img}>
                  <img
                    src={"/casestudy/Dall.png"}
                    alt="userflow"
                    loading="lazy"
                  />
                </div>
              </div> */}
              </div>
              {/* <div className={styles.typography2BtmImgDiv}>
              <img
                src={"/casestudy/typography2.png"}
                alt="userflow"
                loading="lazy"
              />
            </div> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Typographycase2;
