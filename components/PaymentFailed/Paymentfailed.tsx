import React, { useEffect, useState } from "react";
import styles from "./paymentfail.module.scss";
import { Link } from "@remix-run/react";

const PaymentFailed = () => {
  return (
    <>
      <div className={styles.paymentFMainDiv}>
        <div className={styles.paymentFContainer}>
          <div className={styles.paymentFSubDiv}>
            <div className={styles.paymentFSudDetailDiv}>
              <div className={styles.paymentifoMainDiv}>
                <div className={styles.paymentFImg}>
                  <img src="/pay.svg" loading="lazy" alt="paymentfail" />
                </div>
                <p className={styles.paymentFImgTextTextDiv}>Payment Failed</p>
                <p className={styles.paymentFSubText}>
                  We`&apos;`re sorry, your payment couldn`&apos;`t be processed.
                  Please verify your card details and try again. If the issue
                  persists, contact our support team at [email address removed].
                </p>
                <div className={styles.paymentThirdBtmRedirect}>
                  <Link to="/pricing">
                    <span>
                      <u>Back to home</u>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentFailed;
