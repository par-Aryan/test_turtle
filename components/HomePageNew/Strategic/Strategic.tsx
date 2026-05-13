import React, { Suspense } from "react";
import styles from "./Strategic.module.scss";
import useHydrated from "hooks/useHydrated";
const Marquee = React.lazy(() => import("react-fast-marquee"));

const Strategic = () => {
  const hydrated = useHydrated();
  const technologyPartners = [
    {
      src: "/homenew/stratic/adobe.svg",
      alt: "Adobe Partnership",
    },
    {
      src: "/homenew/stratic/android.svg",
      alt: "Android Partnership",
    },
    {
      src: "/homenew/stratic/angular.svg",
      alt: "Angular Partnership",
    },
    {
      src: "/homenew/stratic/aws.svg",
      alt: "AWS Partnership",
    },
    {
      src: "/homenew/stratic/azure.svg",
      alt: "Azure Partnership",
    },
    {
      src: "/homenew/stratic/claude.svg",
      alt: "Claude Partnership",
    },
    {
      src: "/homenew/stratic/cloud.svg",
      alt: "Cloud Partnership",
    },
    {
      src: "/homenew/stratic/cloudinary.svg",
      alt: "Cloudinary Partnership",
    },
    {
      src: "/homenew/stratic/deepseek.svg",
      alt: "DeepSeek Partnership",
    },
    {
      src: "/homenew/stratic/digitalocean.svg",
      alt: "DigitalOcean Partnership",
      link: "https://www.digitalocean.com/partners/directory/ten-turtle-global-private-limited",
    },
    {
      src: "/homenew/stratic/docker.svg",
      alt: "Docker Partnership",
    },
    {
      src: "/homenew/stratic/elevenlabs.svg",
      alt: "ElevenLabs Partnership",
    },
    {
      src: "/homenew/stratic/express.svg",
      alt: "Express Partnership",
    },
    {
      src: "/homenew/stratic/figma.svg",
      alt: "Figma Partnership",
    },
    {
      src: "/homenew/stratic/flutter.svg",
      alt: "Flutter Partnership",
    },
    {
      src: "/homenew/stratic/gemini.svg",
      alt: "Gemini Partnership",
    },
    {
      src: "/homenew/stratic/github.svg",
      alt: "GitHub Partnership",
    },
    {
      src: "/homenew/stratic/gitlab.svg",
      alt: "GitLab Partnership",
    },
    {
      src: "/homenew/stratic/ios.svg",
      alt: "iOS Partnership",
    },
    {
      src: "/homenew/stratic/java.svg",
      alt: "Java Partnership",
    },
    {
      src: "/homenew/stratic/jenkins.svg",
      alt: "Jenkins Partnership",
    },
    // {
    //   src: "/homenew/stratic/k.svg",
    //   alt: "Kubernetes Partnership",
    // },
    // {
    //   src: "/homenew/stratic/kubernetes.svg",
    //   alt: "Kubernetes Partnership",
    // },
    {
      src: "/homenew/stratic/leonardo.svg",
      alt: "Leonardo Partnership",
    },
    {
      src: "/homenew/stratic/lovable.svg",
      alt: "Lovable Partnership",
    },
    {
      src: "/homenew/stratic/manus.svg",
      alt: "Manus Partnership",
    },
    {
      src: "/homenew/stratic/meta.svg",
      alt: "Meta Partnership",
    },
    {
      src: "/homenew/stratic/mongodb.svg",
      alt: "MongoDB Partnership",
    },
    {
      src: "/homenew/stratic/native.svg",
      alt: "React Native Partnership",
    },
    // {
    //   src: "/homenew/stratic/nests.svg",
    //   alt: "NestJS Partnership",
    // },
    {
      src: "/homenew/stratic/node.svg",
      alt: "Node.js Partnership",
    },
    {
      src: "/homenew/stratic/notion.svg",
      alt: "Notion Partnership",
    },
    {
      src: "/homenew/stratic/openai.svg",
      alt: "OpenAI Partnership",
    },
    {
      src: "/homenew/stratic/oracle.svg",
      alt: "Oracle Partnership",
    },
    {
      src: "/homenew/stratic/perplexity.svg",
      alt: "Perplexity Partnership",
    },
    {
      src: "/homenew/stratic/postgresql.svg",
      alt: "PostgreSQL Partnership",
    },
    {
      src: "/homenew/stratic/redis.svg",
      alt: "Redis Partnership",
    },
    {
      src: "/homenew/stratic/redux.svg",
      alt: "Redux Partnership",
    },
    {
      src: "/homenew/stratic/shopify.svg",
      alt: "Shopify Partnership",
    },
    {
      src: "/homenew/stratic/socketio.svg",
      alt: "Socket.IO Partnership",
    },
    {
      src: "/homenew/stratic/ss.svg",
      alt: "SS Partnership",
    },
    {
      src: "/homenew/stratic/vue.svg",
      alt: "Vue.js Partnership",
    },
    {
      src: "/homenew/stratic/webflow.svg",
      alt: "Webflow Partnership",
    },
    {
      src: "/homenew/stratic/wix.svg",
      alt: "Wix Partnership",
    },
    {
      src: "/homenew/stratic/wordpress.svg",
      alt: "WordPress Partnership",
    },
  ];
  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.title}>Strategic Partner</h2>
        {hydrated && (
          <Suspense fallback={<div>Loading Marquee...</div>}>
            <Marquee
              direction="left"
              speed={50}
              delay={1}
              style={{
                minWidth: "0px !important",
                maxWidth: "2200px",
                margin: "0 auto",
              }}
              gradient={false}
              onCycleComplete={() => {
                // The delay prop will handle the pause
              }}
            >
              <div className={styles.imgCon}>
                {technologyPartners.map((partner, index) =>
                  partner.link ? (
                    <a
                      key={index}
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={partner.src}
                        alt={partner.alt}
                        className={styles.strategicImage}
                      />
                    </a>
                  ) : (
                    <img
                      key={index}
                      src={partner.src}
                      alt={partner.alt}
                      className={styles.strategicImage}
                    />
                  ),
                )}
              </div>
            </Marquee>
          </Suspense>
        )}
      </div>
    </>
  );
};

export default Strategic;
