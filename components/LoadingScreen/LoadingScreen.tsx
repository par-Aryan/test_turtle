import styles from "./LoadingScreen.module.scss";

export default function LoadingScreen() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Spinner */}
        <div className={styles.logoMainDiv}>
          <img
            src='/loading1.gif'
            alt='10turtle Logo'
            className={styles.logo}
          />
        </div>
        {/* <div className={styles.spinner}></div>
        <p className={styles.text}>Loading...</p> */}
      </div>
    </div>
  );
}
