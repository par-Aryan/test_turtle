import React from "react";
import styles from "./WhyJoin.module.scss";

interface RewardCard {
  icon: string;
  title: string;
  description: string;
}

const WhyJoin: React.FC = () => {
  const rewards: RewardCard[] = [
    {
      icon: "💰",
      title: "Leave Encashment",
      description: "Convert your unused leave days into cash benefits",
    },
    {
      icon: "🏆",
      title: "Monthly Performance Awards",
      description: "Get recognized and rewarded for outstanding work",
    },
    {
      icon: "🎁",
      title: "Referral Bonus Program",
      description: "Earn rewards for bringing talented people to our team",
    },
  ];

  return (
    <section className={styles.whyJoinSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>
            WHY 10TURTLE IS THE BEST PLACE TO WORK
          </h2>
          <p className={styles.subtitle}>Financial Rewards & Recognition</p>
        </div>

        <div className={styles.cardsGrid}>
          {rewards.map((reward, index) => (
            <div key={index} className={styles.rewardCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{reward.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{reward.title}</h3>
              <p className={styles.cardDescription}>{reward.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
