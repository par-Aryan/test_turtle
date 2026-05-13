import { Link } from "@remix-run/react";
import { useState } from "react";
import styles from "./HomeFaq.module.scss";

const faqs = [
  {
    id: 1,
    question: "What digital services does 10turtle offer?",
    answer: (
      <>
        10turtle is a global creative-tech agency offering end-to-end digital
        solutions across 11 service areas:{" "}
        <Link to="/service/ai-services">AI Services</Link>,{" "}
        <Link to="/service/uiux">UI/UX Design</Link>,{" "}
        <Link to="/service/web-development">Web Development</Link>,{" "}
        <Link to="/service/graphics-design">Graphics &amp; Design</Link>,{" "}
        <Link to="/service/mobile-app">Mobile App Development</Link>,{" "}
        <Link to="/service/canva">Canva Design</Link>,{" "}
        <Link to="/service/video-animation">Video &amp; Animation</Link>,{" "}
        <Link to="/service/digital-marketing">
          Digital Marketing (including SEO and PPC)
        </Link>
        , <Link to="/service/custom-software">Custom Software Development</Link>
        , <Link to="/service/blockchain-web3">Blockchain &amp; Web3</Link>, and{" "}
        <Link to="/service/cloud-computing-security">
          Cloud Computing &amp; Security
        </Link>
        . All services are available via a flexible task-based subscription or
        custom project engagement.{" "}
        <Link to="/schedulecall">Book a free consultation</Link> to discuss your
        needs.
      </>
    ),
  },
  {
    id: 2,
    question: "How does 10turtle's subscription model work?",
    answer: (
      <>
        Instead of hiring a full in-house team, you subscribe to 10turtle&apos;s
        services and submit requests as needed. Your dedicated team handles
        design, development, and marketing tasks on an ongoing basis —
        delivering high-quality work with fast turnarounds, unlimited revisions,
        and no hiring commitments. The model is scalable and flexible: pause,
        upgrade, or cancel at any time. View our{" "}
        <Link to="/pricing">pricing plans</Link> to find the right tier, or{" "}
        <Link to="/schedulecall">book a free consultation call</Link> to discuss
        your specific requirements.
      </>
    ),
  },
  {
    id: 3,
    question: "What makes 10turtle different from other digital agencies?",
    answer: (
      <>
        10turtle combines creative design, advanced technology, and strategic
        marketing under one roof — eliminating the need to manage multiple
        vendors. We&apos;re a 24/7 global agency with a{" "}
        <Link to="https://maps.app.goo.gl/NRWTjZePA5tJxsZKA">
          5.0-star Google rating
        </Link>
        , transparent subscription pricing, ISO 27001 certification, and a track
        record of delivering measurable results — including 30% increases in
        session duration and 25% reductions in bounce rate for our clients. Our
        team spans 11 digital disciplines from{" "}
        <Link to="/service/ai-services">AI development</Link> and{" "}
        <Link to="/service/web-development">web design</Link> to SEO and{" "}
        <Link to="/service/blockchain-web3">blockchain</Link>.{" "}
        <Link to="/work">Explore our portfolio</Link> to see what we&apos;ve
        built, or <Link to="/contact">contact us</Link> to start a conversation.
      </>
    ),
  },
  {
    id: 4,
    question: "What industries does 10turtle serve?",
    answer: (
      <>
        10turtle works with businesses across a wide range of industries,
        including startups, e-commerce, technology, retail, healthcare, finance,
        real estate, hospitality, education, media, and professional services.
        Our solutions scale regardless of sector — from early-stage brands
        building their first website to established enterprises launching
        AI-powered platforms. We&apos;ve delivered projects for clients across
        the USA, UAE, Canada, the UK, and globally. View our{" "}
        <Link to="/work">portfolio</Link> or{" "}
        <Link to="/contact">get in touch</Link> to discuss your
        industry-specific requirements.
      </>
    ),
  },
  {
    id: 5,
    question: "How do I get started with a project at 10turtle?",
    answer: (
      <>
        Getting started is simple.{" "}
        <Link to="/schedulecall">Book a free consultation call</Link> directly
        from our website, or{" "}
        <Link to="/contact">submit an enquiry via our contact form</Link>. You
        can also reach us by phone or WhatsApp at{" "}
        <a href="tel:+14433039527">+1 (443) 303-9527</a>. Once we receive your
        enquiry, our team schedules a call to understand your goals, scope your
        project, and send a customized proposal with clear timelines and
        pricing. We operate 24/7 — so there&apos;s no waiting.
      </>
    ),
  },
  {
    id: 6,
    question:
      "Does 10turtle offer ongoing support and revisions after project delivery?",
    answer: (
      <>
        Yes — ongoing support is a core part of how we work. For subscription
        clients, revisions are unlimited and built into your plan. For
        project-based clients, we provide post-launch support, maintenance, and
        updates to ensure your digital product continues to perform. We also
        offer long-term retainer partnerships covering{" "}
        <Link to="/service/digital-marketing">SEO</Link> and{" "}
        <Link to="/service/graphics-design">design</Link>, and{" "}
        <Link to="/service/web-development">continuous web development</Link>{" "}
        support. View our <Link to="/pricing">pricing plans</Link> or{" "}
        <Link to="/contact">contact our team</Link> to discuss the support model
        that fits your business.
      </>
    ),
  },
];

const HomeFaq = () => {
  const [openId, setOpenId] = useState<number>(faqs[0].id);

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? prev : id));
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <h2 className={styles.heading}>FAQ</h2>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <article
              key={faq.id}
              className={`${styles.faqCard} ${
                openId === faq.id ? styles.open : ""
              }`}
            >
              <button
                type="button"
                className={styles.questionRow}
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={openId === faq.id}
                aria-controls={`home-faq-answer-${faq.id}`}
              >
                <span className={styles.question}>{faq.question}</span>
                <span
                  className={`${styles.iconWrap} ${
                    openId === faq.id ? styles.iconOpen : ""
                  }`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 7l5 5-5 5" />
                  </svg>
                </span>
              </button>

              <div
                id={`home-faq-answer-${faq.id}`}
                className={`${styles.answer} ${
                  openId === faq.id ? styles.answerOpen : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
