import React, { useState } from "react";
import styles from "./PricingFaq.module.scss";

const PricingFaq = () => {
  const [name, setName] = useState("");
  const [selectedId, setSelectedId] = useState();
  const [active, setActive] = useState(false);
  const [icon, setIcon] = useState("");

  const handleClick = (id: any) => {
    setSelectedId(id !== selectedId ? id : null);
    setIcon(id);
  };

  const aboutFaq = [
    {
      id: 1001,
      label: "What kind of design services can I get with 10turtle?",
      detail:
        "You can access a wide range of expert solutions, including branding, marketing materials, packaging, website design and development, interactive dashboards, and more—all through a simple subscription model.",
    },
    {
      id: 1002,
      label: "How does the subscription work, and is it flexible?",
      detail:
        "Instead of hiring a full design team, you subscribe to 10turtle’s services, where you can request design work as needed. This saves you time, effort, and hiring costs while ensuring consistent quality.",
    },
    {
      id: 1003,
      label: "Can I see examples of past work before subscribing?",
      detail:
        "Yes! You can explore the portfolio on the website to check out previous projects and get an idea of the design quality and style.",
    },
    {
      id: 1004,
      label: "How do I get started with my first project?",
      detail:
        "You can book a free call to discuss your design needs or subscribe directly to start submitting your requests right away.",
    },
    {
      id: 1005,
      label: "How fast will I receive my designs?",
      detail:
        "Turnaround times depend on the complexity of your request, but the goal is to deliver high-quality designs quickly and efficiently to keep your workflow smooth.",
    },
    {
      id: 1006,
      label: "What industries do you specialize in?",
      detail:
        "10turtle’s design services cater to a variety of industries, including startups, e-commerce, agencies, and businesses looking for professional branding and marketing materials.",
    },
    {
      id: 1007,
      label: "Are there different pricing plans to choose from?",
      detail:
        "Pricing plans may vary depending on your needs. It’s best to contact 10turtle for details on available packages and what fits your business requirements.",
    },
    {
      id: 1008,
      label: "What if I need revisions or changes to my designs?",
      detail:
        "You can request revisions until the final design meets your expectations, ensuring you get exactly what you need.",
    },
    {
      id: 1009,
      label: "How can I contact support if I have questions?",
      detail:
        "You can reach out through the website to book a call, submit an inquiry, or get direct assistance with your design requests.",
    },
    {
      id: 1010,
      label:
        "How is this different from hiring a freelance designer or an in-house team?",
      detail:
        "With 10turtle, you get high-quality designs without the hassle of hiring and managing freelancers or an in-house team. It’s a flexible, on-demand service that ensures fast delivery and professional results.",
    },
  ];
  return (
    <>
      <div className={styles.faqMainDiv}>
        <div className={styles.faqContainer}>
          <div className={styles.faqSubDiv}>
            <div className={styles.faqLeftDiv}>
              <h2>Frequently Asked Questions</h2>
              <img src="/images/faqLogo.png" alt="logo" />
            </div>

            <div className={styles.faqMain}>
              <div className={styles.faqContainer}>
                <div className={styles.faqSub}>
                  <div className={styles.faqscategorriesMain}>
                    <div className={styles.faqscategorries}>
                      {aboutFaq.map((val: any, i: number) => (
                        <div className={`${styles.faqsQuesMainDiv} `} key={i}>
                          {/* <div className={styles.faqsQuestionAndSymbolMainDiv}> */}
                          <div
                            className={styles.faqsQuestionAndSymbolDiv}
                            onClick={() => {
                              handleClick(val.id);
                              setActive(!active);
                              setName(val.label);
                            }}
                          >
                            <div className={styles.faqsQuestionDiv}>
                              <p className={`${styles.inactiveQuestion}`}>
                                {val.label}
                              </p>
                            </div>
                            <div>
                              <div className={styles.faqSymbolsDiv}>
                                <img
                                  src={"/pricing/rigth.png"}
                                  alt="faqarrow"
                                  className={`${styles.arrowImgDiv} ${
                                    selectedId === val.id
                                      ? styles.arrowImgDivRotate
                                      : ""
                                  } `}
                                />
                              </div>
                            </div>
                          </div>

                          <div
                            className={`${styles.faqsAnswerDiv} ${
                              selectedId === val.id
                                ? styles.faqsAnswerDivOpen
                                : ""
                            }`}
                          >
                            <p className={styles.faqsAnswer}>{val.detail}</p>
                          </div>
                          {/* </div> */}
                        </div>
                      ))}
                    </div>

                    {/* <div className={styles.sellButtonDiv}>
                <button>Sell all FAQs</button>
              </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingFaq;
