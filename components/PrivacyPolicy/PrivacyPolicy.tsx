/* eslint-disable react/no-unescaped-entities */
import React from "react";
import style from "./PrivacyPolicy.module.scss";

const PrivacyPolicy = () => {
  return (
    <>
      <div className={style.container}>
        <h1 className={style.title}>Privacy Policy for 10turtle</h1>
        <p className={style.des}>
          <span>Effective Date: [11-10-2024]</span>
        </p>
        <p className={style.des}>
          10turtle ("we," "us," or "our") respects your privacy and is committed
          to protecting your personal data. This Privacy Policy explains how we
          collect, use, disclose, and safeguard your information when you use
          our website, www.10turtle.com ("Site") and services. It also outlines
          your data privacy rights under applicable data protection laws,
          including the General Data Protection Regulation (GDPR) if you are a
          resident of the European Economic Area (EEA).
        </p>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>1. Information We Collect</h2>
          <p className={style.des}>
            We may collect and process the following types of information:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Personal Information:</span> When you register, we collect
              information necessary to create an account, including your name,
              email address, and any other details you choose to provide.
            </li>
            <li className={style.des}>
              <span>Profile Data:</span> Information you add to your profile,
              such as portfolio details, design preferences, and other shared
              content.
            </li>
            <li className={style.des}>
              <span>Behavioral Data:</span> Details about your interactions
              within 10turtle, such as viewing portfolios, likes, and comments.
            </li>
            <li className={style.des}>
              <span>Billing and Transaction Data:</span> For paid memberships or
              services, we collect billing details, payment method information,
              and transaction history.
            </li>
            <li className={style.des}>
              <span>Device and Usage Data:</span> Technical data about the
              devices you use to access 10turtle, including IP address, browser
              type, and operating system, collected through cookies and similar
              technologies.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>2. How We Use Your Information</h2>
          <p className={style.des}>
            10turtle uses your data to operate, improve, and personalize our
            services:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Service Provision:</span> To enable you to use features on
              10turtle, such as browsing portfolios, managing your account, and
              connecting with other users.
            </li>
            <li className={style.des}>
              <span>Transaction Processing:</span> For paid services, we use
              billing information to process transactions and manage your
              membership.
            </li>
            <li className={style.des}>
              <span>Communication:</span> We may send service-related notices,
              updates, and responses to your inquiries.
            </li>
            <li className={style.des}>
              <span>Security:</span> To detect and prevent fraud, abuse, or
              unauthorized access, and to protect our users.
            </li>
            <li className={style.des}>
              <span>Improvement of 10turtle:</span> To analyze usage data and
              optimize the user experience.
            </li>
            <li className={style.des}>
              <span>Marketing and Promotion:</span> With your consent, we may
              send promotional emails or information about new features.
            </li>
          </ul>
          <p className={style.des}>
            10turtle uses cookies and similar technologies to enhance your
            experience, remember preferences, and analyze site usage.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>3. Data Sharing and Disclosure</h2>
          <p className={style.des}>
            10turtle only shares your data in the following situations:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>With Other Users:</span> Public profile information and
              shared content are visible to other users.
            </li>
            <li className={style.des}>
              <span>Service Providers:</span> We work with third-party providers
              for hosting, payment processing, and customer support.
            </li>
            <li className={style.des}>
              <span>Legal Requirements:</span> We may disclose data to comply
              with legal obligations or government requests.
            </li>
            <li className={style.des}>
              <span>Business Transfers:</span> In the event of a merger,
              acquisition, or sale, your data may be transferred.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>4. Data Security</h2>
          <p className={style.des}>
            We implement measures to protect your data against unauthorized
            access and breaches. However, no system is completely secure, and we
            cannot guarantee absolute protection.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>5. Your Data Rights</h2>
          <p className={style.des}>
            Depending on your location, you may have the following rights:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              Access, correct, or delete your personal data.
            </li>
            <li className={style.des}>
              Restrict or object to certain data processing activities.
            </li>
            <li className={style.des}>
              Withdraw consent where processing is based on consent.
            </li>
          </ul>
          <p className={style.des}>
            To exercise your rights, contact us at{" "}
            <a href="mailto:privacy@10turtle.com">privacy@10turtle.com</a>.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>6. Changes to This Policy</h2>
          <p className={style.des}>
            We may update this Privacy Policy periodically. Any changes will be
            posted here, and the "Effective Date" will be updated accordingly.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>7. Contact Us</h2>
          <p className={style.desContact}>
            For questions or concerns about this Privacy Policy, contact us at:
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

export default PrivacyPolicy;
