import { useState } from "react";
import styles from "./NewcaseStudies.module.scss";
import { motion } from "framer-motion";
import parse, { domToReact, Element } from "html-react-parser";

function NewcaseStudies({ data }: any) {
  const [state, setState] = useState("overview");

  const handleQuestion = (key: any) => {
    setState((prev) => (prev === key ? "" : key)); // toggle
  };

  const file = data?.bannerImage || "";

  // check if it's video
  const isVideo = /\.(mp4|webm|ogg)$/i.test(file);

  // html-react-parser options — maps each tag to your styled classes
  const parseOptions = {
    replace(node: any) {
      if (node instanceof Element) {
        switch (node.name) {
          case "h1":
            return (
              <h1 className={styles.seoH1}>
                {domToReact(node.children as any, parseOptions)}
              </h1>
            );
          case "h2":
            return (
              <h2 className={styles.seoH2}>
                {domToReact(node.children as any, parseOptions)}
              </h2>
            );
          case "h3":
            return (
              <h3 className={styles.seoH3}>
                {domToReact(node.children as any, parseOptions)}
              </h3>
            );
          case "p":
            // skip empty <p><br></p> paragraphs
            const isEmpty =
              node.children?.length === 0 ||
              (node.children?.length === 1 &&
                (node.children[0] as any)?.name === "br");
            if (isEmpty) return <></>;
            return (
              <p className={styles.seoP}>
                {domToReact(node.children as any, parseOptions)}
              </p>
            );
          case "strong":
            return (
              <strong className={styles.seoStrong}>
                {domToReact(node.children as any, parseOptions)}
              </strong>
            );
          case "br":
            return <></>; // strip stray <br> tags
        }
      }
    },
  };

  return (
    <div className={styles.container}>
      {/* hero section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.4 }}
        className={styles.heroBanner}>
        {isVideo ? (
          <video
            src={`${process.env.PUBLIC_IMAGE_URL}/${file}`}
            autoPlay
            muted
            loop
            playsInline
            preload='metadata' // important for faster poster display
            poster='/placeholder.png'
          />
        ) : (
          <img
            src={`${process.env.PUBLIC_IMAGE_URL}/${file}`}
            alt={data?.title || "banner"}
          />
        )}
      </motion.div>

      {/* information section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.4 }}
        className={styles.caseStudyInfoMain}>
        <div className={styles.mainTitle}>
          <span>{data?.title}</span>
          <img src='/arrow-1.svg' alt='arrow' />
        </div>
        <div className={styles.caseStudyInfo}>
          <div className={styles.caseStudyContent}>
            <h1 className={styles.heading}>{data?.subtitle}</h1>
            {/* <div className={styles.heading}> */}
            {/* </div> */}
            <div className={styles.caseStudyTags}>
              {data?.projectFocus?.categories?.map(
                (item: any, index: number) => (
                  <div key={index} className={styles.Tags}>
                    <p>{item}</p>
                  </div>
                ),
              )}
            </div>
          </div>
          <div className={styles.caseStudyFaq}>
            {/* overview */}
            <div
              className={styles.caseStudyDiv}
              onClick={() => handleQuestion("overview")}>
              <div className={styles.faqQues}>
                <p>{data?.overview?.title}</p>
                <div className={styles.arrow}>
                  <p>
                    {state === "overview" ? (
                      <div className={styles.icon}>
                        <span className={styles.line1}></span>
                      </div>
                    ) : (
                      <div className={styles.icon}>
                        <img src='/down-right-1.png' alt='down-right' />
                      </div>
                    )}
                  </p>
                </div>
              </div>
              <div
                className={`${styles.faqAns} ${
                  state === "overview" ? styles.open : ""
                }`}>
                <p>{data?.overview?.description}</p>
              </div>
            </div>

            {/* problem */}
            <div
              className={styles.caseStudyDiv}
              onClick={() => handleQuestion("problem")}>
              <div className={styles.faqQues}>
                <p>{data?.problem?.title}</p>
                <div className={styles.arrow}>
                  <p>
                    {state === "problem" ? (
                      <div className={styles.icon}>
                        <span className={styles.line1}></span>
                      </div>
                    ) : (
                      <div className={styles.icon}>
                        <img src='/down-right-1.png' alt='down-right' />
                      </div>
                    )}
                  </p>
                </div>
              </div>
              <div
                className={`${styles.faqAns} ${
                  state === "problem" ? styles.open : ""
                }`}>
                <p>{data?.problem?.description}</p>
              </div>
            </div>

            {/* solution */}
            <div
              className={styles.caseStudyDiv}
              onClick={() => handleQuestion("solution")}>
              <div className={styles.faqQues}>
                <p>{data?.solution?.title}</p>
                <div className={styles.arrow}>
                  <p>
                    {state === "solution" ? (
                      <div className={styles.icon}>
                        <span className={styles.line1}></span>
                      </div>
                    ) : (
                      <div className={styles.icon}>
                        <img src='/down-right-1.png' alt='down-right' />
                      </div>
                    )}
                  </p>
                </div>
              </div>
              <div
                className={`${styles.faqAns} ${
                  state === "solution" ? styles.open : ""
                }`}>
                <p>{data?.solution?.description}</p>
              </div>
            </div>

            {/* impact */}
            <div
              className={styles.caseStudyDiv}
              onClick={() => handleQuestion("impact")}>
              <div className={styles.faqQues}>
                <p>{data?.impact?.title}</p>
                <div className={styles.arrow}>
                  <p>
                    {state === "impact" ? (
                      <div className={styles.icon}>
                        <span className={styles.line1}></span>
                      </div>
                    ) : (
                      <div className={styles.icon}>
                        <img src='/down-right-1.png' alt='down-right' />
                      </div>
                    )}
                  </p>
                </div>
              </div>
              <div
                className={`${styles.faqAns} ${
                  state === "impact" ? styles.open : ""
                }`}>
                <p>{data?.impact?.description}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/*media section  */}
      <div className={styles.caseStudyMedia}>
        {data?.imageArray?.map((row: any) => {
          const isDouble = row.images.length === 2;

          return (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.4 }}
              key={row._id}
              className={`${styles.row} ${
                isDouble ? styles.gridRow : styles.singleRow
              }`}>
              {row.images.map((item: any, index: number) => {
                const file = item?.url || item;

                const isVideo =
                  typeof file === "string" && /\.(mp4|webm|ogg)$/i.test(file);

                const src = `${process.env.PUBLIC_IMAGE_URL}/${file}`;

                return isVideo ? (
                  <video
                    key={index}
                    src={src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={styles.media}
                  />
                ) : (
                  <img
                    key={index}
                    src={src}
                    alt={item?.alt}
                    className={styles.media}
                  />
                );
              })}
            </motion.div>
          );
        })}
      </div>

      {/* seo work */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.4 }}
        className={styles.seoContent}>
        {/* <div className={styles.seoMainTitle}>
          <span>{data?.seoContent?.title}</span>
          <div
            className={styles.seoDescription}
            dangerouslySetInnerHTML={{
              __html: data?.seoContent?.description || "",
            }}
          />
        </div> */}

        <div className={styles.seoMainTitle}>
          <span>{data?.seoContent?.title}</span>

          {/* ✅ html-react-parser replaces dangerouslySetInnerHTML */}
          <div className={styles.seoDescription}>
            {parse(data?.seoContent?.description || "", parseOptions)}
          </div>
        </div>

        <div className={styles.caseStudyTags}>
          {data?.seoContent?.keywords?.map((item: any, index: number) => (
            <div key={index} className={styles.Tags}>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default NewcaseStudies;
