import React, { useRef, useEffect } from "react";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { IoCloseOutline } from "react-icons/io5";
import { useFetcher } from "@remix-run/react";
import toast from "react-hot-toast";
import styles from "./MessageModal.module.scss";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  projectDetails: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  projectDetails: "",
};

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  projectDetails: Yup.string().required("Project details are required"),
});

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
  serviceId?: string;
}

const MessageModal: React.FC<MessageModalProps> = ({
  isOpen,
  onClose,
  serviceName,
  serviceId,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const formikRef = useRef<any>(null);
  const fetcher = useFetcher<any>();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, [onClose]);

  // Handle Fetcher Response
  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data) {
      console.log("Fetcher Response (SSR):", fetcher.data);
      if (fetcher.data.message?.toLowerCase().includes("success")) {
        toast.success(fetcher.data.message);
        formikRef.current?.resetForm(); // Explicitly clear fields
        onClose();
      } else if (fetcher.data.message) {
        toast.error(fetcher.data.message);
      }
    }
  }, [fetcher.state, fetcher.data, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>,
  ) => {
    try {
      const payload = {
        name: values.name,
        email: values.email,
        phone: values.phone ? values.phone.toString() : "",
        projectdetail: values.projectDetails,
      };

      console.log("Submitting form via SSR with payload:", payload);

      // Submit to our resource route
      fetcher.submit(payload, {
        method: "POST",
        action: "/api/send-mail",
        encType: "application/json",
      });
    } catch (error: any) {
      console.error("Error initiating SSR submission:", error);
      toast.error("Failed to initiate request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.popup}>
      <div className={styles.popupContainer}>
        <div className={styles.popupContent} ref={menuRef}>
          <div className={styles.popupHeader}>
            <h2>Message Turtle</h2>
            <div className={styles.closeButton} onClick={onClose}>
              <IoCloseOutline />
            </div>
          </div>

          <Formik
            innerRef={formikRef}
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, setFieldValue, values }) => (
              <Form className={styles.form}>
                <div className={styles.inputWrapper}>
                  <p>
                    Name<span className={styles.required}>*</span>
                  </p>
                  <Field
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    className={`${styles.input} ${
                      errors.name && touched.name ? styles.error : ""
                    }`}
                  />
                  {errors.name && touched.name && (
                    <div className={styles.errMes}>{errors.name}</div>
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
                  <p>
                    Phone Number<span className={styles.required}>*</span>
                  </p>
                  <PhoneInput
                    international
                    defaultCountry="US"
                    value={values.phone}
                    onChange={(value) => setFieldValue("phone", value || "")}
                    placeholder="Enter your phone number"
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
                    Project Details<span className={styles.required}>*</span>
                  </p>
                  <Field
                    as="textarea"
                    name="projectDetails"
                    placeholder="Describe your project"
                    className={`${styles.textarea} ${
                      errors.projectDetails && touched.projectDetails
                        ? styles.error
                        : ""
                    }`}
                  />
                  {errors.projectDetails && touched.projectDetails && (
                    <div className={styles.errMes}>{errors.projectDetails}</div>
                  )}
                </div>

                <div className={styles.disclaimerWrapper}>
                  <p className={styles.beforeSubmit}>
                    <strong>Before you hit submit</strong>: To make sure we can
                    actually get back to you, please provide a valid email
                    address and phone number. Without these, your inquiry won't
                    reach us.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={fetcher.state === "submitting"}
                  className={styles.submitButton}
                >
                  {fetcher.state === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                </button>

                <p className={styles.agreementText}>
                  By submitting this form, you agree to be contacted by the
                  10turtle team regarding your project. We don't spam just one
                  focused conversation to understand your needs and share how we
                  can help.
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default MessageModal;
