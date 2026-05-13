import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import styles from "./CheckoutForm.module.scss";
import { countries } from "../../utils/country";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { usePromptContext } from "../../context/Context";
import { useNavigate, useSearchParams } from "@remix-run/react";

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  companyName: Yup.string(),
  country: Yup.string().required("Country is required"),
  streetAddress: Yup.string().required("Street address is required"),
  apartment: Yup.string(),
  city: Yup.string().required("City is required"),
  state: Yup.string(),
  pinCode: Yup.string().required("PIN code is required"),
  phone: Yup.string().required("Phone number is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

const CheckoutForm = () => {
  // const router = useRouter();
  // const id = router.query.id;
  // const name = router.query.name;
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const name = searchParams.get("name");
  const navigate = useNavigate();
  const { checkoutData } = usePromptContext();
  // console.log("checkoutData", checkoutData);
  const [initialValues, setInitialValues] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    country: "",
    streetAddress: "",
    apartment: "",
    city: "",
    state: "",
    pinCode: "",
    phone: "",
    email: "",
  });

  // Load saved form data from localStorage when component mounts
  useEffect(() => {
    const savedFormData = localStorage.getItem("checkoutFormData");
    if (savedFormData) {
      setInitialValues(JSON.parse(savedFormData));
    }
  }, []);

  const checkout = (values: any) => {
    // Save form data to localStorage before submission
    localStorage.setItem("checkoutFormData", JSON.stringify(values));

    if (!id) {
      return;
    }

    if (name) {
      let payload = {
        ...values,
        custom_price: id,
      };
      axios({
        method: "post",
        url: `${process.env.VITE_BASE_URL}/payment/custom`,
        data: payload,
      })
        .then((res) => {
          console.log("data which get from log in", res.data);
          // Clear localStorage after successful submission if needed
          // localStorage.removeItem('checkoutFormData');
          navigate(res.data.url);
        })
        .catch((error: any) => {
          console.log(error);
          toast.error(error.response.data.message || "Something went wrong");
        });
    } else {
      let payload = {
        ...values,
        priceId: id,
      };
      axios({
        method: "post",
        url: `${process.env.VITE_BASE_URL}/payment`,
        data: payload,
      })
        .then((res) => {
          console.log("data which get from log in", res.data);
          // Clear localStorage after successful submission if needed
          // localStorage.removeItem('checkoutFormData');
          navigate(res.data.url);
        })
        .catch((error: any) => {
          console.log(error);
          toast.error(error.response.data.message || "Something went wrong");
        });
    }
  };

  // Save form data to localStorage whenever values change
  const handleFormChange = (values: any) => {
    localStorage.setItem("checkoutFormData", JSON.stringify(values));
  };

  return (
    <div className={styles.checkoutContainer}>
      <h1>CHECKOUT</h1>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={checkout}
        enableReinitialize={true}
      >
        {(formik) => (
          <Form
            onChange={() => handleFormChange(formik.values)}
            className={styles.form}
          >
            <h2>Billing Details</h2>

            <div className={styles.nameGroup}>
              <div className={styles.formGroup}>
                <label htmlFor="firstName">First name</label>
                <Field
                  id="firstName"
                  name="firstName"
                  placeholder="Enter first name..."
                  className={
                    formik.errors.firstName && formik.touched.firstName
                      ? styles.errorInput
                      : ""
                  }
                />
                {formik.errors.firstName && formik.touched.firstName && (
                  <div className={styles.errorText}>
                    {formik.errors.firstName}
                  </div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="lastName">Last name</label>
                <Field
                  id="lastName"
                  name="lastName"
                  placeholder="Enter last name..."
                  className={
                    formik.errors.lastName && formik.touched.lastName
                      ? styles.errorInput
                      : ""
                  }
                />
                {formik.errors.lastName && formik.touched.lastName && (
                  <div className={styles.errorText}>
                    {formik.errors.lastName}
                  </div>
                )}
              </div>
            </div>

            {/* Rest of the form fields remain the same */}
            <div className={styles.formGroup}>
              <label htmlFor="companyName">Company Name (optional)</label>
              <Field
                id="companyName"
                name="companyName"
                placeholder="Enter company name..."
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="country">Country / Region</label>
              <Field
                as="select"
                id="country"
                name="country"
                className={
                  formik.errors.country && formik.touched.country
                    ? styles.errorInput
                    : ""
                }
              >
                <option value="">Select your country</option>
                {countries.map((country) => (
                  <option key={country.code} value={country.name}>
                    {country.name}
                  </option>
                ))}
              </Field>
              {formik.errors.country && formik.touched.country && (
                <div className={styles.errorText}>{formik.errors.country}</div>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="streetAddress">Street address</label>
              <Field
                id="streetAddress"
                name="streetAddress"
                placeholder="House number and street name"
                className={
                  formik.errors.streetAddress && formik.touched.streetAddress
                    ? styles.errorInput
                    : ""
                }
              />
              {formik.errors.streetAddress && formik.touched.streetAddress && (
                <div className={styles.errorText}>
                  {formik.errors.streetAddress}
                </div>
              )}
            </div>

            <div className={styles.formGroup}>
              <Field
                id="apartment"
                name="apartment"
                placeholder="Apartment, suite, unit, etc. (optional)"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="city">Town / City</label>
              <Field
                id="city"
                name="city"
                placeholder="Enter city..."
                className={
                  formik.errors.city && formik.touched.city
                    ? styles.errorInput
                    : ""
                }
              />
              {formik.errors.city && formik.touched.city && (
                <div className={styles.errorText}>{formik.errors.city}</div>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="state">State</label>
              <Field
                id="state"
                name="state"
                placeholder="Enter State"
                className={
                  formik.errors.state && formik.touched.state
                    ? styles.errorInput
                    : ""
                }
              />
              {formik.errors.state && formik.touched.state && (
                <div className={styles.errorText}>{formik.errors.state}</div>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="pinCode">PIN Code</label>
              <Field
                id="pinCode"
                name="pinCode"
                placeholder="Enter PIN code..."
                className={
                  formik.errors.pinCode && formik.touched.pinCode
                    ? styles.errorInput
                    : ""
                }
              />
              {formik.errors.pinCode && formik.touched.pinCode && (
                <div className={styles.errorText}>{formik.errors.pinCode}</div>
              )}
            </div>

            <div className={styles.contactGroup}>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone</label>
                <Field
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number..."
                  className={
                    formik.errors.phone && formik.touched.phone
                      ? styles.errorInput
                      : ""
                  }
                />
                {formik.errors.phone && formik.touched.phone && (
                  <div className={styles.errorText}>{formik.errors.phone}</div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter email address..."
                  className={
                    formik.errors.email && formik.touched.email
                      ? styles.errorInput
                      : ""
                  }
                />
                {formik.errors.email && formik.touched.email && (
                  <div className={styles.errorText}>{formik.errors.email}</div>
                )}
              </div>
            </div>

            <button type="submit" className={styles.submitButton}>
              Proceed to Checkout
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CheckoutForm;
