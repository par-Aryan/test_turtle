import styles from "./ConvincedSection.module.scss";

const ConvincedSection = () => {
  return (
    <section className={styles.convincedSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>
            Still not <b>Convinced?</b>
          </h2>
          <p className={styles.description}>
            Schedule a live demo with us today and see first-hand if 10turtle is
            right for you.
          </p>
          <div className={styles.buttons}>
            <button className={`${styles.btn} ${styles.btnOutline}`}>
              See our work
            </button>
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Schedule Demo
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <img
            src="/priceturtle.png"
            alt="Cute turtle character working on laptop"
            className={styles.illustration}
          />
        </div>
      </div>
    </section>
  );
};

export default ConvincedSection;
