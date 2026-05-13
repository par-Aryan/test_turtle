import React from "react";
import styles from "./LocationContact.module.scss";

const LocationContact: React.FC = () => {
  return (
    <section className={styles.locationSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>LOCATION & CONTACT</h2>
          <p className={styles.subtitle}>Get in Touch With Us</p>
        </div>

        <div className={styles.contactGrid}>
          <div className={styles.contactCard}>
            <div className={styles.cardHeader}>
              <div
                className={styles.iconWrapper}
                style={{ backgroundColor: "#22baa0" }}
              >
                <svg
                  className={styles.icon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Visit Our Office</h3>
            </div>
            <div className={styles.cardContent}>
              <p className={styles.companyName}>10turtle</p>
              <a
                href="https://maps.app.goo.gl/zpRuaHyygJvnUiPH7"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.addressLink}
              >
                802-810, 8th Floor, APMC Market, Krushi Bazaar, Near, Ring Rd,
                beside North Extension, Sahara Darwaja, Begampura, Surat,
                Gujarat 395003
              </a>
            </div>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardHeader}>
              <div
                className={styles.iconWrapper}
                style={{ backgroundColor: "#4c5fd5" }}
              >
                <svg
                  className={styles.icon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Get in Touch</h3>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.contactItem}>
                <svg
                  className={styles.contactIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a href="mailto:hr@10turtle.com" className={styles.contactLink}>
                  hr@10turtle.com
                </a>
              </div>
              <div className={styles.contactItem}>
                <svg
                  className={styles.contactIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a href="tel:+919106428617" className={styles.contactLink}>
                  +91 91064 28617
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.socialSection}>
          <h3 className={styles.socialTitle}>Follow Us:</h3>
          <div className={styles.socialLinks}>
            <a
              href="https://www.linkedin.com/company/10-turtle"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path
                  d="M21.334 10.666C23.4557 10.666 25.4905 11.5089 26.9908 13.0092C28.4911 14.5095 29.334 16.5443 29.334 18.666V27.9993H24.0007V18.666C24.0007 17.9588 23.7197 17.2805 23.2196 16.7804C22.7195 16.2803 22.0412 15.9993 21.334 15.9993C20.6267 15.9993 19.9485 16.2803 19.4484 16.7804C18.9483 17.2805 18.6673 17.9588 18.6673 18.666V27.9993H13.334V18.666C13.334 16.5443 14.1768 14.5095 15.6771 13.0092C17.1774 11.5089 19.2123 10.666 21.334 10.666Z"
                  stroke="#191919"
                  stroke-width="2.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.99935 12H2.66602V28H7.99935V12Z"
                  stroke="#191919"
                  stroke-width="2.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5.33268 7.99935C6.80544 7.99935 7.99935 6.80544 7.99935 5.33268C7.99935 3.85992 6.80544 2.66602 5.33268 2.66602C3.85992 2.66602 2.66602 3.85992 2.66602 5.33268C2.66602 6.80544 3.85992 7.99935 5.33268 7.99935Z"
                  stroke="#191919"
                  stroke-width="2.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/10turtle.global"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
              </svg>
            </a>
            <a
              href="https://x.com/10turtle_com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Twitter"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path
                  d="M29.3327 5.33271C29.3327 5.33271 28.3993 8.13271 26.666 9.86605C28.7993 23.1994 14.1327 32.9327 2.66602 25.3327C5.59935 25.466 8.53268 24.5327 10.666 22.666C3.99935 20.666 0.666016 12.7994 3.99935 6.66605C6.93268 10.1327 11.466 12.1327 15.9993 11.9994C14.7993 6.39938 21.3327 3.19938 25.3327 6.93271C26.7993 6.93271 29.3327 5.33271 29.3327 5.33271Z"
                  stroke="#191919"
                  stroke-width="2.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@10turtle_com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Youtube"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="32"
                viewBox="0 0 34 32"
                fill="none"
              >
                <path
                  d="M3.4546 22.1141C2.48909 17.8257 2.48909 13.3944 3.4546 9.10598C3.58147 8.67048 3.82658 8.27355 4.16585 7.95424C4.50511 7.63494 4.92684 7.40424 5.38956 7.28484C12.8025 6.12901 20.3669 6.12901 27.7798 7.28484C28.2425 7.40424 28.6643 7.63494 29.0035 7.95424C29.3428 8.27355 29.5879 8.67048 29.7148 9.10598C30.6803 13.3944 30.6803 17.8257 29.7148 22.1141C29.5879 22.5496 29.3428 22.9465 29.0035 23.2658C28.6643 23.5851 28.2425 23.8158 27.7798 23.9352C20.3669 25.0913 12.8024 25.0913 5.38956 23.9352C4.92684 23.8158 4.50511 23.5851 4.16585 23.2658C3.82658 22.9465 3.58147 22.5496 3.4546 22.1141Z"
                  stroke="#191919"
                  stroke-width="2.60163"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.8203 19.5119L20.7309 15.6095L13.8203 11.707V19.5119Z"
                  stroke="#191919"
                  stroke-width="2.60163"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationContact;
