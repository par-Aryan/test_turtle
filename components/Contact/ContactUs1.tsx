import React, { useCallback, useState, useEffect } from "react";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import styles from "./ContactUsOld.module.scss";
import Nextstep from "./Nextstep";
import { Link, useNavigate } from "@remix-run/react";
import Cookies from "js-cookie";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  projectType: string;
  referralSource: string;
  agreeToSms: boolean;
}

const initialValues: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
  projectType: "",
  referralSource: "",
  agreeToSms: false,
};

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  // phone: Yup.string().required("Phone is required"),
  message: Yup.string().required("Message is required"),
  projectType: Yup.string().required("Project type is required"),
  referralSource: Yup.string().required("This field is required"),
  agreeToSms: Yup.boolean().oneOf(
    [true],
    "You must agree to receive promotional SMS messages."
  ),
});

// Declare gtag function for TypeScript
declare global {
  interface Window {
    gtag?: (command: string, action: string, params: any) => void;
  }
}

const ContactUs1 = () => {
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const navigate = useNavigate();

  // Add the conversion tracking script on component mount
  useEffect(() => {
    // Add the gtag_report_conversion function to window
    (window as any).gtag_report_conversion = function (url?: string) {
      const callback = function () {
        if (typeof url != "undefined") {
          window.location.href = url;
        }
      };

      if (window.gtag) {
        window.gtag("event", "conversion", {
          send_to: "AW-16541151408/KeUDCNTfxbkbELDht889",
          event_callback: callback,
        });
      }
      return false;
    };
  }, []);

  // Handle phone link click with conversion tracking
  const handlePhoneClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    phoneNumber: string
  ) => {
    e.preventDefault();
    const url = `tel:${phoneNumber}`;

    if ((window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion(url);
    } else {
      window.location.href = url;
    }
  };

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting, resetForm }: FormikHelpers<FormValues>
  ) => {
    try {
      setSubmitError("");
      const payload = {
        email: values.email,
        firstName: values.firstName,
        lastName: values.lastName,
        phnNumber: values.phone.toString(),
        projectType: values.projectType,
        hearAboutUs: values.referralSource,
        message: values.message,
        agreeToSms: values.agreeToSms,
      };

      const response = await fetch(`${process.env.VITE_BASE_URL}/contactUs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      const data = await response.json();
      console.log("Success:", data);

      setSubmitSuccess(true);
      resetForm();
      navigate("/thank-you");

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error("Error:", error);
      setSubmitSuccess(false);
      setSubmitError("Failed to submit form. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const getOrGenerateUUID = () => {
    let uuid: any = localStorage.getItem("guest-uuid");

    if (!uuid) {
      uuid = Cookies.get("guest-uuid");
    }

    if (!uuid) {
      uuid = uuidv4();
      localStorage.setItem("guest-uuid", uuid);
      Cookies.set("guest-uuid", uuid, { expires: 365 });
    }

    return uuid;
  };

  const createChatRoom = async () => {
    try {
      const token = localStorage.getItem("auth-token");
      const guestUUID = getOrGenerateUUID();

      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/chatRoom/guest`,
        {
          deviceId: guestUUID,
        },
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );
      let chatRoomId = response.data.data._id;
      navigate(`/supportchat?id=${chatRoomId}`);
    } catch (error) {
      console.error("Error fetching chatRoomId:", error);
    }
  };

  return (
    <>
      <div className={styles.contactMainDiv}>
        <div className={styles.contactContainer}>
          <div className={styles.contactSubDiv}>
            <div className={styles.contactLeftDiv}>
              <div className={styles.leftVideo}>
                <img src="/10turtleLogo.svg" alt="10turtle" />
              </div>

              <div className={styles.border}></div>
              <div className={styles.mainprojectDiv}>
                <h4>Project inquiries</h4>
                <Link to="mailto:hey@10turtle.com">
                  <div className={styles.subprojectDiv}>
                    <img src="/images/mail.png" alt="10turtle" />
                    <p>hey@10turtle.com</p>
                  </div>
                </Link>
                <a
                  href="tel:+14433039527"
                  onClick={(e) => handlePhoneClick(e, "+14433039527")}
                >
                  <div className={styles.subprojectDiv}>
                    <img src="/images/phone.png" alt="10turtle" />
                    <p>+1 (443) 303-9527</p>
                  </div>
                </a>
                <Link to="https://wa.me/+916352275847" target="_blank">
                  <div className={styles.subprojectDiv}>
                    <img src="/images/phone.png" alt="10turtle" />
                    <p>+91 63522 75847</p>
                  </div>
                </Link>
                <Link to="/career">
                  <h4 className={styles.careerInquiries}>Career inquiries</h4>
                </Link>
                <Link to="mailto:hr@10turtle.com">
                  <div className={styles.subprojectDiv}>
                    <img src="/images/mail.png" alt="10turtle" />
                    <p>hr@10turtle.com</p>
                  </div>
                </Link>
                <Link to="https://wa.me/+919106428617" target="_blank">
                  <div className={styles.subprojectDiv}>
                    <img src="/images/phone.png" alt="10turtle" />
                    <p>+91 91064 28617</p>
                  </div>
                </Link>
              </div>
              <div className={styles.mainBtn}>
                <Link to="/schedulecall">
                  <button className={styles.btnCall}>
                    Book Free Consultation Call
                  </button>
                </Link>
                <button className={styles.btnChat} onClick={createChatRoom}>
                  Direct Chat to Executive
                </button>
              </div>
            </div>

            <div className={styles.contactRightDiv}>
              <div className={styles.conheading}>
                <h1>Let's Connect on Your Ideas to Build Your Brand</h1>
                <p>
                  Let's start the conversation—share a bit about your project,
                  and we'll reply with insights within a day.
                </p>
              </div>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, errors, touched, setFieldValue, values }) => (
                  <Form className={styles.form}>
                    <div className={styles.formGrid}>
                      <div className={styles.inputWrapper}>
                        <p>
                          First Name<span className={styles.required}>*</span>
                        </p>
                        <Field
                          type="text"
                          name="firstName"
                          placeholder="Enter your first name"
                          className={`${styles.input} ${
                            errors.firstName && touched.firstName
                              ? styles.error
                              : ""
                          }`}
                        />
                        {errors.firstName && touched.firstName && (
                          <div className={styles.errMes}>
                            {errors.firstName}
                          </div>
                        )}
                      </div>
                      <div className={styles.inputWrapper}>
                        <p>
                          Last Name<span className={styles.required}>*</span>
                        </p>
                        <Field
                          type="text"
                          name="lastName"
                          placeholder="Enter your last name"
                          className={`${styles.input} ${
                            errors.lastName && touched.lastName
                              ? styles.error
                              : ""
                          }`}
                        />
                        {errors.lastName && touched.lastName && (
                          <div className={styles.errMes}>{errors.lastName}</div>
                        )}
                      </div>
                      <div className={styles.inputWrapper}>
                        <p>
                          Email<span className={styles.required}>*</span>
                        </p>
                        <Field
                          type="email"
                          name="email"
                          placeholder="Enter your email"
                          className={`${styles.input} ${
                            errors.email && touched.email ? styles.error : ""
                          }`}
                        />
                        {errors.email && touched.email && (
                          <div className={styles.errMes}>{errors.email}</div>
                        )}
                      </div>
                      <div className={styles.inputWrapper}>
                        <p>Phone</p>
                        <PhoneInput
                          international
                          defaultCountry="US"
                          value={values.phone}
                          onChange={(value) =>
                            setFieldValue("phone", value || "")
                          }
                          placeholder="Enter your phone"
                          className={`${styles.phoneInput} ${
                            errors.phone && touched.phone ? styles.error : ""
                          }`}
                        />
                        {errors.phone && touched.phone && (
                          <div className={styles.errMes}>{errors.phone}</div>
                        )}
                      </div>
                      <div className={styles.inputWrapper}>
                        <p>
                          Project Type<span className={styles.required}>*</span>
                        </p>
                        <Field
                          as="select"
                          name="projectType"
                          className={`${styles.input} ${
                            errors.projectType && touched.projectType
                              ? styles.error
                              : ""
                          }`}
                        >
                          <option value="" disabled>
                            Select project type
                          </option>
                          <option value="Graphics">Graphics</option>
                          <option value="UI/UX">UI/UX</option>
                          <option value="Web Development">
                            Web Development
                          </option>
                          <option value="Mobile App">Mobile App</option>
                          <option value="E-commerce">E-commerce</option>
                          <option value="Other">Other</option>
                        </Field>
                        {errors.projectType && touched.projectType && (
                          <div className={styles.errMes}>
                            {errors.projectType}
                          </div>
                        )}
                      </div>
                      <div className={styles.inputWrapper}>
                        <p>
                          How did you hear about us?
                          <span className={styles.required}>*</span>
                        </p>
                        <Field
                          as="select"
                          name="referralSource"
                          className={`${styles.input} ${
                            errors.referralSource && touched.referralSource
                              ? styles.error
                              : ""
                          }`}
                        >
                          <option value="" disabled>
                            Select an option
                          </option>
                          <option value="Google">Google</option>
                          <option value="Social Media">Social Media</option>
                          <option value="Referral">Referral</option>
                          <option value="Advertisement">Advertisement</option>
                          <option value="Other">Other</option>
                        </Field>
                        {errors.referralSource && touched.referralSource && (
                          <div className={styles.errMes}>
                            {errors.referralSource}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={styles.textareaWrapper}>
                      <p>
                        Brief Project description
                        <span className={styles.required}>*</span>
                      </p>
                      <Field
                        as="textarea"
                        name="message"
                        placeholder="What's on your mind"
                        className={`${styles.textarea} ${
                          errors.message && touched.message ? styles.error : ""
                        }`}
                      />
                      {errors.message && touched.message && (
                        <div className={styles.errMes}>{errors.message}</div>
                      )}
                    </div>
                    {/* Checkbox for SMS agreement */}
                    <div className={styles.smsAgreementWrapper}>
                      <Field name="agreeToSms">
                        {({ field }: any) => (
                          <label className={styles.smsAgreementLabel}>
                            <input
                              type="checkbox"
                              {...field}
                              checked={field.value}
                              className={styles.smsAgreementCheckbox}
                            />
                            <span className={styles.smsAgreementText}>
                              I agree to receive promotional SMS messages,
                              including discounts, special offers, and updates,
                              from 10turtle. Message frequency varies. You may
                              opt-out by replying STOP or ask for more
                              information by replying HELP. Message &amp; data
                              rates may apply. Your information is protected per
                              our{" "}
                              <a
                                href="/privacy-policy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.smsAgreementLink}
                              >
                                privacy policy
                              </a>
                              , so you can learn how your data is used.*
                            </span>
                          </label>
                        )}
                      </Field>
                      {errors.agreeToSms && touched.agreeToSms && (
                        <div
                          className={
                            styles.errMes + " " + styles.smsAgreementError
                          }
                        >
                          {errors.agreeToSms}
                        </div>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={styles.submitButton}
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </Form>
                )}
              </Formik>
              {submitSuccess && (
                <p className={styles.succ}>
                  Your message has docked successfully at 10turtle. A member of
                  our team will respond to your inquiry shortly.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <Nextstep />
    </>
  );
};

export default ContactUs1;
