import React from "react";
import styles from "./GrowthPartnerForm.module.scss";
// import DatePicker from "react-datepicker";
const DatePicker = React.lazy(() => import("react-datepicker"));
import "react-datepicker/dist/react-datepicker.css";
import { Suspense, useCallback, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import toast, { Toaster } from "react-hot-toast";
import * as Yup from "yup";
import axios from "axios";
import { countries } from "utils/country";
// import Select from "react-select";
const Select = React.lazy(() => import("react-select"));
// import React from "react";

const initialValues = {
  imgUrl: "",
  imgID: "",
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  phone: "",
  dob: null,
  country: "",
  linkedin: "",
  industry: "",
  position: "",
  otp: "",
};

const formvalidationSchema = Yup.object().shape({
  imgUrl: Yup.string().required("Image is required"),
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  username: Yup.string().required("Username is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number must contain only numbers")
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must not exceed 15 digits"),
  dob: Yup.date()
    .nullable()
    .required("Date of birth is required")
    .max(new Date(), "Date of birth cannot be in the future"),
  country: Yup.string().required("Country is required"),
  linkedin: Yup.string()
    .url("Invalid URL format")
    .required("LinkedIn profile link is required"),
  industry: Yup.string().required("Industry is required"),
  position: Yup.string().required("Position is required"),
});

// Custom styles for react-select to match your design

const GrowthPartnerForm = () => {
  const [birthDate, setBirthDate] = useState(null);
  const [formSubmitted, setFromSubmitted] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState(true);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const getResponsiveSelectStyles = () => {
    const isMobile = window.innerWidth <= 768;
    const isSmallMobile = window.innerWidth <= 479;

    return {
      control: (provided: any, state: any) => ({
        ...provided,
        padding: isMobile
          ? isSmallMobile
            ? "6px 8px"
            : "8px 10px"
          : "10px 10px",
        borderRadius: "10px",
        border: "1px solid rgba(238, 238, 238, 0.1)",
        backgroundColor: "#fafafa",
        boxShadow: state.isFocused ? "0 0 0 1px #191919" : "none",
        minHeight: isMobile ? (isSmallMobile ? "44px" : "50px") : "58px",
        "&:hover": {
          border: "1px solid rgba(238, 238, 238, 0.3)",
        },
      }),
      placeholder: (provided: any) => ({
        ...provided,
        color: "#757575",
        fontFamily: '"Euclid Circular A"',
        fontSize: isMobile ? (isSmallMobile ? "14px" : "15px") : "16px",
        fontWeight: 400,
      }),
      singleValue: (provided: any) => ({
        ...provided,
        color: "#191919",
        fontFamily: '"Euclid Circular A"',
        fontSize: isMobile ? (isSmallMobile ? "14px" : "15px") : "16px",
        fontWeight: 400,
      }),
      valueContainer: (provided: any) => ({
        ...provided,
        padding: isMobile ? "0 8px" : "2px 8px",
      }),
      input: (provided: any) => ({
        ...provided,
        margin: "0px",
        padding: "0px",
      }),
      menu: (provided: any) => ({
        ...provided,
        borderRadius: "10px",
        marginTop: "4px",
        boxShadow: "0 4px 11px rgba(0, 0, 0, 0.1)",
        zIndex: 9999,
      }),
      menuList: (provided: any) => ({
        ...provided,
        maxHeight: isMobile ? "200px" : "300px",
        padding: "4px 0",
      }),
      option: (provided: any, state: any) => ({
        ...provided,
        padding: isMobile
          ? isSmallMobile
            ? "8px 12px"
            : "10px 16px"
          : "12px 20px",
        fontFamily: '"Euclid Circular A"',
        fontSize: isMobile ? (isSmallMobile ? "14px" : "15px") : "16px",
        backgroundColor: state.isSelected
          ? "#191919"
          : state.isFocused
          ? "#f5f5f5"
          : "white",
        color: state.isSelected ? "white" : "#191919",
        cursor: "pointer",
        "&:active": {
          backgroundColor: "#191919",
          color: "white",
        },
      }),
      dropdownIndicator: (provided: any) => ({
        ...provided,
        padding: isMobile ? "4px" : "8px",
        svg: {
          width: isMobile ? "16px" : "20px",
          height: isMobile ? "16px" : "20px",
        },
      }),
      clearIndicator: (provided: any) => ({
        ...provided,
        padding: isMobile ? "4px" : "8px",
        svg: {
          width: isMobile ? "16px" : "20px",
          height: isMobile ? "16px" : "20px",
        },
      }),
    };
  };
  const customSelectStyles = getResponsiveSelectStyles();

  const useDebounce = (callback: any, delay: any) => {
    const timeoutRef: any = useRef(null);

    return useCallback(
      (...args: any) => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
          callback(...args);
        }, delay);
      },
      [callback, delay]
    );
  };

  //  for image upload
  const handleImgFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: any
  ) => {
    // setBannerUploading(true);
    if (!event.target.files || event.target.files.length === 0) return;

    const file = event.target.files[0];
    const tkn = localStorage.getItem("auth-token");
    // console.log("tkn", tkn);

    if (!tkn) {
      console.error("No authentication token found");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/admin/image`,
        formData,
        {
          headers: {
            Authorization: `${tkn}`,
          },
        }
      );

      const imageData = response.data[0];
      setFieldValue("imgID", imageData._id);
      setFieldValue("imgUrl", imageData.imageURL);
      //   setBannerUploading(false);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Upload Error Details:", {
          status: error.response?.status,
          data: error.response?.data,
          headers: error.response?.headers,
        });
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  //   check username availability
  const checkUsernameAvailable = async (username: string) => {
    if (!username) {
      setIsCheckingUsername(false);
      return;
    }
    const tkn = localStorage.getItem("auth-token");

    try {
      const res = await axios.get(
        `${process.env.VITE_BASE_URL}/agent/uniqName?username=${username}`,
        {
          headers: {
            Authorization: `${tkn}`,
          },
        }
      );

      if (res.data.success) {
        toast.success("Username is available");
        setIsCheckingUsername(false);
        setUsernameAvailable(false);
      } else {
        setIsCheckingUsername(false);
        setUsernameAvailable(true);
        toast.error("Username is already taken");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Username Check Error Details:", {
          status: error.response?.status,
          data: error.response?.data,
          headers: error.response?.headers,
        });
        toast.error("Error checking username availability");
      } else {
        console.error("Unexpected error:", error);
        toast.error("Something went wrong while checking username");
      }
    }
  };

  const debouncedUsernameCheck = useDebounce(checkUsernameAvailable, 500);

  //  for otp sending
  const handleFormSubmit = async (values: any) => {
    if (usernameAvailable) {
      toast.error("Please choose a different username");
      return;
    }
    const tkn = localStorage.getItem("auth-token");

    console.log("yyyyyyyyyyyyyyy:", values);

    try {
      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/agent/otpSend`,
        values,
        {
          headers: {
            Authorization: `${tkn}`,
          },
        }
      );

      if (response.data.success === false) {
        setFromSubmitted(false);
        toast.error("Email already exists");
        return;
      }

      if (response.status === 200) {
        setFromSubmitted(true);
        toast.success("Otp send to your email");
        console.log("Form submitted successfully:", response.data);
      } else {
        setFromSubmitted(false);
        console.error("Form submission failed:", response.data);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error("Something went wrong");
        console.error("Submission Error Details:", {
          status: error.response?.status,
          data: error.response?.data,
          headers: error.response?.headers,
        });
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  //  for otp verify and create growth partner
  const handleOtpSubmit = async (values: any, resetForm: any) => {
    const tkn = localStorage.getItem("auth-token");

    try {
      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/agent/verifyOtp`,
        { email: values.email, otp: values.otp },
        {
          headers: {
            Authorization: `${tkn}`,
          },
        }
      );

      if (response.status === 200) {
        toast.success("Otp verified successfully");
        // create growth partner
        try {
          const res = await axios.post(
            `${process.env.VITE_BASE_URL}/agent/create`,
            {
              firstName: values.firstName,
              lastName: values.lastName,
              username: values.username,
              email: values.email,
              phoneNumber: values.phone,
              birthday: values.dob,
              country: values.country,
              linkedIn: values.linkedin,
              industry: values.industry,
              position: values.position,
              profileImage: values.imgID,
            },
            {
              headers: {
                Authorization: `${tkn}`,
              },
            }
          );

          console.log("xxxxxxxxxxxxxx", values);

          if (res.status === 200) {
            setFromSubmitted(false);
            toast.success("Growth Partner created successfully");
            resetForm();
          } else {
            setFromSubmitted(true);
            toast.error("Failed to create Growth Partner");
          }
        } catch (error) {
          if (axios.isAxiosError(error)) {
            console.error("Creation Error Details:", {
              status: error.response?.status,
              data: error.response?.data,
              headers: error.response?.headers,
            });
            toast.error("Failed to create Growth Partner");
          } else {
            console.error("Unexpected error:", error);
            toast.error("Something went wrong while creating Growth Partner");
          }
        }
        // console.log("Otp verified successfully:", response.data);
      }
    } catch (error: any) {
      toast.error("Invalid OTP", error.message);
      if (axios.isAxiosError(error)) {
        console.error("Upload Error Details:", {
          status: error.response?.status,
          data: error.response?.data,
          headers: error.response?.headers,
        });
      } else {
        console.error("Unexpected error:", error);
        toast.error("Invalid OTP", error.message);
      }
    }
  };

  // Convert countries array to react-select format
  const countryOptions = countries.map((country) => ({
    value: country.name,
    label: country.name,
  }));

  return (
    <>
      {/* <Toaster position="top-center" /> */}
      <div className={styles.formMain}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h3>Want to Join as a Growth Partner?</h3>

            <p>
              We're always looking for passionate professionals around the
              world. Apply now to collaborate and grow together.
            </p>
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={formvalidationSchema}
            enableReinitialize
            onSubmit={(values, { setSubmitting, resetForm }) => {
              {
                formSubmitted
                  ? handleOtpSubmit(values, resetForm)
                  : handleFormSubmit(values);
              }
              setSubmitting(false);
              //   resetForm();
            }}
          >
            {({
              values,
              handleChange,
              handleBlur,
              setFieldValue,
              errors,
              touched,
            }) => (
              <Form>
                <div className={styles.formFields}>
                  {/* img field */}
                  <div className={styles.imageField}>
                    <div className={styles.img}>
                      <img
                        src={
                          values.imgUrl
                            ? `${process.env.PUBLIC_IMAGE_URL}/${values?.imgUrl}`
                            : "/placeholderImg.svg"
                        }
                        alt=""
                      />
                    </div>
                    <div className={styles.imgUpload}>
                      <p>Please upload square image, size less than 100KB</p>
                      <div className={styles.uploadButtons}>
                        <input
                          disabled={formSubmitted}
                          id="upload-input"
                          name="imgUrl"
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleImgFileChange(e, setFieldValue)
                          }
                        />
                      </div>
                      <ErrorMessage
                        name="imgUrl"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                  </div>
                  {/* other fields */}
                  <div className={styles.fields}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="firstName">First Name</label>
                      <input
                        disabled={formSubmitted}
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="Enter your first name"
                        value={values.firstName}
                        onChange={(e) => {
                          setFieldValue("firstName", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="firstName"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="lastName">Last Name</label>
                      <input
                        disabled={formSubmitted}
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Enter your last name"
                        value={values.lastName}
                        onChange={(e) => {
                          setFieldValue("lastName", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="lastName"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="country">Username</label>
                      <div className={styles.inputWrapper}>
                        <input
                          disabled={formSubmitted}
                          type="text"
                          id="username"
                          name="username"
                          placeholder="Enter your username"
                          value={values.username}
                          onChange={(e) => {
                            setFieldValue("username", e.target.value);
                            handleChange(e);
                            debouncedUsernameCheck(e.target.value);
                            setIsCheckingUsername(true);
                          }}
                          onBlur={handleBlur}
                        />
                        {isCheckingUsername && (
                          <span className={styles.loader}></span>
                        )}
                      </div>
                      <ErrorMessage
                        name="username"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="email">Email</label>
                      <input
                        disabled={formSubmitted}
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={values.email}
                        onChange={(e) => {
                          setFieldValue("email", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        disabled={formSubmitted}
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={values.phone}
                        onChange={(e) => {
                          setFieldValue("phone", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="phone"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="country">Date of Birth</label>
                      <Suspense fallback={<div>Loading...</div>}>
                        <DatePicker
                          disabled={formSubmitted}
                          id="dob"
                          name="dob"
                          selected={birthDate}
                          onChange={(date: any, e: any) => {
                            setBirthDate(date);
                            setFieldValue("dob", date);
                            handleChange(e);
                          }}
                          onBlur={handleBlur}
                          dateFormat="dd/MM/yyyy"
                          maxDate={new Date()}
                          showYearDropdown
                          scrollableYearDropdown
                          yearDropdownItemNumber={100}
                          placeholderText="Select your birth date"
                          className={styles.datePickerInput}
                        />
                      </Suspense>
                      <ErrorMessage
                        name="dob"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="country">Country</label>
                      <Suspense fallback={<div>Loading Slider...</div>}>
                        <Select
                          isDisabled={formSubmitted}
                          name="country"
                          options={countryOptions}
                          value={countryOptions.find(
                            (option) => option.value === values.country
                          )}
                          onChange={(selectedOption: any) => {
                            setFieldValue(
                              "country",
                              selectedOption?.value || ""
                            );
                          }}
                          onBlur={handleBlur}
                          placeholder="Select your country"
                          styles={customSelectStyles}
                          className={styles.reactSelectContainer}
                          classNamePrefix="react-select"
                          isClearable
                          isSearchable
                        />
                      </Suspense>
                      {errors.country && touched.country && (
                        <div className={styles.error}>{errors.country}</div>
                      )}
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="linkedin">LinkedIn profile link</label>
                      <input
                        disabled={formSubmitted}
                        type="text"
                        id="linkedin"
                        name="linkedin"
                        placeholder="Enter your LinkedIn profile link"
                        value={values.linkedin}
                        onChange={(e) => {
                          setFieldValue("linkedin", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="linkedin"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="industry">Industry</label>
                      <input
                        disabled={formSubmitted}
                        type="text"
                        id="industry"
                        name="industry"
                        placeholder="Enter your Industry"
                        value={values.industry}
                        onChange={(e) => {
                          setFieldValue("industry", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="industry"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="industry">Position</label>
                      <input
                        disabled={formSubmitted}
                        type="text"
                        id="position"
                        name="position"
                        placeholder="Enter your position"
                        value={values.position}
                        onChange={(e) => {
                          setFieldValue("position", e.target.value);
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        name="position"
                        component="div"
                        className={styles.error}
                      />
                    </div>
                  </div>

                  {/* otp fields */}
                  {formSubmitted && (
                    <div className={styles.otpField}>
                      <div className={styles.fieldGroup}>
                        <label htmlFor="otp">OTP</label>
                        <input
                          type="text"
                          id="otp"
                          name="otp"
                          placeholder="Enter your OTP"
                          value={values.otp}
                          onChange={(e) => {
                            setFieldValue("otp", e.target.value);
                            handleChange(e);
                          }}
                          onBlur={handleBlur}
                        />
                      </div>
                    </div>
                  )}
                </div>
                {/* Submit button */}
                <div className={styles.formFooter}>
                  <button type="submit">
                    {formSubmitted ? "Verify OTP" : "Apply as partner"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
};

export default GrowthPartnerForm;
