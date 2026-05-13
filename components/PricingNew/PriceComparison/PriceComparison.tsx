import React, { useState } from "react";
import styles from "./PriceComparison.module.scss";

const PriceComparison = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const monthlyPricingData = [
    {
      title: "🎨 Design",
      price: "$490",
      period: "/ month",
      originalPrice: "$1000/month",
      discount: "51% off",
    },
    {
      title: "👨‍💻 Develop",
      price: "$980",
      period: "/ month",
      originalPrice: "$2000/month",
      discount: "51% off",
    },
    {
      title: "🏢 Agency",
      price: "$1,470",
      period: "/ month",
      originalPrice: "$3000/month",
      discount: "51% off",
    },
  ];

  const yearlyPricingData = [
    {
      title: "🎨 Design",
      price: "$441",
      period: "/ month",
      originalPrice: "$490/month",
      discount: "10% off",
    },
    {
      title: "👨‍💻 Develop",
      price: "$882",
      period: "/ month",
      originalPrice: "$980/month",
      discount: "10% off",
    },
    {
      title: "🏢 Agency",
      price: "$1,323",
      period: "/ month",
      originalPrice: "$1,470/month",
      discount: "10% off",
    },
  ];

  const pricingData =
    billingCycle === "monthly" ? monthlyPricingData : yearlyPricingData;

  const comparisonData = {
    "Your creative team": [
      {
        feature: "Graphic designer",
        design: true,
        develop: true,
        agency: true,
      },
      {
        feature: "Brand designer",
        design: true,
        develop: true,
        agency: true,
      },
      {
        feature: "Illustrator",
        design: true,
        develop: "Hand-drawn",
        agency: "Hand-drawn",
      },
      {
        feature: "Presentation designer",
        design: false,
        develop: true,
        agency: true,
      },
      {
        feature: "Web designer",
        design: false,
        develop: true,
        agency: true,
      },
      {
        feature: "Motion graphics designer",
        design: false,
        develop: false,
        agency: true,
      },
      {
        feature: "Point of contact",
        design: "Self managed",
        develop: "Self managed",
        agency: "Art Director",
      },
    ],
    Production: [
      {
        feature: "Turnaround",
        design: "1 day",
        develop: "1 day",
        agency: "1 day",
      },
      {
        feature: "Output",
        design: "1 project at a time. Daily output",
        develop: "2 project at a time. Double output",
        agency: "2 project at a time. Double output",
      },
    ],
    Communication: [
      {
        feature: "Real-time chat",
        design: "Assigned designers",
        develop: "Project manager",
        agency: "Art director",
      },
      {
        feature: "Email support",
        design: true,
        develop: true,
        agency: true,
      },
      {
        feature: "Phone support",
        design: false,
        develop: true,
        agency: true,
      },
      {
        feature: "Text support",
        design: false,
        develop: false,
        agency: true,
      },
    ],
    Technology: [
      {
        feature: "Project management platform",
        design: true,
        develop: true,
        agency: true,
      },
      {
        feature: "Brand folders",
        design: "Up to 5 brands",
        develop: "Unlimited",
        agency: "Unlimited",
      },
      {
        feature: "Project storage",
        design: "5 GB",
        develop: "Unlimited",
        agency: "Unlimited",
      },
      {
        feature: "No. of users",
        design: "Up to 5 users",
        develop: "Unlimited",
        agency: "Unlimited",
      },
      {
        feature: "Version control",
        design: false,
        develop: false,
        agency: true,
      },
    ],
  };

  const renderFeatureValue = (value: any) => {
    if (value === true) {
      return (
        <img
          className={styles.checkmarkIcon}
          src="/icons/right.png"
          alt="10turtle"
        />
      );
    } else if (value === false) {
      return (
        <img className={styles.lockIcon} src="/icons/lock.png" alt="10turtle" />
      );
    } else {
      return <span className={styles.textValue}>{value}</span>;
    }
  };

  const toggleBillingCycle = (cycle: any) => {
    setBillingCycle(cycle);
    setIsDropdownOpen(false);
  };

  return (
    <div className={styles.comparisonContainer}>
      <div className={styles.comparisonHeader}>
        <div className={styles.titleColumn}>
          <h2 className={styles.mainTitle}>
            COMPARE OUR
            <br />
            PLANS IN DETAIL
          </h2>
          <div className={styles.billingToggleContainer}>
            <div
              className={styles.billingToggle}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span>Billed {billingCycle}</span>
              <span
                className={`${styles.dropdownIcon} ${
                  isDropdownOpen ? styles.dropdownOpen : ""
                }`}
              >
                ▼
              </span>
            </div>
            {isDropdownOpen && (
              <div className={styles.billingDropdown}>
                <div
                  className={`${styles.billingOption} ${
                    billingCycle === "monthly" ? styles.selected : ""
                  }`}
                  onClick={() => toggleBillingCycle("monthly")}
                >
                  Billed monthly
                </div>
                <div
                  className={`${styles.billingOption} ${
                    billingCycle === "yearly" ? styles.selected : ""
                  }`}
                  onClick={() => toggleBillingCycle("yearly")}
                >
                  Billed yearly
                </div>
              </div>
            )}
          </div>
        </div>

        {pricingData.map((plan, index) => (
          <div key={index} className={styles.planColumn}>
            <div className={styles.planTitle}>{plan.title}</div>
            <div className={styles.planPrice}>
              <span className={styles.price}>{plan.price}</span>
              <span className={styles.period}>{plan.period}</span>
            </div>
            <div className={styles.planDiscount}>
              <span className={styles.originalPrice}>{plan.originalPrice}</span>
              <span className={styles.discountLabel}>{plan.discount}</span>
            </div>
            <button className={styles.getStartedBtn}>Get Started</button>
          </div>
        ))}
      </div>

      {Object.entries(comparisonData).map(([category, features]) => (
        <div key={category} className={styles.comparisonSection}>
          <div className={styles.sectionTitle}>{category}</div>

          {features.map((feature, index) => (
            <div key={index} className={styles.featureRow}>
              <div className={styles.featureColumn}>{feature.feature}</div>
              <div className={styles.valueColumn}>
                {renderFeatureValue(feature.design)}
              </div>
              <div className={styles.valueColumn}>
                {renderFeatureValue(feature.develop)}
              </div>
              <div className={styles.valueColumn}>
                {renderFeatureValue(feature.agency)}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default PriceComparison;
