// components/BlogSection.jsx
import React, { useState } from "react";
import styles from "./SopifyMain.module.scss";
import HomeBanner from "./HomeBanner/HomeBanner";
import AgenticSection from "./AgenticSection/AgenticSection";
import OnlineSection from "./OnlineSection/OnlineSection";
import RetailSection from "./RetailSection/RetailSection";
import MarketingSection from "./MarketingSection/MarketingSection";
import SidekickSection from "./SidekickSection/SidekickSection";
import CheckoutSection from "./CheckoutSection/CheckoutSection";
import OperationsSection from "./OperationsSection/OperationsSection";
import ShopAppSection from "./ShopAppSection/ShopAppSection";
import B2BSection from "./B2BSection/B2BSection";
import FinanceSection from "./FinanceSection/FinanceSection";
import ShippingSection from "./ShippingSection/ShippingSection";
// import VarnishWaveBackground from "./VarnishWaveBackground";

const ShopifyMain = () => {
  return (
    <>
      {/* <VarnishWaveBackground className={styles.backImg} /> */}

      <div className={styles.container}>
        <HomeBanner />
        <div className={styles.mainContent}>
          <SidekickSection />
          <AgenticSection />
          <OnlineSection />
          <RetailSection />
          <MarketingSection />
          <CheckoutSection />
          <OperationsSection />
          <ShopAppSection />
          <B2BSection />
          <FinanceSection />
          <ShippingSection />
        </div>
      </div>
    </>
  );
};

export default ShopifyMain;
