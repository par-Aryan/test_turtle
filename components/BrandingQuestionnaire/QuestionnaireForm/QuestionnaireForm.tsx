import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import styles from "./QuestionnaireForm.module.scss";

// Validation Schema
const validationSchema = Yup.object({
  // Client Information
  clientName: Yup.string()
    .min(2, "Please provide at least 2 characters")
    .required("This field is required"),
  clientEmail: Yup.string()
    .email("Please enter a valid email address")
    .required("This field is required"),

  // Business Foundation
  //   businessDescription: Yup.string()
  //     .min(20, "Please provide at least 20 characters")
  //     .required("This field is required"),
  //   originStory: Yup.string(),
  //   businessGoals: Yup.string(),
  //   competitors: Yup.string(),
  //   valueProposition: Yup.string()
  //     .min(15, "Please provide at least 15 characters")
  //     .required("This field is required"),
  //   marketPosition: Yup.string(),
  //   // Target Audience
  //   targetDemographics: Yup.string()
  //     .min(15, "Please provide at least 15 characters")
  //     .required("This field is required"),
  //   painPoints: Yup.string(),
  //   emotionalState: Yup.string(),
  //   desiredFeeling: Yup.string().required("This field is required"),
  //   threeWords: Yup.string()
  //     .required("This field is required")
  //     .test("three-words", "Please provide at least three words", (value) => {
  //       if (!value) return false;
  //       const words = value
  //         .trim()
  //         .split(/[\s,]+/)
  //         .filter((w) => w.length > 0);
  //       return words.length >= 3;
  //     }),
  //   firstImpression: Yup.string(),
  // Brand Identity
  //   brandPersonality: Yup.string()
  //     .min(15, "Please provide at least 15 characters")
  //     .required("This field is required"),
  //   toneVoice: Yup.string(),
  //   admiredBrands: Yup.string(),
  //   coreValues: Yup.string()
  //     .min(10, "Please provide at least 10 characters")
  //     .required("This field is required"),
  //   standFor: Yup.string(),
  //   clientPromise: Yup.string(),
  // Visual Direction
  //   appealingLogos: Yup.string(),
  //   dislikedLogos: Yup.string(),
  //   designPreferences: Yup.string().required("This field is required"),
  //   existingColors: Yup.string(),
  //   colorPreferences: Yup.string(),
  //   colorEmotions: Yup.string(),
  //   logoType: Yup.string().required("This field is required"),
  //   symbols: Yup.string(),
  //   avoidCliches: Yup.string(),
  // Practical Considerations
  //   logoApplications: Yup.string().required("This field is required"),
  //   smallestSize: Yup.string(),
  //   variations: Yup.string().required("This field is required"),
  //   existingMaterials: Yup.string(),
  //   rebrandOpenness: Yup.string(),
  //   additionalAssets: Yup.string(),
  //   fileFormats: Yup.string(),
  //   trademarkConsiderations: Yup.string(),
  //   accessibilityRequirements: Yup.string(),
});

// Initial Values
const initialValues = {
  clientName: "",
  clientEmail: "",
  businessDescription: "",
  originStory: "",
  businessGoals: "",
  competitors: "",
  valueProposition: "",
  marketPosition: "",
  targetDemographics: "",
  painPoints: "",
  emotionalState: "",
  desiredFeeling: "",
  threeWords: "",
  firstImpression: "",
  brandPersonality: "",
  toneVoice: "",
  admiredBrands: "",
  coreValues: "",
  standFor: "",
  clientPromise: "",
  appealingLogos: "",
  dislikedLogos: "",
  designPreferences: "",
  existingColors: "",
  colorPreferences: "",
  colorEmotions: "",
  logoType: "",
  symbols: "",
  avoidCliches: "",
  logoApplications: "",
  smallestSize: "",
  variations: "",
  existingMaterials: "",
  rebrandOpenness: "",
  additionalAssets: "",
  fileFormats: "",
  trademarkConsiderations: "",
  accessibilityRequirements: "",
};

