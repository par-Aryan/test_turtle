import React, { useState, useRef, useEffect } from "react";
import styles from "../Pricing/Pricing.module.scss";
import Faqs from "../Faq/Faq";
import Testimonial from "./Testimonial/Testimonial";
import NewPrice from "./NewPrice/NewPrice";
import axios from "axios";
import { createPortal } from "react-dom";
import Login from "../Login/Login";
import TrialSection from "./TrialSection/TrialSection";
import FixedPrice from "./FixedPrice/FixedPrice";
import ClientSlider from "components/HomePageNew/ClientSlider/ClientSlider";

function ClientOnly({ children, fallback = null }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? children : fallback;
}

const Pricing = () => {
  const [isStandard, setIsStandard] = useState(true);
  const [isStandards, setIsStandards] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState("Monthly");
  const [fixedData, setFixedData] = useState<any>([]);
  const [isLogin, setIsLogin] = useState(false);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const pricingPlans = {
    premium: {
      name: "Premiun",
      plans: [
        {
          id: 1,
          planName: "Daily",
          amount: "$249",
          period: "/ Daily",
          features: [
            "Two request at a time",
            "Average 48 hour delivery",
            "Unlimited brands",
            "Webflow development",
            "Unlimited stock photos",
            "Unlimited users",
            "Pause or cancel anytime",
          ],
        },
        {
          id: 2,
          planName: "Weekly",
          amount: "$1199",
          period: "/ Week",
          features: [
            "Two request at a time",
            "Average 48 hour delivery",
            "Unlimited brands",
            "Webflow development",
            "Unlimited stock photos",
            "Unlimited users",
            "Pause or cancel anytime",
          ],
        },
        {
          id: 3,
          planName: "Monthly",
          amount: "$3899",
          period: "/ Month",
          features: [
            "Two request at a time",
            "Average 48 hour delivery",
            "Unlimited brands",
            "Webflow development",
            "Unlimited stock photos",
            "Unlimited users",
            "Pause or cancel anytime",
          ],
        },
      ],
    },
    standard: {
      name: "Standard",
      plans: [
        {
          id: 1,
          planName: "Daily",
          amount: "$149",
          period: "/ Daily",
          features: [
            "One request at a time",
            "Average 48 hour delivery",
            "Unlimited brands",
            "Webflow development",
            "Unlimited stock photos",
            "Unlimited users",
            "Pause or cancel anytime",
          ],
        },
        {
          id: 2,
          planName: "Weekly",
          amount: "$699",
          period: "/ Week",
          features: [
            "One request at a time",
            "Average 48 hour delivery",
            "Unlimited brands",
            "Webflow development",
            "Unlimited stock photos",
            "Unlimited users",
            "Pause or cancel anytime",
          ],
        },
        {
          id: 3,
          planName: "Monthly",
          amount: "$1990",
          period: "/ Month",
          features: [
            "One request at a time",
            "Average 48 hour delivery",
            "Unlimited brands",
            "Webflow development",
            "Unlimited stock photos",
            "Unlimited users",
            "Pause or cancel anytime",
          ],
        },
      ],
    },
  };

  const getFixedPrice = () => {
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/stripe-price`,
    })
      .then(function (response) {
        console.log(response.data);
        let temp = response.data.data.filter(
          (val: any) => val.type === "FIXED",
        );

        let final = temp.map((val: any, i: number) => ({
          id: i + 1, // Since you didn't specify how to generate an ID, I've set it as a static value.
          planName: val.name,
          priceId: val.priceId,
          amount: val.amount,
          period: `/${val.period}`,
          features: val.features.split(", ").map((val: any) => val.trim()),
          sequence: val.sequence,
        }));

        let final1 = {
          standard: {
            name: "Standard",
            plans: final,
          },
        };
        setFixedData(final1);
        // console.log(temp, "dfdgdfgdfg");
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  useEffect(() => {
    getFixedPrice();
  }, []);

  const selectedPlans: any = isStandard
    ? fixedData?.standard
    : fixedData?.premium;

  // console.log(fixedData);

  return (
    <>
      {/* <h1 style={{ display: "none" }}>10turtle pricing</h1> */}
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

            {/* <div className={styles.priceToggleDiv}>
              <div className={styles.pricetextDiv}>
                <p className={`${isStandards ? styles.activeText : ""}`}>
                  Hourly
                </p>
              </div>

              <button
                onClick={() => setIsStandards(!isStandards)}
                className={`${styles.toggleButton}`}
              >
                <span
                  className={styles.toggleKnob}
                  style={{
                    transform: isStandards
                      ? "translateX(0)"
                      : "translateX(20px)",
                  }}
                />
              </button>

              <div className={styles.pricetextDiv}>
                <p className={`${!isStandards ? styles.activeText : ""}`}>
                  Fixed
                </p>
              </div>
            </div> */}
            <ClientOnly>
              {!isStandards ? (
                <NewPrice />
              ) : (
                // <div className={styles.cardSectionDiv}>
                //   <div className={styles.priceCardDiv}>
                //     {selectedPlans?.plans?.map((plan: any) => (
                //       <div
                //         className={`${styles.priceCard} ${
                //           plan.planName.includes(selectedPlan)
                //             ? styles.selectedCard
                //             : ""
                //         }`}
                //         key={plan.id}
                //         onClick={() => setSelectedPlan(plan?.planName)}
                //       >
                //         <div className={styles.getStartedDiv}>
                //           <div className={styles.planDiv}>
                //             <h3>{plan.planName}</h3>
                //           </div>
                //           <div className={styles.planAmount}>
                //             <h3>{plan.amount}</h3>
                //             <span>{plan.period}</span>
                //           </div>
                //           <div className={styles.getStartBtnDiv}>
                //             {/* <Link href="mailto:hey@10turtle.com"> */}
                //             <button
                //               className={` ${
                //                 plan.planName.includes(selectedPlan)
                //                   ? styles.selectedBtn
                //                   : ""
                //               }`}
                //               onClick={() => {
                //                const token = localStorage.getItem("auth-token");
                // const isLoggedIn = Cookies.get("isLoggedIn");

                // if (!token && isLoggedIn !== "true") {
                //   setIsLogin(true); // Show login prompt or redirect to login
                //   return;
                // } else {
                //                   router.push(`/checkout?id=${plan.priceId}`);
                //                 }
                //               }}
                //             >
                //               Get Started
                //             </button>
                //             {/* </Link> */}
                //           </div>
                //         </div>
                //         <div className={styles.servicesDiv}>
                //           <div className={styles.servicesDtlDiv}>
                //             {plan.features
                //               .slice(0, Math.ceil(plan.features.length / 2))
                //               .map((feature: any, index: number) => (
                //                 <div className={styles.indServices} key={index}>
                //                   <img
                //                     src="/icons/pricecheck.svg"
                //                     alt="checklogo"
                //                   />
                //                   <p>{feature}</p>
                //                 </div>
                //               ))}
                //           </div>
                //           <div className={styles.servicesDtlDiv}>
                //             {plan.features
                //               .slice(Math.ceil(plan.features.length / 2))
                //               .map((feature: any, index: number) => (
                //                 <div
                //                   className={styles.indServices}
                //                   key={index + plan.features.length / 2}
                //                 >
                //                   <img
                //                     src="/icons/pricecheck.svg"
                //                     alt="checklogo"
                //                   />
                //                   <p>{feature}</p>
                //                 </div>
                //               ))}
                //           </div>
                //         </div>
                //       </div>
                //     ))}
                //   </div>

                //   <div className={styles.bookCallDiv}>
                //     <div className={styles.bookCallTop}>
                //       <div className={styles.bookCallImg}>
                //         <img src="/icons/bookcall.svg" alt="bookcalllogo" />
                //       </div>
                //       <h3>Book a 10-min intro call</h3>
                //       <p>
                //         Learn more about how 10turtle works and how it can help
                //         you.
                //       </p>

                //       <Link href="https://calendly.com/10turtle-com/30min?month=2024-12">
                //         <button className={styles.scheduleBtn}>
                //           <span>Schedule now</span>
                //           <div className={styles.scheduleLogo}>
                //             <img src="/icons/phone.svg" alt="Schedule icon" />
                //           </div>
                //         </button>
                //       </Link>
                //     </div>
                //     <div className={styles.bookCallBottom}>
                //       <h3>Hello 10turtle</h3>
                //       <p>For Customised</p>

                //       <div className={styles.SocialsDiv}>
                //         <Link href="https://wa.me/+916352275847">
                //           <button className={styles.socialBtn}>
                //             <div className={styles.Socialsinfo}>
                //               <div className={styles.socialLogo}>
                //                 <span>Whatsapp</span>
                //                 <img src="/icons/message.svg" />
                //               </div>
                //               <p>+91 6352275847</p>
                //             </div>
                //             <div className={styles.socialArrowDiv}>
                //               <img src="/icons/arrow-1.svg" alt="svg" />
                //             </div>
                //           </button>
                //         </Link>

                //         <Link href="mailto:hey@10turtle.com">
                //           <button className={styles.socialBtn}>
                //             <div className={styles.Socialsinfo}>
                //               <div className={styles.socialLogo}>
                //                 <span>Emails</span>
                //                 <img src="/icons/mail.svg" />
                //               </div>
                //               <p>hey@10turtle.com</p>
                //             </div>
                //             <div className={styles.socialArrowDiv}>
                //               <img src="/icons/arrow-1.svg" alt="svg" />
                //             </div>
                //           </button>
                //         </Link>
                //       </div>
                //     </div>
                //   </div>
                // </div>
                <FixedPrice selectedPlans={selectedPlans} />
              )}
              {/* <TrialSection /> */}
              {/* <Testimonial /> */}
              <ClientSlider />
            </ClientOnly>

            <div className={styles.questionSectionDiv}>
              <div className={styles.questionSectionHeading}>
                <span>Frequently Asked Questions</span>
              </div>
              <Faqs />
            </div>
          </div>
        </div>
      </div>
      {isLogin &&
        createPortal(
          <Login setIsLogin={setIsLogin} isLogin={isLogin} />,
          document.getElementById("modals")!,
        )}
    </>
  );
};

export default Pricing;
