import React from "react";
import styles from "./Colorpalette.module.scss";
import { Fade } from "react-awesome-reveal";

const ColorpaletteCase = ({ data }: any) => {
  return (
    <>
      {/* <div className={styles.container}>
        <div className={styles.colorpaletteSubDiv}>
          <div className={styles.colorpaletteHead}>
            <div className={styles.colorpaletteHeadText}>
              <span className={styles.colorpaletteNum}>008</span>
              <h3 className={styles.colorpaletteHeading}>Color Palette</h3>
              <p className={styles.colorpaletteText}>
                The Dall color palette combines vibrant gradients of pink and
                purple with deep shades of purple and black for a bold, dynamic
                look, complemented by clean white for contrast and clarity. This
                modern mix conveys creativity and sophistication.
              </p>
            </div>
            <div className={styles.colorpaletteHeadBtns}>
              <button className={styles.colorpaletteBtn}>Color</button>
              <button className={styles.colorpaletteBtn}>Color Family</button>
            </div>
          </div>
          <div className={styles.colorpaletteBtmDiv}>
            <img src="/casestudy/colorpalette.png" alt="typography" />
          </div>
        </div>
      </div> */}

      <div className={styles.container}>
        <div className={styles.colorpaletteSubDiv}>
          <div className={styles.colorpaletteHead}>
            <div className={styles.colorpaletteHeadText}>
              <span className={styles.colorpaletteNum}>008</span>
              <Fade direction="left">
                <h3 className={styles.colorpaletteHeading}>
                  {data?.colorPalette?.title}
                </h3>
                <p className={styles.colorpaletteText}>
                  {data?.colorPalette?.description}
                </p>
              </Fade>
            </div>
            <div className={styles.colorpaletteHeadBtns}>
              <Fade direction="right">
                <button className={styles.colorpaletteBtn}>Color</button>
                <button className={styles.colorpaletteBtn}>Color Family</button>
              </Fade>
            </div>
          </div>
          <div className={styles.colorpaletteBtmDiv}>
            <img
              src={`${process.env.PUBLIC_IMAGE_URL}/${data?.colorPalette?.image?.url}`}
              alt=" 10turtle typography"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ColorpaletteCase;
