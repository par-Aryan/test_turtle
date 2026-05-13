import React, { useState } from "react";
import styles from "./FixedPrice.module.scss";
import { IoCallOutline } from "react-icons/io5";
import PricingSkeleton from "../NewPrice/PricingSkeleton";
import { createPortal } from "react-dom";
import Login from "../../Login/Login";
import { Link, useNavigate } from "@remix-run/react";
import Cookies from "js-cookie";

const FixedPrice = ({ selectedPlans }: any) => {
  // console.log(selectedPlans);
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);

  const features = [
    "One request at a time",
    "Average 48 hour delivery",
    "Unlimited brands",
    "Webflow development",
    "Unlimited stock photos",
    "Unlimited users",
    "Pause or cancel anytime",
  ];
  return (
    <>
      {selectedPlans ? (
        <div className={styles.pricingContainer}>
          {selectedPlans?.plans
            ?.sort((a: any, b: any) => a.sequence - b.sequence)
            .map((plan: any, index: number) => (
              <div
                key={index}
                className={`${styles.pricingCard}  ${
                  plan.planName === "Monthly" ? styles.featured : null
                }`}
              >
                <div className={styles.planLabel}>{plan.planName}</div>
                <div className={styles.planPrice}>
                  <span className={styles.amount}>{plan.amount}</span>
                  <span className={styles.period}>/ {plan.planName}</span>
                </div>
                <div className={styles.line}></div>
                <ul className={styles.featureList}>
                  {plan.features.map((feature: any, i: number) => (
                    <li key={i} className={styles.featureItem}>
                      <span className={styles.checkIcon}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`${styles.actionButton} ${
                    plan.planName === "Monthly" ? styles.featuredButton : null
                  }`}
                  onClick={() => {
                    const token = localStorage.getItem("auth-token");
                    const isLoggedIn = Cookies.get("isLoggedIn") || "false";
                    // console.log("isLoggedIn:", token && isLoggedIn !== "true");
                    if (isLoggedIn !== "true") {
                      setIsLogin(true); // Show login prompt or redirect to login
                      return;
                    } else {
                      navigate(`/checkout?id=${plan.priceId}`);
                    }
                  }}
                >
                  Get Started
                </button>
              </div>
            ))}
          {/* Daily Plan */}
          {/* <div className={styles.pricingCard}>
          <div className={styles.planLabel}>Daily</div>
          <div className={styles.planPrice}>
            <span className={styles.amount}>$149</span>
            <span className={styles.period}>/ Daily</span>
          </div>
          <div className={styles.line}></div>
          <ul className={styles.featureList}>
            {features.map((feature, index) => (
              <li key={index} className={styles.featureItem}>
                <span className={styles.checkIcon}>✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <button className={styles.actionButton}>Get Started</button>
        </div> */}

          {/* Monthly Plan */}
          {/* <div className={`${styles.pricingCard} ${styles.featured}`}>
          <div className={styles.planLabel}>Monthly</div>
          <div className={styles.planPrice}>
            <span className={styles.amount}>$1990</span>
            <span className={styles.period}>/ Month</span>
          </div>
          <div className={styles.line}></div>
          <ul className={styles.featureList}>
            {features.map((feature, index) => (
              <li key={index} className={styles.featureItem}>
                <span className={styles.checkIcon}>✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <button className={`${styles.actionButton} ${styles.featuredButton}`}>
            Get Started
          </button>
        </div> */}

          {/* Weekly Plan */}
          {/* <div className={styles.pricingCard}>
          <div className={styles.planLabel}>Weekly</div>
          <div className={styles.planPrice}>
            <span className={styles.amount}>$699</span>
            <span className={styles.period}>/ Weekly</span>
          </div>
          <div className={styles.line}></div>
          <ul className={styles.featureList}>
            {features.map((feature, index) => (
              <li key={index} className={styles.featureItem}>
                <span className={styles.checkIcon}>✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <button className={styles.actionButton}>Get Started</button>
        </div> */}

          {/* Call to Action Card */}
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Book a Free Call</h2>
            <p className={styles.ctaText}>
              Learn more about how 10turtle works and how it can help you.
            </p>
            <a href="https://calendly.com/10turtle-com/30min?month=2025-03">
              <button className={styles.ctaButton}>
                <IoCallOutline size={23} />
                Schedule Now
              </button>
            </a>

            <div className={styles.ctaFooter}>
              <h3 className={styles.ctaHeading}>Hello 10turtle</h3>
              <p className={styles.ctaSubheading}>For Customised</p>

              <div className={styles.contactInfo}>
                <Link to="https://wa.me/+916352275847" target="_blank">
                  <div
                    className={styles.contactItem}
                    style={{ marginBottom: "8px" }}
                  >
                    <span className={styles.whatsappIcon}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="30"
                        height="30"
                        viewBox="0 0 24 25"
                        fill="none"
                      >
                        <path
                          d="M12 24.5C5.3736 24.5 0 19.1264 0 12.5C0 5.8736 5.3736 0.5 12 0.5C18.6264 0.5 24 5.8736 24 12.5C24 19.1264 18.6264 24.5 12 24.5Z"
                          fill="#25D366"
                        />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M17.6142 6.91272C16.1262 5.42232 14.1438 4.60152 12.0342 4.59912C7.68781 4.59912 4.14781 8.13672 4.14781 12.4855C4.14781 13.8751 4.51021 15.2335 5.20141 16.4287L4.08301 20.5159L8.26381 19.4191C9.41581 20.0479 10.7118 20.3791 12.0318 20.3791H12.0342C16.3806 20.3791 19.9182 16.8415 19.9206 12.4927C19.923 10.3855 19.1046 8.40312 17.6142 6.91272ZM12.0366 19.0471H12.0342C10.8582 19.0471 9.70381 18.7303 8.69821 18.1327L8.45821 17.9911L5.97661 18.6415L6.63901 16.2223L6.48301 15.9751C5.82781 14.9311 5.47981 13.7263 5.47981 12.4855C5.48221 8.87112 8.42221 5.93112 12.039 5.93112C13.791 5.93112 15.435 6.61512 16.6734 7.85352C17.9118 9.09192 18.5934 10.7407 18.591 12.4903C18.591 16.1071 15.6486 19.0471 12.0366 19.0471ZM15.6318 14.1367C15.435 14.0383 14.4654 13.5607 14.2854 13.4959C14.1054 13.4311 13.9734 13.3975 13.8414 13.5943C13.7094 13.7911 13.3326 14.2351 13.2174 14.3671C13.1022 14.4991 12.987 14.5159 12.7902 14.4175C12.5934 14.3191 11.9574 14.1103 11.2062 13.4383C10.6206 12.9151 10.2246 12.2695 10.1094 12.0727C9.99421 11.8759 10.0974 11.7679 10.1958 11.6695C10.2846 11.5807 10.3926 11.4391 10.491 11.3239C10.5894 11.2087 10.623 11.1271 10.6878 10.9951C10.7526 10.8631 10.7214 10.7479 10.671 10.6495C10.6206 10.5511 10.227 9.58152 10.0638 9.18552C9.90301 8.80152 9.74221 8.85432 9.61981 8.84712C9.50461 8.84232 9.37261 8.83992 9.24301 8.83992C9.11101 8.83992 8.89741 8.89032 8.71741 9.08712C8.53741 9.28392 8.02861 9.76152 8.02861 10.7311C8.02861 11.7007 8.73421 12.6391 8.83261 12.7687C8.93101 12.9007 10.2222 14.8903 12.1998 15.7447C12.6702 15.9487 13.0374 16.0687 13.323 16.1599C13.7958 16.3111 14.2254 16.2895 14.5638 16.2391C14.943 16.1815 15.7302 15.7615 15.8934 15.3031C16.0566 14.8423 16.0566 14.4487 16.0086 14.3671C15.9606 14.2855 15.8286 14.2375 15.6318 14.1367Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    +91 6352275847
                  </div>
                </Link>
                <Link to="mailto:hey@10turtle.com" target="_blank">
                  <div className={styles.contactItem}>
                    <span className={styles.emailIcon}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="26"
                        height="21"
                        viewBox="0 0 26 21"
                        fill="none"
                      >
                        <path
                          d="M3.25 0.749756H22.75V20.2498H3.25V0.749756Z"
                          fill="#ECEFF1"
                        />
                        <path
                          d="M13 12.5511L22.75 20.2503V5.05005L13 12.5511Z"
                          fill="#CFD8DC"
                        />
                        <path
                          d="M23.5625 0.749756H22.75L13 8.44901L3.25 0.749756H2.4375C1.092 0.749756 0 1.84176 0 3.18726V17.8123C0 19.1578 1.092 20.2498 2.4375 20.2498H3.25V5.04951L13 12.5489L22.75 5.04788V20.2498H23.5625C24.908 20.2498 26 19.1578 26 17.8123V3.18726C26 1.84176 24.908 0.749756 23.5625 0.749756Z"
                          fill="#F44336"
                        />
                      </svg>
                    </span>
                    hey@10turtle.com
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <PricingSkeleton />
      )}
      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!
        )}
    </>
  );
};

export default FixedPrice;
