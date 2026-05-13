import { useState, useEffect } from "react";
import styles from "./TurtleDemo.module.scss";
import { Link } from "@remix-run/react";

function TurtleDemo() {
  return (
    <div className={styles.mainContainer}>
      <div className={styles.subContainer}>
        <div className={styles.getStartedContent}>
          <div className={styles.turtleImg}>
            <img
              src={"/trust/turtle.svg"}
              alt="10turtle - Website Design & Development Services"
              title="10turtle - Website Design & Development Services"
            />
          </div>
          <div className={styles.bodyContent}>
            <div className={styles.bodySectionTagline}>
              <p className={styles.animatedSentence}>
                See how we protect your data
              </p>
              <p className={styles.subText}>
                We implement advanced security measures, including encryption,
                access controls, and compliance with industry standards, to
                safeguard your data from unauthorized access, breaches, and
                cyber threats.
              </p>
            </div>
            <div className={styles.getStartedButton}>
              <Link to={"/contact"}>
                <button>Request a demo</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TurtleDemo;
