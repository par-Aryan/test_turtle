import React from "react";
import style from "./tophomebanner.module.scss";
import { Link } from "@remix-run/react";

const TopHomeBanner = () => {
  return (
    <>
      <div className={style.maindiv}>
        <div className={style.subdiv}>
          <div className={style.containerdiv}>
            <div className={style.contentdiv}>
              <h1>Why Choose 10turtle?</h1>
              <p>
                We turn your ideas into digital experiences that engage and
                drive real results, leaving a lasting impact on your audience.
              </p>

              <Link to="/contact">
                <button>Let’s Work Together</button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* <div className={style.bannerContainer}>
        <h2>Trusted by Thousands</h2>
        <p>
          With a 4.8/5 star rating, 10turtle has been a game-changer for
          numerous brands and agencies
        </p>
      </div> */}
    </>
  );
};

export default TopHomeBanner;
