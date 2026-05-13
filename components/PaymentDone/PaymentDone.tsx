import React, { useEffect, useState } from "react";
import styles from "./paymentdone.module.scss";
import axios from "axios";
import Cookies from "js-cookie";
import { Link } from "@remix-run/react";

const PaymentDone = () => {
  //   const toast = useToast();
  const [showFirstAnimation, setShowFirstAnimation] = useState(true);
  const [showSecondAnimation, setShowSecondAnimation] = useState(false);
  const [showThirdAnimation, setShowThirdAnimation] = useState(false);
  const [subscriptionData, setSubscriptionData] = useState<any>(null);

  //   const defaultOptions = {
  //     loop: true,
  //     autoplay: true,
  //     animationData: animationData,
  //     rendererSettings: {
  //       preserveAspectRatio: "xMidYMid slice",
  //     },
  //   };

  useEffect(() => {
    // const sessionId = Cookies.get("sessionId");
    const subscriptionType = Cookies.get("subscriptionType");
    const tokens = localStorage.getItem("auth-token");
    // if (sessionId) {
    //   let data = {
    //     sessionId: sessionId,
    //     subscriptionType: subscriptionType,
    //   };
    try {
      axios({
        method: "get",
        url: `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/payment/latest-payment`,
        // data: data,
        headers: { Authorization: tokens },
      })
        .then((res) => {
          console.log("fetching verified subscription data: ", res.data);
          setSubscriptionData(res.data.data);
          Cookies.remove("sessionId");
        })
        .catch((error) => {
          console.log("Error fetching verified subscription data: ", error);
        });
    } catch (error) {
      console.error("Error fetching verified subscription data: ", error);
    }
    // }
  }, []);

  useEffect(() => {
    const timeout1 = setTimeout(() => {
      setShowFirstAnimation(false);
      setShowSecondAnimation(true);
    }, 2000);

    const timeout2 = setTimeout(() => {
      setShowSecondAnimation(false);
      setShowThirdAnimation(true);
    }, 3000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, []);

  return (
    <>
      <div className={styles.paymentMainDiv}>
        <div className={styles.paymentContainer}>
          <div className={styles.paymentSubDiv}>
            {showFirstAnimation && (
              <div className={styles.paymentFirstAnimation}>
                <div style={{ textAlign: "center", width: "100%" }}>
                  <div className={styles.paymentFirstAnimDiv}>
                    {/* <Lottie
                      options={defaultOptions}
                      height="100%"
                      width="100%"
                    /> */}
                  </div>
                </div>
              </div>
            )}
            {showSecondAnimation && (
              <div className={styles.paymentSecondImgText}>
                <div className={styles.paymentImgTextSubDiv}>
                  <div className={styles.paymentImgTextImgDiv}>
                    <img src="/paydone.svg" alt="payment icon" />
                  </div>
                  <p className={styles.paymentImgTextTextDiv}>
                    Purchase Successfull
                  </p>
                </div>
              </div>
            )}
            {showThirdAnimation && (
              <div className={styles.paymentThirdMain}>
                <div className={styles.paymentThirdSub}>
                  <div className={styles.paymentThirdBtmMain}>
                    <div className={styles.paymentThirdImgDiv}>
                      <img src="/paydone.svg" alt="payment icon" />
                    </div>
                    <div className={styles.paymentThirdBtmSub}>
                      <div className={styles.paymentThirdBtmSub1}>
                        <h4>Payment Successfull 🎉</h4>
                        <p>Your Payment has been Succesfully done</p>
                      </div>
                      <p
                        style={{
                          borderBottom: "1px solid #F0F0F0",
                          width: "100%",
                        }}
                      ></p>

                      <div className={styles.paymentinfoDiv}>
                        <h3>$ {subscriptionData?.amount}</h3>
                        <p>Total Payment</p>
                        {/* <h4 style={{ textAlign: "center" }}>
                          {subscriptionData?.detail?.plan_name}
                        </h4> */}
                      </div>

                      <div className={styles.customerPaymentInfoMainDiv}>
                        <div className={styles.customerInfoMainDiv}>
                          <div className={styles.customerinfoDiv}>
                            <h4>User Name</h4>
                            <p>{`${subscriptionData?.user?.firstName} ${subscriptionData?.user?.lastName}`}</p>
                          </div>

                          <div className={styles.customerinfoDiv}>
                            <h4>Email</h4>
                            <p>{subscriptionData?.user?.email}</p>
                          </div>
                        </div>

                        <div className={styles.customerInfoMainDiv}>
                          <div
                            className={styles.customerinfoDiv}
                            style={{ width: "100%" }}
                          >
                            <h4>Payment Date and Time</h4>
                            <p>
                              {new Date(
                                subscriptionData?.createdAt
                              ).toLocaleString()}
                            </p>
                          </div>

                          {/* <div className={styles.customerinfoDiv}>
                            <h4>Expiry Date</h4>
                            <p>
                              {new Date(
                                subscriptionData?.expiredTime
                              ).toLocaleString()}
                            </p>
                          </div> */}
                        </div>

                        <div className={styles.customerInfoMainDiv}>
                          <div
                            className={styles.customerinfoDiv}
                            style={{ width: "100%" }}
                          >
                            <h4>Payment ID</h4>
                            <p>{subscriptionData?.paymentId}</p>
                          </div>
                        </div>
                      </div>

                      <div className={styles.homeLinkDiv}>
                        <Link to="/myorder">
                          <p>Back to home</p>
                        </Link>
                      </div>

                      <div
                        className={styles.paymentThirdBtmSub2}
                        style={{ display: "none" }}
                      >
                        <div className={styles.paymentThirdBtmSub2Name}>
                          <p>Customer Name</p>
                          <span>{`${subscriptionData?.user?.name}`}</span>
                        </div>
                        <div className={styles.paymentThirdBtmSub2Id}>
                          <p>Payment ID</p>
                          <span>{subscriptionData?.subscriptionId}</span>
                        </div>
                        {/* <div className={styles.paymentThirdBtmSub2Option}>
                          <p>Payment Option</p>
                          <span>{subscriptionData?.paymentMethod}</span>
                        </div> */}
                        <div className={styles.paymentThirdBtmSub2Type}>
                          <p>Expiry Date</p>
                          <span>
                            {new Date(
                              subscriptionData?.expiryTime * 1000
                            ).toLocaleString()}
                          </span>
                        </div>
                        <div className={styles.paymentThirdBtmSub2PaidOn}>
                          <p>Paid On</p>
                          <span>
                            {new Date(
                              subscriptionData?.createdAt
                            ).toLocaleString()}
                          </span>
                        </div>
                        <div className={styles.paymentThirdBtmSub2Email}>
                          <p>Email</p>
                          <span>{subscriptionData?.user?.email}</span>
                        </div>
                      </div>
                      {/* <hr /> */}
                      <div
                        className={styles.paymentThirdBtmSub3}
                        style={{ display: "none" }}
                      >
                        <p>
                          Total <br />
                          Payment
                        </p>
                        <span>$ {subscriptionData?.price}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles.paymentThirdBtmRedirect}>
                    <p>
                      An automated payment receipt will be sent to your
                      registered email
                    </p>
                    <Link to="/myorder">
                      <span style={{ textDecoration: "none" }}>
                        <u>Back to home</u>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentDone;
