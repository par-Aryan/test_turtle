/* eslint-disable react/no-unescaped-entities */
import React from "react";
import style from "./PrivacyPolicy.module.scss";

const CookiePolicy = () => {
  return (
    <>
      <div className={style.container}>
        <h1 className={style.title}>
          Cookies Policy for <span>10turtle</span>
        </h1>
        <p className={style.des}>
          <span>Effective Date: [11-10-2024]</span>
        </p>
        <p className={style.des}>
          10turtle ("we," "us," or "our") uses cookies and similar technologies
          to enhance your experience, analyze site usage, and showcase content
          tailored to your interests on our website, www.10turtle.com ("Site").
          This Cookies Policy explains how we use cookies and how you can manage
          them.
        </p>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>1. What Are Cookies?</h2>
          <p className={style.des}>
            Cookies are small text files stored on your device when you visit a
            website. They help websites function effectively, remember your
            preferences, and improve your browsing experience. Cookies can be
            "session" cookies (removed after you close your browser) or
            "persistent" cookies (saved until manually deleted or expired).
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>2. Types of Cookies We Use</h2>
          <p className={style.des}>
            10turtle uses the following types of cookies:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Essential Cookies:</span> Necessary for core website
              functions, such as navigating pages or accessing secure areas.
              Disabling these may affect the website's performance.
            </li>
            <li className={style.des}>
              <span>Performance and Analytics Cookies:</span> Help us analyze
              visitor behavior, track the performance of our design portfolio,
              and continuously improve user experience.
            </li>
            <li className={style.des}>
              <span>Functionality Cookies:</span> Enable features like
              remembering your design preferences or regional settings to
              enhance your experience.
            </li>
            <li className={style.des}>
              <span>Advertising and Targeting Cookies:</span> Allow us to
              showcase personalized design content and measure the effectiveness
              of promotional campaigns.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>3. Why We Use Cookies</h2>
          <p className={style.des}>We use cookies to:</p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Provide Core Features:</span> Ensure essential functionality
              like secure access to your account.
            </li>
            <li className={style.des}>
              <span>Improve User Experience:</span> Personalize your interaction
              with our design portfolio and services.
            </li>
            <li className={style.des}>
              <span>Monitor Website Performance:</span> Analyze user activity to
              refine website navigation and layout.
            </li>
            <li className={style.des}>
              <span>Promote Relevant Content:</span> Display graphics design
              services and portfolios tailored to your preferences.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>4. Third-Party Cookies</h2>
          <p className={style.des}>
            Some cookies are set by third-party providers to deliver analytics,
            advertising, or additional functionalities. Examples include:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Google Analytics:</span> For tracking visitor engagement and
              gathering analytics data.
            </li>
            <li className={style.des}>
              <span>Social Media Plugins:</span> To allow sharing design content
              on platforms like Instagram or Pinterest.
            </li>
          </ul>
          <p className={style.des}>
            We recommend reviewing these providers' privacy policies for further
            details.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>5. Managing Cookies</h2>
          <p className={style.des}>
            You can manage your cookie preferences through:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Browser Settings:</span> Modify your browser settings to
              block or alert you about cookies. Be aware that blocking some
              cookies may limit website functionality.
            </li>
            <li className={style.des}>
              <span>Third-Party Tools:</span> Visit platforms like the Network
              Advertising Initiative at{" "}
              <a
                href="http://www.networkadvertising.org/choices"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.networkadvertising.org/choices
              </a>{" "}
              to manage advertising cookies.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>6. Updates to This Policy</h2>
          <p className={style.des}>
            This Cookies Policy may be updated periodically. Any changes will be
            posted here, along with the revised "Effective Date." Please check
            this page regularly to stay informed.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>7. Contact Us</h2>
          <p className={style.desContact}>
            For questions or concerns about this policy, reach us at:
          </p>
          <p className={style.des}>10turtle</p>
          <p className={style.des}>
            Email:{" "}
            <span className={style.desContact}>
              <a href="mailto:hey@10turtle.com">hey@10turtle.com</a>
            </span>
          </p>
          <p className={style.des}>
            Website:{" "}
            <span className={style.desContact}>
              <a href="https://10turtle.com">www.10turtle.com</a>
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default CookiePolicy;
