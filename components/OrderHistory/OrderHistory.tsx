import axios from "axios";
import styles from "./OrderHistory.module.scss";
import { useEffect, useState } from "react";
import Footer1 from "../Footer/Footer1";
import Header from "../Header/Header";

const OrderHistory = () => {
  const [orderData, setOrderData] = useState<any>([]);
  const getData = () => {
    axios({
      method: "get",
      url: `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/payment`,
    })
      .then((res) => {
        // console.log("data which get from log in", res.data);
        setOrderData(res.data.data);
      })

      .catch((error: any) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className={styles.orderPageCon}>
        {/* <Header/> */}
        <div className={styles.container}>
          <h1 className={styles.title}>My Payments</h1>
          <p className={styles.subtitle}>
            View your payment history or check the status of a recent payment.
          </p>

          {orderData.length === 0 && (
            <div className={styles.noOrder}>
              <p className={styles.rec}>No recent payment</p>
            </div>
          )}

          {orderData.length !== 0 &&
            orderData.map((val: any, index: number) => {
              return (
                <div className={styles.orderCard} key={index}>
                  <div className={styles.orderHeader}>
                    <h2 className={styles.orderTitle}>
                      Plan Type:{" "}
                      {val.customPlanId
                        ? "Your Customized Plan"
                        : "Popular Plan"}
                    </h2>
                    <span className={styles.orderStatus}>
                      Status: <b>{val.paymentStatus}</b>
                    </span>
                  </div>

                  <div className={styles.orderDetails}>
                    <div className={styles.amountSection}>
                      <span className={styles.amount}>
                        Amount: <b>$ {val.amount}</b>
                      </span>
                      <span className={styles.transactionId}>
                        Payment ID: <b>{val.paymentId}</b>
                      </span>
                    </div>

                    {val?.customPlanId && (
                      <div className={styles.licenseInfo}>
                        <p>Total Hour: {val?.customPlanId?.hour}</p>
                        <p>Discount: {val?.customPlanId?.discount} %</p>
                        {/* <div className={styles.platforms}> */}
                        <p>Price per hour: $ {val?.customPlanId?.price}</p>
                        {val?.referralCode && (
                          <p>Referral Code: {val?.referralCode}</p>
                        )}
                        {/* </div> */}
                      </div>
                    )}
                    {val?.stripePlanId?.amount && (
                      <div className={styles.licenseInfo}>
                        <p>Total Amount: {val?.stripePlanId?.amount}</p>
                        <p>Period: {val?.stripePlanId?.name}</p>
                        {val?.referralCode && (
                          <p>Referral Code: {val?.referralCode}</p>
                        )}
                      </div>
                    )}
                    {val?.stripePlanId?.hours && (
                      <div className={styles.licenseInfo}>
                        <p>Total Hour: {val?.stripePlanId?.hours}</p>
                        <p>Price per hour: $ {val?.stripePlanId?.price}</p>
                        {val?.referralCode && (
                          <p>Referral Code: {val?.referralCode}</p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className={styles.orderFooter}>
                    <span className={styles.dateInfo}>
                      Payment Date:{" "}
                      <b>{new Date(val?.createdAt).toLocaleString()}</b>
                    </span>
                    {/* <span className={styles.dateInfo}>
                  Last Updated: February 7, 2025
                </span> */}
                  </div>
                </div>
              );
            })}
        </div>
        <Footer1 />
      </div>
    </>
  );
};

export default OrderHistory;
