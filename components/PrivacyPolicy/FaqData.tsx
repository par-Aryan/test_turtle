/* eslint-disable react/no-unescaped-entities */
import React from "react";
import style from "./PrivacyPolicy.module.scss";

const FaqData = () => {
  return (
    <>
      <div className={style.container}>
        <h1 className={style.title}>
          EN Community Frequently Asked Questions <span>(FAQs)</span>
        </h1>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>General Questions</h2>
          <p className={style.desContact}>Q1: What is EN Community?</p>
          <p className={style.des}>
            <span>A.</span> EN Community is a professional networking platform
            that prioritizes personal branding and ethical connections. It
            provides unique tools for career growth, professional development,
            and networking through features like EN Assist, Affiliate Program,
            and Ethical Network Rating (ENR).
          </p>
          <p className={style.desContact}>Q2: Who is EN Community for?</p>
          <p className={style.des}>
            <span>A.</span> EN Community is designed for professionals across
            various industries, recruiters, influencers, and organizations
            looking to connect with others based on shared values and
            professional goals.
          </p>
          <p className={style.desContact}>Q3: How can I join EN Community?</p>
          <p className={style.des}>
            <span>A.</span> You can join by signing up for a free membership on
            our website. Additional benefits are available through our paid
            membership plans, which offer expanded features and tools.
          </p>
          <p className={style.desContact}>
            Q4: What are the subscription plans available?
          </p>
          <p className={style.des}>
            <span>A.</span> EN Community offers multiple subscription plans:
            Free, Professional, Platinum, Recruiter, and Influencer, each with
            unique features tailored to different types of users. You can view
            details on the (Link To Subscription Page).
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>Membership & Subscription</h2>
          <p className={style.desContact}>
            Q5: What are the differences between the membership plans?
          </p>
          <p className={style.des}>
            <span>A.</span> Each plan is structured to cater to different needs:
          </p>
          <ul className={style.list}>
            <li className={style.des}>
              <span>Free Membership:</span> Limited access, ideal for exploring
              the platform.
            </li>
            <li className={style.des}>
              <span>Professional:</span> Monthly subscription with more
              features.
            </li>
            <li className={style.des}>
              <span>Platinum:</span> Annual plan with added benefits.
            </li>
            <li className={style.des}>
              <span>Recruiter:</span> For recruiters with tools to find top
              talent.
            </li>
            <li className={style.des}>
              <span>Influencer:</span> Provides tools for influencers to grow
              their network and manage affiliates.
            </li>
          </ul>
          <p className={style.desContact}>
            Q6: Can I change my subscription plan later?
          </p>
          <p className={style.des}>
            <span>A.</span> Yes, you can upgrade or downgrade your subscription
            at any time. Changes take effect at the start of the next billing
            cycle.
          </p>
          <p className={style.desContact}>
            Q7: Are refunds available for subscriptions?
          </p>
          <p className={style.des}>
            <span>A.</span> EN Community does not offer refunds for
            subscriptions. You can cancel anytime, and your membership will
            remain active until the end of the billing period.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>EN Assist & Networking</h2>
          <p className={style.desContact}>Q8: What is EN Assist?</p>
          <p className={style.des}>
            <span>A.</span> EN Assist is a tool within EN Community where
            members can ask and answer industry-specific questions, provide
            support, and review each other to build credibility.
          </p>
          <p className={style.desContact}>
            Q9: How do reviews work in EN Assist?
          </p>
          <p className={style.des}>
            <span>A.</span> Members can review both the helper and the
            requester. Reviews can be marked as "Helpful," "Positive," or
            "Constructive," and they contribute to the Ethical Network Rating
            (ENR).
          </p>
          <p className={style.desContact}>
            Q10: What is ENR (Ethical Network Rating)?
          </p>
          <p className={style.des}>
            <span>A.</span> ENR is a rating that measures the credibility,
            support, and professionalism of each member. Points are earned
            through active engagement, reviews, and assistance within EN Assist.
          </p>
          <p className={style.desContact}>
            Q11: How does the networking feature work?
          </p>
          <p className={style.des}>
            <span>A.</span> EN Community allows you to connect with others in
            your industry or with similar goals. Depending on your membership,
            you can invite a limited or unlimited number of new connections each
            week.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>Professional Development</h2>
          <p className={style.desContact}>
            Q12: What is the Professional Development page?
          </p>
          <p className={style.des}>
            <span>A.</span> The Professional Development page offers resources,
            courses, and mentorship opportunities to help you grow in your
            career.
          </p>
          <p className={style.desContact}>
            Q13: How do mentorship connections work?
          </p>
          <p className={style.des}>
            <span>A.</span> Mentorship is available for select memberships,
            allowing users to connect with mentors in their field. Members can
            apply for mentorship, and mentors can accept or decline based on
            fit.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>Affiliate Program</h2>
          <p className={style.desContact}>
            Q14: How does the Affiliate Program work?
          </p>
          <p className={style.des}>
            <span>A.</span> The Affiliate Program allows paid yearly members to
            earn money by inviting others to join as yearly paid members. After
            referring 18 yearly subscribers, affiliates earn $1 per additional
            subscriber monthly.
          </p>
          <p className={style.desContact}>
            Q15: How do I track my affiliate earnings?
          </p>
          <p className={style.des}>
            <span>A.</span> You can track earnings on the Affiliate Dashboard.
            This includes your referrals, earnings, and other insights.
          </p>
          <p className={style.desContact}>
            Q16: Can free members participate in the Affiliate Program?
          </p>
          <p className={style.des}>
            <span>A.</span> Free members can join the affiliate program, but
            only paid yearly members are eligible for the affiliate earnings.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>Billing & Payments</h2>
          <p className={style.desContact}>
            Q17: How can I make payments on EN Community?
          </p>
          <p className={style.des}>
            <span>A.</span> We use Stripe as our payment processor. All major
            credit and debit cards are accepted.
          </p>
          <p className={style.desContact}>
            Q18: What happens if my payment fails?
          </p>
          <p className={style.des}>
            <span>A.</span> If your payment fails, you will receive an email
            notification and have a grace period to update your payment details.
          </p>
          <p className={style.desContact}>
            Q19: Can I view my billing history?
          </p>
          <p className={style.des}>
            <span>A.</span> Yes, billing history is accessible under “Account
            Settings” in your profile.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>Security & Privacy</h2>
          <p className={style.desContact}>
            Q20: How does EN Community protect my data?
          </p>
          <p className={style.des}>
            <span>A.</span> We use Firebase for secure data storage and adhere
            to GDPR guidelines. Your data privacy is our priority, and we do not
            share your information with third parties without consent.
          </p>
          <p className={style.desContact}>
            Q21: Can I control who sees my profile information?
          </p>
          <p className={style.des}>
            <span>A.</span> Yes, you can adjust privacy settings in your profile
            to control visibility of your information and activities.
          </p>
          <p className={style.desContact}>
            Q22: What are cookies, and does EN Community use them?
          </p>
          <p className={style.des}>
            <span>A.</span> Cookies help improve your experience by remembering
            login sessions and preferences. You can view our (link to cookies
            policy) for more details.
          </p>
        </div>

        <div className={style.subCon}>
          <h2 className={style.subtitle}>Technical Support</h2>
          <p className={style.desContact}>
            Q23: What should I do if I encounter technical issues?
          </p>
          <p className={style.des}>
            <span>A.</span> Please reach out to our support team through the
            “Help” button on the site, or email support@en.community.
          </p>
          <p className={style.desContact}>
            Q24: Can I report a member or content?
          </p>
          <p className={style.des}>
            <span>A.</span> Yes, inappropriate content or members can be
            reported through the platform. Our content moderation team will
            review and take appropriate action.
          </p>
          <p className={style.desContact}>Q25: How can I delete my account?</p>
          <p className={style.des}>
            <span>A.</span> Account deletion can be requested under “Account
            Settings.” Once deleted, your data will be permanently removed from
            our systems within 30 days.
          </p>
        </div>
      </div>
    </>
  );
};

export default FaqData;
