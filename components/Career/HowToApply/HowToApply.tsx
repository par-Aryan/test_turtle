import React from "react";
import styles from "./HowToApply.module.scss";

const HowToApply = () => {
  return (
    <div className={styles.howToApply}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>HOW TO APPLY</h2>
          <p className={styles.subtitle}>
            Your Journey to Join the 10turtle Family
          </p>
        </div>

        <div className={styles.timeline}>
          {/* Step 1 */}
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepNumber1}`}>
              1
            </div>
            <div className={styles.connector}></div>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={`${styles.icon} ${styles.icon1}`}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Find Your Role</h3>
              </div>
              <p className={styles.cardDescription}>
                Browse our current openings and find the position that matches
                your skills and aspirations.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepNumber2}`}>
              2
            </div>
            <div className={styles.connector}></div>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={`${styles.icon} ${styles.icon2}`}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Submit Your Application</h3>
              </div>
              <p className={styles.cardDescription}>
                Send your updated resume to <b>hr@10turtle.com</b> with the
                position title in the subject line. Include a cover letter
                telling us why you'd be a great fit for 10turtle.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepNumber3}`}>
              3
            </div>
            <div className={styles.connector}></div>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={`${styles.icon} ${styles.icon3}`}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Interview Process</h3>
              </div>
              <p className={styles.cardDescription}>
                Our hiring process is designed to be transparent and respectful
                of your time:
              </p>
              <div className={styles.checklist}>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>
                    <span className={styles.checkMark}>✓</span>
                  </div>
                  <span>Initial screening call</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>
                    <span className={styles.checkMark}>✓</span>
                  </div>
                  <span>Technical/functional assessment</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>
                    <span className={styles.checkMark}>✓</span>
                  </div>
                  <span>Team interview</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>
                    <span className={styles.checkMark}>✓</span>
                  </div>
                  <span>HR discussion</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>
                    <span className={styles.checkMark}>✓</span>
                  </div>
                  <span>Final decision and offer</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepNumber4}`}>
              4
            </div>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={`${styles.icon} ${styles.icon4}`}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Join Us</h3>
              </div>
              <p className={styles.cardDescription}>
                Once selected, we'll guide you through onboarding and help you
                integrate seamlessly into your team.
              </p>
            </div>
          </div>
        </div>

        <section className={styles.applySection}>
          <div className={styles.container}>
            <div className={styles.contentWrapper}>
              <h2 className={styles.mainTitle}>READY TO APPLY?</h2>
              <p className={styles.description}>
                Send your resume and cover letter to get started on your journey
              </p>
              <div className={styles.applyBlock}>
                <a href="mailto:hr@10turtle.com" className={styles.emailButton}>
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HowToApply;
