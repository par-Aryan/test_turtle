import styles from "./PricingHome.module.scss";
import PriceSec from "../PriceSec/PriceSec";
import Testimonial from "components/Pricing/Testimonial/Testimonial";
import PriceComparison from "../PriceComparison/PriceComparison";
import ConvincedSection from "../ConvincedSection/ConvincedSection";
import PricingFaq from "../PricingFaq/PricingFaq";

const PricingHome = () => {
  return (
    <>
      <div className={styles.priceMainDiv}>
        <div className={styles.priceContainer}>
          <div className={styles.priceSubDiv}>
            <div className={styles.priceHead}>
              <h1>Affordable. Flexible. Built for You</h1>
              <p>
                Choose from our most popular plans or craft one that fits your
                needs.
              </p>
            </div>
          </div>
          <PriceSec />
          <div className={styles.heading}>
            <p className={styles.headMainTxt}>Calm Guaranteed Satisfaction</p>
            <h2 className={styles.headMainTtl}>
              100% Satisfaction Guarantee – Get Your Money Back in 30 Days!
            </h2>
            <p className={styles.headMainDes}>
              We are confident in our IT services! If you're not satisfied
              within 30 days, get a full refund – no questions asked.
            </p>
            <button className={styles.headMainBtn}>Explore Our Services</button>
          </div>
          <Testimonial />
          <PriceComparison />
          <ConvincedSection />
          <PricingFaq />
        </div>
      </div>
    </>
  );
};

export default PricingHome;
