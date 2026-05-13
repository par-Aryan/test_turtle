// app/routes/404.tsx
import { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import styles from "~/styles/404.module.scss";

export const meta: MetaFunction = () => {
  return [
    {
      title: "404 – Page Not Found | 10turtle",
    },
    {
      name: "description",
      content:
        "Oops! This page doesn't exist. Explore 10turtle's full range of expert design, development & SEO services. Find what you're looking for and get in touch!",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    {
      name: "robots",
      content: "noindex, nofollow",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://10turtle.com/404",
    },

    // Open Graph
    {
      property: "og:title",
      content: "404 – Page Not Found | 10turtle",
    },
    {
      property: "og:description",
      content:
        "Oops! This page doesn't exist. Explore 10turtle's full range of expert design, development & SEO services. Find what you're looking for and get in touch!",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://10turtle.com/404" },
    { property: "og:image", content: "https://10turtle.com/ogimg.png" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@10turtle" },
    {
      name: "twitter:title",
      content: "404 – Page Not Found | 10turtle",
    },
    {
      name: "twitter:description",
      content:
        "Oops! This page doesn't exist. Explore 10turtle's full range of expert design, development & SEO services. Find what you're looking for and get in touch!",
    },
    { name: "twitter:image", content: "https://10turtle.com/ogimg.png" },
  ];
};

export default function Custom404() {
  return (
    <>
      {/* <Header2 /> */}
      <div className={styles.container}>
        <div className={styles.content}>
          <img
            className={styles.img}
            src="/logo.svg"
            alt="10turtle – Best Website Design & Development Company In UAE"
          />
          <h1 className={styles.title}>404</h1>
          <h2 className={styles.subtitle}>Page Not Found</h2>
          <p className={styles.text}>
            Oops! The page you&apos;re looking for doesn&apos;t exist or has
            been moved.
          </p>
          <Link to="/" className={styles.button}>
            Return Home
          </Link>
        </div>
      </div>
      <Footer1 />
    </>
  );
}
