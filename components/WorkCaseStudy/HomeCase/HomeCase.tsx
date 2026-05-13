import React from "react";
import style from "./HomeCase.module.scss";
import { Fade } from "react-awesome-reveal";

const HomeCase = ({ data }: any) => {
  function isMp4Video(url: any) {
    // Check if url is a valid string and ends with ".mp4"
    if (typeof url === "string" && url.endsWith(".mp4")) {
      return true;
    }
    return false;
  }

  // console.log("data", data?.title.split("/")[2]);
  return (
    <>
      {/* <div className={style.container}>
        <p className={style.ttl}>DALL</p>
        <h1 className={style.title}>Dall – Redefining Creativity with AI</h1>

        <div className={style.con}>
          <div className={style.subCon}>
            <p className={style.des}>
              Discover how Dall, an AI-powered mobile application, transforms
              creativity by enabling users to effortlessly generate stunning
              visuals and animations. With advanced AI capabilities, Dall caters
              to professionals and enthusiasts alike, pushing the boundaries of
              digital art.
            </p>
          </div>
          <div className={style.subCon1}>
            <h2 className={style.subtitle}>project Focus</h2>
            <div className={style.tag}>
              <p>UX Design</p>
              <p>Branding</p>
              <p>Branding</p>
              <p>Branding</p>
            </div>
          </div>
        </div>
        <div className={style.img}>
          <img src="/casestudy/1.png" alt="10turtle" />
        </div>
        <div className={style.toolCon}>
          <div className={style.toolSubCon}>
            <p className={style.toolTtl}>Industry</p>
            <p className={style.toolDes}>Artificial intelligence</p>
          </div>
          <div>
            <p className={style.toolTtl}>Tools</p>
            <p className={style.toolDes}>Figma</p>
          </div>
          <div>
            <p className={style.toolTtl}>Project Type</p>
            <p className={style.toolDes}>2024</p>
          </div>
          <div>
            <p className={style.toolTtl}>Playstore</p>
            <p className={style.toolDes1}>
              https://play.google.com/store/search?q=dall&c=apps&gl=UK
            </p>
          </div>
        </div>
        <div className={style.line}></div>
      </div> */}

      <div className={style.container}>
        {/* <Fade direction="up" triggerOnce={true}>
          <p className={style.ttl}>
            <Link href={"/"}>Home</Link> / <Link href={"/work"}>Work</Link> /{" "}
            {data?.title?.split("/")[2]}
          </p>
        </Fade> */}
        <Fade direction='up' triggerOnce={true}>
          <h1 className={style.title}>{data?.subtitle}</h1>
        </Fade>

        <div className={style.con}>
          <div className={style.subCon}>
            <Fade direction='up' triggerOnce={true}>
              <p className={style.des}>{data?.description}</p>
            </Fade>
          </div>
          <div className={style.subCon1}>
            <h2 className={style.subtitle}>Project Focus</h2>
            <Fade direction='up' triggerOnce={true}>
              <div className={style.tag}>
                {data?.projectFocus?.categories?.map((val: any, i: number) => {
                  return <p key={i}>{val}</p>;
                })}
              </div>
            </Fade>
          </div>
        </div>
        <Fade>
          <div className={style.img}>
            {!isMp4Video(data?.heroBanner) ? (
              <img
                src={`${process.env.PUBLIC_IMAGE_URL}/${data?.heroBanner}`}
                alt={`${data?.heroBanner?.alt}` || "10turtle case study"}
                loading='lazy'
              />
            ) : (
              // <video
              //   autoPlay
              //   muted
              //   loop
              //   playsInline
              //   controls={false}
              //   className={style.mainVideo}
              // >
              //   <source
              //     src={
              //       data?.heroBanner
              //         ? `${process.env.PUBLIC_IMAGE_URL}/${data?.heroBanner}`
              //         : "/casestudy/logovideo.mp4"
              //     }
              //     type="video/mp4"
              //     width="100%"
              //   />
              //   Your browser does not support the video tag.
              // </video>
              <video
                className={style.mainVideo}
                autoPlay
                muted // <-- add this
                playsInline
                loop
                controls
                controlsList='nodownload'
                poster={
                  data?.heroBannerThumb
                    ? `${process.env.PUBLIC_IMAGE_URL}/${data?.heroBannerThumb}`
                    : "/thumb.png"
                }
                preload='auto'>
                <source
                  src={
                    data?.heroBanner
                      ? `${process.env.PUBLIC_IMAGE_URL}/${data?.heroBanner}`
                      : "/casestudy/logovideo.mp4"
                  }
                  type='video/mp4'
                  width='100%'
                />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </Fade>
        <div className={style.toolCon}>
          <Fade direction='up' triggerOnce={true}>
            <div className={style.toolSubCon}>
              <p className={style.toolTtl}>Industry</p>
              <p className={style.toolDes}>{data?.projectDetails?.industry}</p>
            </div>
          </Fade>
          <Fade direction='up' triggerOnce={true}>
            <div className={style.toolSubCon}>
              <p className={style.toolTtl}>Tools we used</p>
              <div className={style.toolImg}>
                {data?.projectDetails?.tools?.map((val: string, i: number) => {
                  return (
                    <img
                      key={i}
                      src={`${process.env.PUBLIC_IMAGE_URL}/${val}`}
                      alt='10turtle'
                    />
                  );
                })}
                {/* <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.projectDetails?.tools[0]}`}
                  className={style.toolImage}
                />
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.projectDetails?.tools[1]}`}
                  className={style.toolImage}
                />
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.projectDetails?.tools[2]}`}
                  className={style.toolImage}
                />
                <img
                  src={`${process.env.PUBLIC_IMAGE_URL}/${data?.projectDetails?.tools[3]}`}
                  className={style.toolImage}
                /> */}
              </div>
            </div>
          </Fade>

          {/* <Fade direction="up" triggerOnce={true}>
            <div className={style.toolSubCon}>
              <p className={style.toolTtl}>Project Type</p>
              <p className={style.toolDes}>
                {data?.projectDetails?.projectType}
              </p>
            </div>
          </Fade> */}

          {data?.projectDetails?.projectYear && (
            <Fade direction='up' triggerOnce={true}>
              <div className={style.toolSubCon}>
                <p className={style.toolTtl}>Project Completion</p>
                <p className={style.toolDes1}>
                  {data?.projectDetails?.projectYear}
                </p>
              </div>
            </Fade>
          )}

          {data?.projectDetails?.keyMarket && (
            <Fade direction='up' triggerOnce={true}>
              <div className={style.toolSubCon}>
                <p className={style.toolTtl}>Key Market</p>
                <p className={style.toolDes1}>
                  {data?.projectDetails?.keyMarket}
                </p>
              </div>
            </Fade>
          )}
          {data?.projectDetails?.playstoreUrl && (
            <Fade direction='up' triggerOnce={true}>
              <div className={style.toolSubCon}>
                <p className={style.toolTtl}>Live Url</p>
                <a
                  href={data?.projectDetails?.playstoreUrl}
                  target='_blank'
                  rel='noopener noreferrer'>
                  <p className={style.toolDes2}>
                    {data?.projectDetails?.playstoreUrl}
                  </p>
                </a>
              </div>
            </Fade>
          )}
        </div>
        <div className={style.line}></div>
      </div>
    </>
  );
};

export default HomeCase;
