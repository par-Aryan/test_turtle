import React, { useState } from "react";
import styles from "./ComingSoon.module.scss";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import axios from "axios";
import Link from "next/link";

const ComingSoon = () => {
  const [subscribed, setSubscribed] = useState(false);

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email address"
      )
      .required("Email is required"),
  });
  setTimeout(() => {
    setSubscribed(false);
  }, 4000);
  return (
    <>
      <div className={styles.mainCon}>
        <div className={styles.subCon}>
          <img
            className={styles.subConImg}
            src="/logo.svg"
            alt="10turtle – Best Website Design & Development Company In UAE"
          />

          <h1 className={styles.title}>Coming Soon</h1>
          <p className={styles.des}>
            We’re working on something extraordinary to elevate your brand. Get
            ready for the <span>10 Turtle</span> experience!
          </p>

          <Formik
            initialValues={{ email: "" }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting, resetForm }) => {
              axios({
                method: "post",
                url: `${process.env.NEXT_PUBLIC_REACT_APP_BASE_URL}/user/createSubscribe`,
                data: { email: values.email },
              })
                .then((res) => {
                  setSubmitting(false);
                  setSubscribed(true);
                  resetForm();
                })
                .catch((error: any) => {
                  setSubmitting(false);
                  setSubscribed(true);
                  resetForm();
                });
            }}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form>
                <div>
                  {subscribed ? (
                    <div className={styles.subscribedMessage}>
                      <h4>Thanks for Subscribing!</h4>
                    </div>
                  ) : (
                    <div className={styles.subscribeMail}>
                      <Field
                        className={styles.emailInput}
                        type="text"
                        name="email"
                        placeholder="Enter Your Email"
                      />
                      <button
                        type="submit"
                        className={styles.subscribeBtn}
                        disabled={isSubmitting || subscribed}
                        style={{
                          display: "flex",
                          gap: "5px",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {isSubmitting ? "Notify..." : "Notify Me"}
                      </button>
                    </div>
                  )}
                  {errors.email && touched.email ? (
                    <div className={styles.errorMsg}>{errors.email}</div>
                  ) : null}
                </div>
              </Form>
            )}
          </Formik>
        </div>
        <div className={styles.iconDiv}>
          <Link href="https://www.instagram.com/10turtle_/">
            <img src="/icon1/insta.png" alt="10turtle" />
          </Link>
          <Link href="https://www.facebook.com/profile.php?viewas=100000686899395&id=61570877218481">
            <img src="/icon1/facebook.png" alt="10turtle" />
          </Link>
          <Link href="https://x.com/10Turtle_com">
            <img src="/icon1/twitter.png" alt="10turtle" />
          </Link>
        </div>
      </div>
    </>
  );
};

export default ComingSoon;
