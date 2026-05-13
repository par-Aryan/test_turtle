import React from "react";
import styles from "./TypographyCase.module.scss";
import { Fade } from "react-awesome-reveal";

const Typographycase = ({ data }: any) => {
  return (
    <>
      {/* <div className={styles.container}>
        <div className={styles.typographySubDiv}>
          <div className={styles.typographyHead}>
            <div className={styles.typographyHeadText}>
              <span className={styles.typographyNum}>007</span>
              <h3 className={styles.typographyHeading}>Typography</h3>
            </div>
            <div className={styles.typographyHeadBtns}>
              <button className={styles.typographyBtn}>Font</button>
              <button className={styles.typographyBtn}>Typography</button>
            </div>
          </div>
          <div className={styles.typographyBtmDiv}>
            <div className={styles.typographyPoppinsDiv}>
              <p className={styles.typographyPoppins}>Poppins</p>
              <div className={styles.typographyLine}></div>
            </div>
            <div className={styles.typographyPopcontent}>
              <div className={styles.typographyPopLeft}>
                <p className={styles.typographyText}>
                  The &quot;Poppins&quot; font used in the Dall logo offers a
                  clean, modern aesthetic with geometric shapes and rounded
                  edges, enhancing readability and conveying a sense of
                  simplicity and innovation. Its versatility makes it ideal for
                  both digital and print applications.
                </p>
                <div className={styles.typographyABC}>
                  <p>Aa</p>
                  <p>Bb</p>
                  <p>Cc</p>
                  <p>123</p>
                </div>
              </div>
              <div className={styles.typographyPopRight}>
                <div className={styles.typographyTextNormal}>
                  <p className={styles.light}>Light</p>
                  <p className={styles.reg}>Regular</p>
                  <p className={styles.medium}>Medium</p>
                  <p className={styles.bold}>Bold</p>
                  <p className={styles.blackBold}>Black</p>
                </div>
                <div className={styles.typographyTextItalic}>
                  <p className={styles.light}>Light Italic</p>
                  <p className={styles.reg}>Regular Italic</p>
                  <p className={styles.medium}>Medium Italic</p>
                  <p className={styles.bold}>Bold Italic</p>
                  <p className={styles.blackBold}>Black Italic</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      <div className={styles.container}>
        <div className={styles.typographySubDiv}>
          <div className={styles.typographyHead}>
            <div className={styles.typographyHeadText}>
              <span className={styles.typographyNum}>007</span>
              <Fade direction="left">
                <h3 className={styles.typographyHeading}>
                  {data?.typography?.title}
                </h3>
              </Fade>
            </div>
            <div className={styles.typographyHeadBtns}>
              <Fade direction="right">
                <button className={styles.typographyBtn}>Font</button>
                <button className={styles.typographyBtn}>Typography</button>
              </Fade>
            </div>
          </div>
          <div className={styles.typographyBtmDiv}>
            <Fade direction="up">
              <div className={styles.typographyPoppinsDiv}>
                <p className={styles.typographyPoppins}>
                  {data?.typography?.fontFamily}
                </p>
                <div className={styles.typographyLine}></div>
              </div>
              <div className={styles.typographyPopcontent}>
                <div className={styles.typographyPopLeft}>
                  <p className={styles.typographyText}>
                    {data?.typography?.description}
                  </p>
                  <div className={styles.typographyABC}>
                    <p>Aa</p>
                    <p>Bb</p>
                    <p>Cc</p>
                    <p>123</p>
                  </div>
                </div>
                <div className={styles.typographyPopRight}>
                  <div className={styles.typographyTextNormal}>
                    <p className={styles.light}>Light</p>
                    <p className={styles.reg}>Regular</p>
                    <p className={styles.medium}>Medium</p>
                    <p className={styles.bold}>Bold</p>
                    <p className={styles.blackBold}>Black</p>
                  </div>
                  <div className={styles.typographyTextItalic}>
                    <p className={styles.light}>Light Italic</p>
                    <p className={styles.reg}>Regular Italic</p>
                    <p className={styles.medium}>Medium Italic</p>
                    <p className={styles.bold}>Bold Italic</p>
                    <p className={styles.blackBold}>Black Italic</p>
                  </div>
                </div>
              </div>
            </Fade>
          </div>
        </div>
      </div>
    </>
  );
};

export default Typographycase;
