import React, { useState, useEffect, Suspense } from "react";
import styles from "./Brand.module.scss";
// import Marquee from "react-fast-marquee";
const Marquee = React.lazy(() => import("react-fast-marquee"));

const Brand = () => {
  const first = [
    {
      firstimage: "./logos/1.png",
    },
    {
      firstimage: "./logos/2.png",
    },
    {
      firstimage: "./logos/3.png",
    },
    {
      firstimage: "./logos/4.png",
    },
    {
      firstimage: "./logos/5.png",
    },
    {
      firstimage: "./logos/6.png",
    },
    {
      firstimage: "./logos/7.png",
    },
    {
      firstimage: "./logos/3.png",
    },
    {
      firstimage: "./logos/9.png",
    },
  ];

  const second = [
    {
      firstimage: "./logos/1.png",
    },
    {
      firstimage: "./logos/2.png",
    },
    {
      firstimage: "./logos/3.png",
    },
    {
      firstimage: "./logos/4.png",
    },
    {
      firstimage: "./logos/5.png",
    },
    {
      firstimage: "./logos/6.png",
    },
    {
      firstimage: "./logos/7.png",
    },
    {
      firstimage: "./logos/3.png",
    },
    {
      firstimage: "./logos/9.png",
    },
  ];

  return (
    <>
      <div className={styles.maincon}>
        <div className={styles.mobilemaindivs}>
          <div className={styles.mobilefirstdiv}>
            <Suspense fallback={<div>Loading Slider...</div>}>
              <Marquee
                direction="left"
                speed={110}
                delay={1}
                gradient={false}
                onCycleComplete={() => {
                  // The delay prop will handle the pause
                }}
              >
                <div className={styles.mobilelogoGrid}>
                  {first.map((first, index) => (
                    <div className={styles.mobileoverlayContainer} key={index}>
                      <img
                        src={first.firstimage}
                        className={styles.mobilelogo}
                        alt="brandlogo"
                      />
                    </div>
                  ))}
                </div>
              </Marquee>
            </Suspense>
          </div>

          <div className={styles.mobilefirstdiv}>
            <Suspense fallback={<div>Loading Slider...</div>}>
              <Marquee
                direction="right"
                speed={110}
                delay={1}
                gradient={false}
                onCycleComplete={() => {
                  // The delay prop will handle the pause
                }}
              >
                <div className={styles.mobilelogoGrid}>
                  {second.map((second, index) => (
                    <div className={styles.mobileoverlayContainer} key={index}>
                      <img
                        src={second.firstimage}
                        className={styles.mobilelogo}
                        alt="brandlogo"
                      />
                    </div>
                  ))}
                </div>
              </Marquee>
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
};
export default Brand;
