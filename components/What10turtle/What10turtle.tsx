import { useEffect } from "react";
import styles from "./What10turtle.module.scss";

function What10turtle() {
  useEffect(() => {
    // Load GoodFirms script
    // const goodfirms = document.createElement("script");
    // goodfirms.src = "https://assets.goodfirms.co/assets/js/widget.min.js";
    // goodfirms.type = "text/javascript";
    // document.body.appendChild(goodfirms);

    // Load Trustpilot script
    const trustpilot = document.createElement("script");
    trustpilot.src =
      "//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
    trustpilot.async = true;
    document.body.appendChild(trustpilot);

    return () => {
      // cleanup if component unmounts
      try {
        // Check if the element is actually a child of document.body before removing
        if (trustpilot && document.body.contains(trustpilot)) {
          document.body.removeChild(trustpilot);
        } else if (trustpilot) {
          // If not a direct child, use remove() method which is safer
          trustpilot.remove();
        }
      } catch (error) {
        // Silently handle any errors during cleanup
        console.debug("Trustpilot script cleanup error:", error);
      }
    };
  }, []);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.subContainer}>
        <div className={styles.heading}>
          <h2>
            WHY ChOOSE <span>10turtle?</span>
          </h2>
          <p>
            You already know you need better digital outcomes. What you need is
            the right partner to get you there. At 10turtle, we bring clarity to
            chaos offering structured services and digitally optimize your
            presence that works to grow what matters: revenue. That&apos;s what
            we build at 10turtle. We blend strategy, tech, and automation to
            increase leads, simplify operations, and turn your digital stack
            into a growth engine. This isn&apos;t design. It&apos;s business
            transformation.
          </p>
        </div>

        {/* ISO + compliance icons */}
        <div className={styles.mainCon}>
          <div className={styles.subCon}>
            <div className={styles.imgCon}>
              <img
                src="/what10turtle/iso27001.svg"
                alt="10turtle"
                className={styles.img}
              />
            </div>
            <p className={styles.des}>ISO 27001 Certified</p>
          </div>
          <div className={styles.subCon}>
            <div className={styles.imgCon}>
              <img
                src="/what10turtle/aicpa.svg"
                alt="10turtle"
                className={styles.img}
              />
            </div>
            <p className={styles.des}>SOC 2 Type 2</p>
          </div>
          <div className={styles.subCon}>
            <div className={styles.imgCon}>
              <img
                src="/what10turtle/pci.svg"
                alt="10turtle"
                className={styles.img}
              />
            </div>
            <p className={styles.des}>PCI DSS Compliance</p>
          </div>
          <div className={styles.subCon}>
            <div className={styles.imgCon}>
              <img
                src="/what10turtle/gdpr.svg"
                alt="10turtle"
                className={styles.img}
              />
            </div>
            <p className={styles.des}>GDPR Compliance</p>
          </div>
          <div className={styles.subCon}>
            <div className={styles.imgCon}>
              <img
                src="/what10turtle/ccpa.svg"
                alt="10turtle"
                className={styles.img}
              />
            </div>
            <p className={styles.des}>CCPA Compliance</p>
          </div>
          <div className={styles.subCon}>
            <div className={styles.imgCon}>
              <img
                src="/what10turtle/iso27018.svg"
                alt="10turtle"
                className={styles.img}
              />
            </div>
            <p className={styles.des}>ISO 27018 Certified</p>
          </div>
        </div>

        <p className={styles.complianceText}>
          “We follow the principles of GDPR, CCPA, and are ISO standards
          certified to ensure security, privacy, and compliance across all
          operations.”
        </p>

        <div className={styles.reviewsSection}>
          <h3 className={styles.reviewsHeading}>Trusted by Industry Leaders</h3>

          <div className={styles.reviewsGrid}>
            {/* DesignRush Badge */}
            <a
              href="https://www.designrush.com/agency/profile/10turtle"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/what10turtle/verified-designrush.svg"
                alt="DesignRush"
                className={styles.badgeImg}
                style={{ maxWidth: "170px" }}
              />
            </a>

            <a
              href="https://clutch.co/profile/10turtle?utm_source=widget&utm_medium=9&utm_campaign=widget&utm_content=num_reviews&utm_term=10turtle.com#reviews"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/what10turtle/clutch.png"
                alt="Clutch"
                className={styles.badgeImg}
                style={{ maxWidth: "122px" }}
              />
            </a>
            <a
              href="https://www.g2.com/products/10turtle/expertises"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/what10turtle/g2.png"
                alt="G2"
                className={styles.badgeImg}
                style={{ maxWidth: "122px" }}
              />
            </a>
            <a
              href="https://share.google/0B4v3tN3gCKvwYGyZ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/what10turtle/google.png"
                alt="google review"
                className={styles.badgeImg}
                style={{ maxWidth: "122px" }}
              />
            </a>
            {/* <div
              className={`clutch-widget ${styles.clutchWidget}`}
              data-url="https://widget.clutch.co"
              data-widget-type="9"
              data-height="90"
              data-nofollow="false"
              data-expandifr="true"
              data-clutchcompany-id="2510025"
              data-width="200"
            ></div> */}

            <a
              href="https://www.goodfirms.co/company/ten-turtle"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/what10turtle/goodfirm.webp"
                alt="Top Web Design Agency 2025 - GoodFirms"
                className={styles.badgeImg}
              />
            </a>

            {/* GoodFirms Widget */}
            {/* <div
              className="goodfirm-widget"
              data-widget-type="goodfirms-widget-t5"
              data-widget-pattern="star-no-review"
              data-height="100"
              data-company-id="177694"
            ></div> */}

            {/* Trustpilot Widget */}
            <div
              className="trustpilot-widget"
              data-locale="en-US"
              data-template-id="56278e9abfbbba0bdcd568bc"
              data-businessunit-id="67ed39b7ea66b41fcb5de6ef"
              data-style-height="52px"
              data-style-width="100%"
              data-token="9daaede5-e2e2-4866-bcda-0a719e6e5d3f"
            >
              <a
                href="https://www.trustpilot.com/review/10turtle.com"
                target="_blank"
                rel="noopener"
              >
                Trustpilot
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.allinOne}>
        <p className={styles.allinOneText}>
          Why Hire a Full Team? When You Can Have It{" "}
          <span>All in One Place!</span>
        </p>
      </div>
    </div>
  );
}

export default What10turtle;