const QuestionnaireForm: React.FC = () => {
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (
    values: typeof initialValues,
    { setSubmitting, resetForm }: any
  ) => {
    try {
      // Reset previous error
      setSubmitError(null);

      const response = await axios.post(
        `${process.env.VITE_BASE_URL}/branding-questionnaire`,
        values,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = response.data;
      console.log("Form submitted successfully:", result);

      setSubmitSuccess(true);
      resetForm();

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.formWrapper}>
      <div className={styles.container}>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className={styles.form} noValidate>
              {/* Client Information Section */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Client Information</h2>
                  <p className={styles.sectionDescription}>
                    Let us know who you are
                  </p>
                </div>

                <div className={styles.questionGroup}>
                  <div className={styles.field}>
                    <label className={styles.label}>
                      Your Name <span className={styles.required}>*</span>
                    </label>
                    <Field
                      type="text"
                      name="clientName"
                      className={`${styles.input} ${
                        touched.clientName && errors.clientName
                          ? styles.error
                          : ""
                      }`}
                      placeholder="Enter your full name"
                    />
                    <ErrorMessage
                      name="clientName"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Your Email <span className={styles.required}>*</span>
                    </label>
                    <Field
                      type="email"
                      name="clientEmail"
                      className={`${styles.input} ${
                        touched.clientEmail && errors.clientEmail
                          ? styles.error
                          : ""
                      }`}
                      placeholder="Enter your email address"
                    />
                    <ErrorMessage
                      name="clientEmail"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>
              </section>

              {/* Business Foundation Section */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Business Foundation</h2>
                  <p className={styles.sectionDescription}>
                    Help us understand the core of your business
                  </p>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    1. Tell us about your business
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What does your company do, and what problem do you solve
                      for your customers?{" "}
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="businessDescription"
                      className={`${styles.textarea} ${
                        touched.businessDescription &&
                        errors.businessDescription
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe your business and the problems you solve..."
                    />
                    <ErrorMessage
                      name="businessDescription"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What's your origin story? Why did you start this business?
                    </label>
                    <Field
                      as="textarea"
                      name="originStory"
                      className={`${styles.textarea} ${
                        touched.originStory && errors.originStory
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Share your business origin story..."
                    />
                    <ErrorMessage
                      name="originStory"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What are your short-term (1 year) and long-term (3-5
                      years) business goals?
                    </label>
                    <Field
                      as="textarea"
                      name="businessGoals"
                      className={`${styles.textarea} ${
                        touched.businessGoals && errors.businessGoals
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe your business goals..."
                    />
                    <ErrorMessage
                      name="businessGoals"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    2. Market positioning
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Who are your primary competitors, and how do you
                      differentiate from them?
                    </label>
                    <Field
                      as="textarea"
                      name="competitors"
                      className={`${styles.textarea} ${
                        touched.competitors && errors.competitors
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="List your competitors and your differentiators..."
                    />
                    <ErrorMessage
                      name="competitors"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What's your unique value proposition?{" "}
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="valueProposition"
                      className={`${styles.textarea} ${
                        touched.valueProposition && errors.valueProposition
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="What makes you unique..."
                    />
                    <ErrorMessage
                      name="valueProposition"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What market position do you want to own in your customers'
                      minds?
                    </label>
                    <Field
                      as="textarea"
                      name="marketPosition"
                      className={`${styles.textarea} ${
                        touched.marketPosition && errors.marketPosition
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="How do you want to be positioned..."
                    />
                    <ErrorMessage
                      name="marketPosition"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>
              </section>

              {/* Target Audience Section */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Target Audience</h2>
                  <p className={styles.sectionDescription}>
                    Define who you're designing for
                  </p>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    3. Who are your ideal clients?
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Describe your target audience demographics (age, location,
                      income, industry, role){" "}
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="targetDemographics"
                      className={`${styles.textarea} ${
                        touched.targetDemographics && errors.targetDemographics
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe your target audience demographics..."
                    />
                    <ErrorMessage
                      name="targetDemographics"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What are their pain points, desires, and decision-making
                      criteria?
                    </label>
                    <Field
                      as="textarea"
                      name="painPoints"
                      className={`${styles.textarea} ${
                        touched.painPoints && errors.painPoints
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe their pain points and desires..."
                    />
                    <ErrorMessage
                      name="painPoints"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What emotional state are they in when they need your
                      solution?
                    </label>
                    <Field
                      as="textarea"
                      name="emotionalState"
                      className={`${styles.textarea} ${
                        touched.emotionalState && errors.emotionalState
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe their emotional state..."
                    />
                    <ErrorMessage
                      name="emotionalState"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    4. Customer perception
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      How do you want your ideal clients to feel when they see
                      your logo?
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="desiredFeeling"
                      className={`${styles.textarea} ${
                        touched.desiredFeeling && errors.desiredFeeling
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe the desired feeling..."
                    />
                    <ErrorMessage
                      name="desiredFeeling"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What three words should come to mind when they think of
                      your brand?
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      type="text"
                      name="threeWords"
                      className={`${styles.input} ${
                        touched.threeWords && errors.threeWords
                          ? styles.error
                          : ""
                      }`}
                      placeholder="e.g., Innovative, Trustworthy, Professional"
                    />
                    <ErrorMessage
                      name="threeWords"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What immediate impression should your logo create in the
                      first 3 seconds?
                    </label>
                    <Field
                      as="textarea"
                      name="firstImpression"
                      className={`${styles.textarea} ${
                        touched.firstImpression && errors.firstImpression
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe the first impression..."
                    />
                    <ErrorMessage
                      name="firstImpression"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>
              </section>

              {/* Brand Identity Section */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>
                    Brand Identity & Values
                  </h2>
                  <p className={styles.sectionDescription}>
                    Define your brand's personality and core principles
                  </p>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>5. Brand personality</h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      If your brand were a person, how would you describe their
                      personality?
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="brandPersonality"
                      className={`${styles.textarea} ${
                        touched.brandPersonality && errors.brandPersonality
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe your brand's personality..."
                    />
                    <ErrorMessage
                      name="brandPersonality"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What tone and voice does your brand use? (Professional,
                      friendly, bold, playful, sophisticated, approachable,
                      etc.)
                    </label>
                    <Field
                      as="textarea"
                      name="toneVoice"
                      className={`${styles.textarea} ${
                        touched.toneVoice && errors.toneVoice
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe your brand's tone and voice..."
                    />
                    <ErrorMessage
                      name="toneVoice"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What brands (in any industry) do you admire and why?
                    </label>
                    <Field
                      as="textarea"
                      name="admiredBrands"
                      className={`${styles.textarea} ${
                        touched.admiredBrands && errors.admiredBrands
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="List brands you admire and explain why..."
                    />
                    <ErrorMessage
                      name="admiredBrands"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>6. Core values</h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What are the 3-5 core values that drive your business
                      decisions?
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="coreValues"
                      className={`${styles.textarea} ${
                        touched.coreValues && errors.coreValues
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="List your core values..."
                    />
                    <ErrorMessage
                      name="coreValues"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What do you stand for? What do you stand against?
                    </label>
                    <Field
                      as="textarea"
                      name="standFor"
                      className={`${styles.textarea} ${
                        touched.standFor && errors.standFor ? styles.error : ""
                      }`}
                      rows={4}
                      placeholder="Describe what you stand for and against..."
                    />
                    <ErrorMessage
                      name="standFor"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What promise do you make to every client?
                    </label>
                    <Field
                      as="textarea"
                      name="clientPromise"
                      className={`${styles.textarea} ${
                        touched.clientPromise && errors.clientPromise
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe your promise to clients..."
                    />
                    <ErrorMessage
                      name="clientPromise"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>
              </section>

              {/* Visual Direction Section */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Visual Direction</h2>
                  <p className={styles.sectionDescription}>
                    Guide us on your aesthetic preferences
                  </p>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    7. Design preferences
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Are there any logos (competitors or other industries) that
                      you find appealing? What specifically do you like about
                      them?
                    </label>
                    <Field
                      as="textarea"
                      name="appealingLogos"
                      className={`${styles.textarea} ${
                        touched.appealingLogos && errors.appealingLogos
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe logos you find appealing..."
                    />
                    <ErrorMessage
                      name="appealingLogos"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Are there any logos you strongly dislike? What should we
                      avoid?
                    </label>
                    <Field
                      as="textarea"
                      name="dislikedLogos"
                      className={`${styles.textarea} ${
                        touched.dislikedLogos && errors.dislikedLogos
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="Describe logos or elements to avoid..."
                    />
                    <ErrorMessage
                      name="dislikedLogos"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Do you prefer: Modern or classic? Minimal or detailed?
                      Bold or subtle? Playful or serious?{" "}
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="designPreferences"
                      className={`${styles.textarea} ${
                        touched.designPreferences && errors.designPreferences
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe your design preferences..."
                    />
                    <ErrorMessage
                      name="designPreferences"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>8. Color psychology</h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Do you have any existing brand colors we should
                      incorporate or work with?
                    </label>
                    <Field
                      type="text"
                      name="existingColors"
                      className={`${styles.input} ${
                        touched.existingColors && errors.existingColors
                          ? styles.error
                          : ""
                      }`}
                      placeholder="e.g., #667eea, Navy Blue, RGB(102, 126, 234)"
                    />
                    <ErrorMessage
                      name="existingColors"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Are there colors you're drawn to or want to avoid?
                    </label>
                    <Field
                      as="textarea"
                      name="colorPreferences"
                      className={`${styles.textarea} ${
                        touched.colorPreferences && errors.colorPreferences
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe your color preferences..."
                    />
                    <ErrorMessage
                      name="colorPreferences"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What emotions should your color palette evoke?
                    </label>
                    <Field
                      as="textarea"
                      name="colorEmotions"
                      className={`${styles.textarea} ${
                        touched.colorEmotions && errors.colorEmotions
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe the emotions your colors should evoke..."
                    />
                    <ErrorMessage
                      name="colorEmotions"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    9. Typography & symbols
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Do you envision a wordmark (text-based), symbol/icon, or
                      combination?
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <div className={styles.radioGroup}>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="logoType"
                          value="wordmark"
                          className={styles.radio}
                        />
                        <span>Wordmark (text-based)</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="logoType"
                          value="symbol"
                          className={styles.radio}
                        />
                        <span>Symbol/Icon</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="logoType"
                          value="combination"
                          className={styles.radio}
                        />
                        <span>Combination</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="logoType"
                          value="not-sure"
                          className={styles.radio}
                        />
                        <span>Not sure / Open to suggestions</span>
                      </label>
                    </div>
                    <ErrorMessage
                      name="logoType"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Are there any symbols, imagery, or metaphors that
                      represent your brand essence?
                    </label>
                    <Field
                      as="textarea"
                      name="symbols"
                      className={`${styles.textarea} ${
                        touched.symbols && errors.symbols ? styles.error : ""
                      }`}
                      rows={4}
                      placeholder="Describe symbols or metaphors..."
                    />
                    <ErrorMessage
                      name="symbols"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Any industry clichés we should deliberately avoid?
                    </label>
                    <Field
                      as="textarea"
                      name="avoidCliches"
                      className={`${styles.textarea} ${
                        touched.avoidCliches && errors.avoidCliches
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="List any clichés to avoid..."
                    />
                    <ErrorMessage
                      name="avoidCliches"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>
              </section>

              {/* Practical Considerations Section */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>
                    Practical Considerations
                  </h2>
                  <p className={styles.sectionDescription}>
                    Technical and application requirements
                  </p>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    10. Logo applications
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Where will this logo primarily be used? (Website, signage,
                      products, packaging, social media, print materials,
                      apparel, etc.)
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <Field
                      as="textarea"
                      name="logoApplications"
                      className={`${styles.textarea} ${
                        touched.logoApplications && errors.logoApplications
                          ? styles.error
                          : ""
                      }`}
                      rows={4}
                      placeholder="List all the places your logo will be used..."
                    />
                    <ErrorMessage
                      name="logoApplications"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      What's the smallest size your logo will appear at?
                    </label>
                    <Field
                      type="text"
                      name="smallestSize"
                      className={`${styles.input} ${
                        touched.smallestSize && errors.smallestSize
                          ? styles.error
                          : ""
                      }`}
                      placeholder="e.g., 16x16px favicon, 1-inch embroidery, business card"
                    />
                    <ErrorMessage
                      name="smallestSize"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Will you need variations for different backgrounds (light,
                      dark, color)?
                      {/* <span className={styles.required}>*</span> */}
                    </label>
                    <div className={styles.radioGroup}>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="variations"
                          value="yes"
                          className={styles.radio}
                        />
                        <span>Yes, I need multiple variations</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="variations"
                          value="no"
                          className={styles.radio}
                        />
                        <span>No, one version is fine</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="variations"
                          value="not-sure"
                          className={styles.radio}
                        />
                        <span>Not sure / Need guidance</span>
                      </label>
                    </div>
                    <ErrorMessage
                      name="variations"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>11. Brand ecosystem</h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Do you have existing brand materials (website, marketing
                      collateral) that need to align with the new logo?
                    </label>
                    <Field
                      as="textarea"
                      name="existingMaterials"
                      className={`${styles.textarea} ${
                        touched.existingMaterials && errors.existingMaterials
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe your existing brand materials..."
                    />
                    <ErrorMessage
                      name="existingMaterials"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Are you open to a complete rebrand or should we work
                      within existing constraints?
                    </label>
                    <div className={styles.radioGroup}>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="rebrandOpenness"
                          value="complete-rebrand"
                          className={styles.radio}
                        />
                        <span>Open to complete rebrand</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="rebrandOpenness"
                          value="evolution"
                          className={styles.radio}
                        />
                        <span>Evolution of existing brand</span>
                      </label>
                      <label className={styles.radioLabel}>
                        <Field
                          type="radio"
                          name="rebrandOpenness"
                          value="strict-constraints"
                          className={styles.radio}
                        />
                        <span>Must work within strict constraints</span>
                      </label>
                    </div>
                    <ErrorMessage
                      name="rebrandOpenness"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Will you need additional brand assets developed (brand
                      guidelines, business cards, letterhead)?
                    </label>
                    <Field
                      as="textarea"
                      name="additionalAssets"
                      className={`${styles.textarea} ${
                        touched.additionalAssets && errors.additionalAssets
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="List any additional assets you'll need..."
                    />
                    <ErrorMessage
                      name="additionalAssets"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>

                <div className={styles.questionGroup}>
                  <h3 className={styles.questionTitle}>
                    12. Technical requirements
                  </h3>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Do you need file formats for specific uses? (We'll provide
                      standard formats, but let us know if you have special
                      needs)
                    </label>
                    <Field
                      as="textarea"
                      name="fileFormats"
                      className={`${styles.textarea} ${
                        touched.fileFormats && errors.fileFormats
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="e.g., SVG for web, EPS for print, PNG for social media..."
                    />
                    <ErrorMessage
                      name="fileFormats"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Are there any trademark or legal considerations we should
                      be aware of?
                    </label>
                    <Field
                      as="textarea"
                      name="trademarkConsiderations"
                      className={`${styles.textarea} ${
                        touched.trademarkConsiderations &&
                        errors.trademarkConsiderations
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe any legal considerations..."
                    />
                    <ErrorMessage
                      name="trademarkConsiderations"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>
                      Do you have any accessibility requirements?
                    </label>
                    <Field
                      as="textarea"
                      name="accessibilityRequirements"
                      className={`${styles.textarea} ${
                        touched.accessibilityRequirements &&
                        errors.accessibilityRequirements
                          ? styles.error
                          : ""
                      }`}
                      rows={3}
                      placeholder="Describe any accessibility requirements..."
                    />
                    <ErrorMessage
                      name="accessibilityRequirements"
                      component="div"
                      className={`${styles.errorMessage} error-message`}
                    />
                  </div>
                </div>
              </section>

              {/* Submit Section */}
              <div className={styles.submitSection}>
                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Questionnaire"}
                </button>

                {submitSuccess && (
                  <div className={styles.successMessage}>
                    ✓ Thank you! Your questionnaire has been submitted
                    successfully.
                  </div>
                )}

                {submitError && (
                  <div className={styles.submitErrorMessage}>
                    ✗ {submitError}
                  </div>
                )}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default QuestionnaireForm;
