/* eslint-disable react/no-unescaped-entities */
import React from "react";
import style from "./PrivacyPolicy.module.scss";

const TermsService = () => {
  return (
    <>
      <div className={style.container}>
        <h1 className={style.title}>
          Terms and Conditions for <span>10turtle</span>
        </h1>
        <p className={style.des}>
          <span>Effective Date: [11-10-2024]</span>
        </p>
        <p className={style.des}>
          Welcome to 10turtle, a platform created and operated by 10turtle
          ("we," "us," or "our"). By using our website www.10turtle.com (the
          “Site”) and our services (collectively, the “Services”), you agree to
          these Terms of Service ("Terms"). If you do not agree to these Terms,
          please refrain from accessing or using the Services.
        </p>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>
            1. Eligibility and Account Registration
          </h2>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Age Requirement:</span> You must be 18 years or older to use
              10turtle's Services.
            </li>
            <li className={style.des}>
              <span>Account Information:</span> You agree to provide accurate,
              complete, and current information for account registration and
              keep it updated.
            </li>
            <li className={style.des}>
              <span>Account Security:</span> You are responsible for maintaining
              the confidentiality of your account login credentials. 10turtle is
              not liable for any loss or damage resulting from unauthorized
              access to your account.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>2. Acceptable Use of 10turtle</h2>
          <p className={style.des}>
            You agree to use 10turtle only for lawful purposes and in accordance
            with these Terms. You may not use the Services to:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              Post false, misleading, or irrelevant information.
            </li>
            <li className={style.des}>
              Engage in harassment, discrimination, or unethical conduct toward
              other users.
            </li>
            <li className={style.des}>
              Share or distribute another user’s personal information without
              their consent.
            </li>
            <li className={style.des}>
              Transmit spam, malware, or any harmful code.
            </li>
            <li className={style.des}>
              Attempt to interfere with or disrupt the functionality of
              10turtle, including data mining, scraping, or other methods to
              collect information from the platform.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>
            3. User-Generated Content and Professional Conduct
          </h2>
          <p className={style.des}>
            10turtle allows users to share design portfolios and collaborate
            with others. By posting content on the Site, you agree to:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Grant Us a License:</span> You grant 10turtle a
              non-exclusive, worldwide, royalty-free license to use, display,
              reproduce, and distribute your content on our platform as
              necessary to provide the Services.
            </li>
            <li className={style.des}>
              <span>Responsibility for Content:</span> You are solely
              responsible for the content you post and any interactions with
              other users. You agree to engage professionally, avoid offensive
              language, and respect the community’s values.
            </li>
            <li className={style.des}>
              <span>Review and Moderation:</span> 10turtle reserves the right to
              review, moderate, and remove any content that violates these Terms
              or is otherwise deemed inappropriate.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>4. Paid Services and Billing</h2>
          <p className={style.des}>
            10turtle offers both free and paid services, including advanced
            portfolio features and premium content. By subscribing to any paid
            services, you agree to:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Billing and Payment:</span> Provide accurate billing
              information and authorize 10turtle to charge your payment method
              for recurring fees.
            </li>
            <li className={style.des}>
              <span>Cancellation:</span> You may cancel your subscription at any
              time. Access to paid features will continue until the end of the
              current billing cycle, but no refunds will be issued for partial
              use.
            </li>
            <li className={style.des}>
              <span>Changes to Pricing:</span> 10turtle reserves the right to
              change pricing for its services. Users will be notified in advance
              of any changes.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>5. Intellectual Property</h2>
          <p className={style.des}>
            All content and features on the 10turtle platform are protected by
            intellectual property laws. You may not reproduce, distribute, or
            use any materials without prior authorization.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>6. Limitation of Liability</h2>
          <p className={style.des}>To the fullest extent permitted by law:</p>
          <ul className={style.list}>
            <li className={style.des}>
              10turtle is not liable for any indirect, incidental, or
              consequential damages resulting from your use of the Site or
              Services.
            </li>
            <li className={style.des}>
              We make no warranties, express or implied, regarding the accuracy,
              reliability, or completeness of the Services.
            </li>
          </ul>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>7. Changes to the Terms</h2>
          <p className={style.des}>
            We may update these Terms from time to time. Any changes will be
            posted on this page, and continued use of the Services after the
            effective date of such changes constitutes your acceptance of the
            new Terms.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>8. Governing Law</h2>
          <p className={style.des}>
            These Terms are governed by the laws applicable to your region of
            operation. Any disputes will be handled in accordance with local
            jurisdiction laws.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>9. Contact Us</h2>
          <p className={style.desContact}>
            If you have any questions about these Terms, please contact us:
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

export default TermsService;
