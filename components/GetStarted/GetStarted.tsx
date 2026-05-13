import { useState, useEffect } from "react";
import styles from "./Getstarted.module.scss";
import turtle from "../../public/turtle.svg";
import { Link } from "@remix-run/react";

const words: string[] = ["designs", "develop", "digitize"];

function GetStarted() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const animate = () => {
      setIsAnimating(false);
      timeoutId = setTimeout(() => {
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
        setIsAnimating(true);
      }, 500);
    };

    const intervalId = setInterval(animate, 1500);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.subContainer}>
        {/* <div className={styles.heading}>
          <h1>
            Frustrated with Delayed Projects, Endless Back-and-Forth, and
            Overpriced Freelancers?
          </h1>
          <p>Why hire a full team when you can have it all in one place?</p>
          <div
            className={styles.getStartedButton}
            style={{ marginTop: "20px" }}
          >
            <Link href={"/work"}>
              <a>
                <button>View Our Portfolio</button>
              </a>
            </Link>
          </div>
        </div> */}
        <div className={styles.getStartedContent}>
          <div className={styles.turtleImg}>
            <img
              src={"/turtle.svg"}
              alt="10turtle - Website Design & Development Services"
              title="10turtle - Website Design & Development Services"
            />
          </div>
          <div className={styles.headerLine}>
            <p>Streamline your workflow with 10turtle</p>
          </div>
          <div className={styles.bodyContent}>
            <div className={styles.bodySectionTagline}>
              <p className={styles.animatedSentence}>
                Get expert{" "}
                <span className={styles.wordContainer}>
                  <span
                    className={`${styles.word} ${
                      isAnimating ? styles.animateIn : styles.animateOut
                    }`}
                  >
                    <span className={styles[`wordStyle${currentWordIndex}`]}>
                      {words[currentWordIndex]}
                    </span>
                  </span>
                </span>{" "}
                and more - delivered fast and hassle - free.
              </p>
              {/* <p className={styles.subText}>
                One subscription, endless possibilities. Simplify your projects
                today.
              </p> */}
            </div>
            <div className={styles.getStartedButton}>
              <Link to={"/contact"}>
                <button>Get started now</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetStarted;
