import React from "react";
import style from "./manageshedule.module.scss";
import { Link } from "@remix-run/react";

const ManageShedule = () => {
  return (
    <>
      <div className={style.maindiv}>
        <div className={style.subdiv}>
          <div className={style.containerdiv}>
            <div className={style.leftDiv}>
              <h2>
                Manage All Your <br /> Projects Effortlessly <br />
                with 10turtle
              </h2>
              <p>
                Simplify your design and development projects with 10turtle.
                Effortlessly manage multiple tasks, collaborate in real-time,
                and make quick revisions—all in one seamless platform. Say
                goodbye to chaos and hello to smoother workflows and faster
                results!
              </p>
            </div>
            <div className={style.rightDiv}>
              <img src="/whyturtles/manage.png" alt="manage" />
            </div>
          </div>
        </div>
      </div>

      <div className={style.mainContentdiv}>
        <div className={style.cardcontentdiv}>
          <div className={style.card}>
            <h2>Watch our demo</h2>
            <p>
              Discover & learn how easy it is to use our platform in less than 7
              minutes.
            </p>
            {/* <Link to="/service">
              <button>Watch demo</button>
            </Link> */}
          </div>
          <div className={style.imgDiv}>
            <img src="/whyturtles/watch.png" alt="watch" />
          </div>
        </div>
        <div className={style.cardcontentdiv}>
          <div className={style.card}>
            <h2>Schedule free demo</h2>
            <p>
              See how you can get creatives done faster, never miss a deadline,
              AND save 70% on costs.
            </p>

            <Link to="/schedulecall">
              <button>Schedule</button>
            </Link>
          </div>
          <div className={style.imgDiv}>
            <img src="/whyturtles/shedule.webp" alt="Schedule" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageShedule;
