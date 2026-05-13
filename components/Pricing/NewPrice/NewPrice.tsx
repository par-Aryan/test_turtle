import React, { useEffect, useState } from "react";
import styles from "./NewPrice.module.scss";
import axios from "axios";
import { createPortal } from "react-dom";
import Login from "../../Login/Login";
import PricingSkeleton from "./PricingSkeleton";
import { usePromptContext } from "../../../context/Context";
import { useNavigate } from "@remix-run/react";
import Cookies from "js-cookie";

const NewPrice = () => {
  const [selectCard, setSelectedCard] = useState(29);
  const [data, setdata] = useState<any>([]);
  // const [data, setdata] = useState<any>([]);
  const [fixedData, setFixedData] = useState<any>([]);
  const [selectedData, setSelectedData] = useState<any>({});
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const { checkoutData, setCheckoutData } = usePromptContext();
  const navigate = useNavigate();

  // const datarange = [
  //   {
  //     hour: "5",
  //     price: "39",
  //     discount: "1 %",
  //     finalPrice: "195",
  //     expiry: "2 Week",
  //   },
  //   {
  //     hour: "10",
  //     price: "38",
  //     discount: "2 %",
  //     finalPrice: "380",
  //     expiry: "2 Week",
  //   },
  //   {
  //     hour: "20",
  //     price: "37",
  //     discount: "5 %",
  //     finalPrice: "740",
  //     expiry: "2 Week",
  //   },
  //   {
  //     hour: "40",
  //     price: "35",
  //     discount: "11 %",
  //     finalPrice: "1400",
  //     expiry: "1 Month",
  //   },
  //   {
  //     hour: "60",
  //     price: "33",
  //     discount: "16 %",
  //     finalPrice: "1980",
  //     expiry: "1 Month",
  //   },
  //   {
  //     hour: "80",
  //     price: "31",
  //     discount: "21 %",
  //     finalPrice: "2480",
  //     expiry: "1 Month",
  //   },
  //   {
  //     hour: "100",
  //     price: "29",
  //     discount: "27 %",
  //     finalPrice: "2900",
  //     expiry: "3 Month",
  //   },
  //   {
  //     hour: "150",
  //     price: "23",
  //     discount: "40 %",
  //     finalPrice: "3450",
  //     expiry: "3 Month",
  //   },
  //   {
  //     hour: "200",
  //     price: "18",
  //     discount: "54 %",
  //     finalPrice: "3600",
  //     expiry: "3 Month",
  //   },
  // ];

  const plans = [
    {
      price: 33,
      hours: 60,
      description: "Try out all features to determine what works best for you",
    },
    {
      price: 29,
      hours: 100,
      description: "Try out all features to determine what works best for you",
      isPopular: true,
    },
    {
      price: 18,
      hours: 200,
      description: "Try out all features to determine what works best for you",
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(3); // Default to 80 hours
  // const selectedData: any = data[selectedIndex];

  const handleChange = (e: any) => {
    const index = parseInt(e.target.value);
    setSelectedIndex(index);
    setSelectedData(data[index]);
  };

  const getPrice = () => {
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/custom-price`,
    })
      .then(function (response) {
        console.log(response.data);
        let temp = response.data.data.map((val: any) => {
          return {
            hour: val.hour,
            price: val.price,
            discount: `${val.discount} %`,
            finalPrice: val.finalPrice,
            expiry: `${val.expiry.value} ${val.expiry.duration}`,
            _id: val._id,
          };
        });
        setdata(temp);
        setSelectedData(temp[3]);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const getFixedPrice = () => {
    setLoading(true);
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/stripe-price`,
    })
      .then(function (response) {
        console.log(response.data);
        let temp = response.data.data.filter(
          (val: any) => val.type === "HOURLY",
        );
        setFixedData(
          temp.map((val: any) => ({
            hour: val.hours,
            price: val.price,
            description: val.description,
            priceId: val.priceId,
            discount: val.discount,
          })),
        );
        setLoading(false);
        // console.log(temp, "dfdgdfgdfg");
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
      });
  };

  useEffect(() => {
    getPrice();
    getFixedPrice();
  }, []);

  // console.log(fixedData);

  return (
    <>
      <div className={styles.populerHeading}>
        <h3>Popular Plans</h3>
      </div>
      <div className={styles.pricingSection}>
        <div className={styles.cardsContainer}>
          {loading ? (
            <PricingSkeleton />
          ) : (
            fixedData?.map((plan: any, index: number) => (
              <div
                key={index}
                className={`${styles.card} ${
                  selectCard === plan.price ? styles.popular : ""
                }`}
                onClick={() => setSelectedCard(plan.price)}
              >
                {/* {plan.isPopular && (
              <div>
                <button className={styles.popularTag}>Popular</button>
              </div>
            )} */}

                <div className={styles.priceContainer}>
                  <div className={styles.discountTag}>
                    <div>
                      <p>
                        {/* 16% off */}
                        {plan.discount}% off
                      </p>
                    </div>
                  </div>
                  <div className={styles.discountImg}>
                    <img src="/pricings/discountbg.png" alt="" />
                  </div>
                  <div>
                    <span className={styles.currency}>$</span>
                    <span className={styles.price}>{plan.price}</span>
                    <span className={styles.period}>/ Hourly</span>
                  </div>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardHours}>
                    <div className={styles.hours}>{plan.hour} Hours</div>
                    <p className={styles.description}>{plan.description}</p>
                  </div>
                  <button
                    className={`${styles.button} ${
                      selectCard === plan.price ? styles.buttonDark : ""
                    }`}
                    onClick={() => {
                      const token = localStorage.getItem("auth-token");
                      const isLoggedIn = Cookies.get("isLoggedIn") || "false";
                      // console.log(isLoggedIn, "isLoggedIn");

                      if (isLoggedIn !== "true") {
                        setIsLogin(true); // Show login prompt or redirect to login
                        return;
                      } else {
                        setCheckoutData(plan);
                        navigate(`/checkout?id=${plan.priceId}`);
                      }
                    }}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {selectedData && (
          <div className={styles.calculator}>
            <h3>The more hours you choose, the less you pay</h3>
            <div className={styles.calculatorContent}>
              <div className={styles.inputGroup}>
                <label className={styles.lbl}>Customize Your Hours</label>
                <div>
                  <input
                    type="range"
                    min="0"
                    max={data.length - 1}
                    value={selectedIndex}
                    onChange={handleChange}
                    className={styles.slider}
                    step="1"
                    style={{
                      background: `linear-gradient(
                to right,
                black ${(selectedIndex / (data.length - 1)) * 100}%,
                #e5e7eb ${(selectedIndex / (data.length - 1)) * 100}%
              )`,
                    }}
                  />
                </div>
                <p className={styles.lbl1}>{selectedData.hour} hours</p>
              </div>
              <div className={styles.rate}>
                <div
                  className={styles.rateGroup}
                  style={{ marginBottom: "20px" }}
                >
                  <div>
                    <span className={styles.lbl2}>Expiry</span>
                    <span className={styles.newTtl}>{selectedData.expiry}</span>
                  </div>
                  <div>
                    <span className={styles.lbl2}>Per Hour Rate</span>
                    <span className={styles.newTtl}>
                      $ {selectedData.price}
                    </span>
                  </div>
                </div>
                <div className={styles.totalGroup}>
                  <div>
                    <span className={styles.lbl2}>Exclusive Discount</span>
                    <span className={styles.newTtl}>
                      {selectedData.discount}
                    </span>
                  </div>
                  <div>
                    <span className={styles.lbl2}>Discounted Price</span>
                    <span className={styles.newTtl}>
                      $ {selectedData.finalPrice}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <p className={styles.note}>
                  Ready to race ahead? <b>Lock in your plan today</b>
                </p>
                <button
                  className={styles.button}
                  onClick={() => {
                    const token = localStorage.getItem("auth-token");
                    const isLoggedIn = Cookies.get("isLoggedIn");

                    if (!token && isLoggedIn !== "true") {
                      setIsLogin(true); // Show login prompt or redirect to login
                      return;
                    } else {
                      setCheckoutData(selectedData);
                      navigate(`/checkout?id=${selectedData._id}&name=custom`);
                    }
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!,
        )}
    </>
  );
};

export default NewPrice;
