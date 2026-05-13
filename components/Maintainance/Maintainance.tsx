import styles from "./Maintainance.module.css";

type MaintainanceProps = {
  until?: string | null;
};

export default function Maintainance({ until }: MaintainanceProps) {
  return (
    <div className={styles.maintenance}>
      <div className={styles.maintenance__glow} aria-hidden="true"></div>
      <div className={styles.maintenance__card}>
        <div className={styles.maintenance__badge}>Scheduled Maintenance</div>
        <div className={styles.maintenance__logo}>
          <img
            className={styles.img}
            src="/logocolor.svg"
            alt="10turtle logo"
          />
        </div>
        <h1>We’ll be back soon</h1>
        <p>
          We’re upgrading our systems to serve you better. The site is
          temporarily offline for up to 10 hours.
        </p>
        {until ? (
          <p className={styles.maintenance__time}>
            Expected back: {until} (UTC)
          </p>
        ) : null}
        <div className={styles.maintenance__actions}>
          <a className={styles.maintenance__btn} href="mailto:hey@10turtle.com">
            Contact support
          </a>
          {/* <a className={styles.maintenance__link} href="/">
            Try again
          </a> */}
        </div>
        <div className={styles.maintenance__footer}>
          © {new Date().getFullYear()} 10turtle
        </div>
      </div>
    </div>
  );
}
