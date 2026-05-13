import React from "react";
import styles from "./ColorpaletteCase2.module.scss";
import { Fade } from "react-awesome-reveal";

const ColorpaletteCase2 = ({ data }: any) => {
  return (
    <>
      {data.colorPalette && data?.colorPalette?.sectionNumber && (
        <div className={styles.container}>
          <div className={styles.colorpalette2SubDiv}>
            <div className={styles.colorpalette2Head}>
              <div className={styles.colorpalette2HeadText}>
                <span className={styles.colorpalette2Num}>
                  {data?.colorPalette?.sectionNumber}
                </span>
                <Fade direction="up" triggerOnce={true}>
                  <h3 className={styles.colorpalette2Heading}>
                    {data?.colorPalette?.title || "Color Palette"}
                  </h3>
                  <p className={styles.colorpalette2Text}>
                    {data?.colorPalette?.description || ""}
                  </p>
                </Fade>
              </div>
              <div className={styles.colorpalette2HeadBtns}>
                <Fade direction="up" triggerOnce={true}>
                  <button className={styles.colorpalette2Btn}>
                    Primary Color
                  </button>
                  <button className={styles.colorpalette2Btn}>
                    Secondary Color
                  </button>
                </Fade>
              </div>
            </div>

            <div className={styles.colorpalette2BtmImgDiv}>
              {/* section-1 */}
              {/* <div className={styles.colorpalette2BtmTwoImgDiv}>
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
              <div className={styles.colorpalette2BtmImgDiv}>
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.colorPalette?.image?.url}`}
                  alt={
                    `${data?.colorPalette?.image?.alt}` || "10turtle case study"
                  }
                  loading="lazy"
                />
              </div>

              {/* section-2 */}
              {/* <div className={styles.colorpalette2BtmTwoImgDiv}>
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
            </div>
            <div className={styles.colorpalette2BtmImgDiv}>
              <img
                src={"/casestudy/colorpalette2.png"}
                alt="userflow"
                loading="lazy"
              />
            </div> */}

              {/* section-3 */}
              {/* <div className={styles.colorpalette2BtmTwoImgDiv}>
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
            </div>
            <div className={styles.colorpalette2BtmImgDiv}>
              <img
                src={"/casestudy/colorpalette2.png"}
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

export default ColorpaletteCase2;
