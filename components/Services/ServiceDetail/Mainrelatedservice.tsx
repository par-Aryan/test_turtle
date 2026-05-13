import React, { useState, useRef, Suspense, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./mainrelatedservice.module.scss";
import Faqservice from "./Faqservice";
import CaseStudyPopup from "../CaseStudyPopup/CaseStudyPopup";
const Slider = React.lazy(() => import("react-slick"));

// Sample data for the portfolio items
const portfolioItems = [
  {
    id: 1,
    title: "Black Tie Cards",
    description:
      "Redefining elegance and functionality, the Black Tie Cards website delivers a seamless user experience for customers seeking stylish event cards.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 2,
    title: "Houston Meal & Grain",
    description:
      "A modern website showcasing healthy meal options with a clean, intuitive interface.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 3,
    title: "Stylish",
    description:
      "Fashion-forward website with responsive design for all devices.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 4,
    title: "PRO Meta Algorithmic",
    description:
      "Technical website with sophisticated interface for algorithmic solutions.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 5,
    title: "Sleezyan",
    description:
      "Modern dark-themed interface for digital products and services.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 6,
    title: "Sleezyan",
    description:
      "Modern dark-themed interface for digital products and services.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 7,
    title: "Sleezyan",
    description:
      "Modern dark-themed interface for digital products and services.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
  {
    id: 8,
    title: "Sleezyan",
    description:
      "Modern dark-themed interface for digital products and services.",
    image: "/service/related.png",
    thumbnailImage: "/service/related.png",
  },
];

const features = [
  "Modern & Attractive Design",
  "Fully Responsive (Mobile, Tablet, Desktop)",
  "Complete Website Development",
  "Elementor Pro WordPress Design",
  "Website Redesign for a Fresh Look",
  "Social Media Integration",
  "Site Transfer to a New Domain or Hosting",
  "SEO-Friendly Setup",
  "Contact Forms & Social Media Links",
  "eCommerce Features with WooCommerce",
];

const Mainrelatedservice = ({ gigDataDetail }: any) => {
  const sliderRef = useRef<any>(null);
  const [selectedItem, setSelectedItem] = useState(gigDataDetail.caseStudy[0]);
  const [queekview, setQueekView] = useState(false);
  const opendivRef = useRef<any>(null);

  const [caseStudy, setCaseStudy] = useState<any>(
    gigDataDetail.caseStudy || []
  );

  useEffect(() => {
    const handler = (e: any) => {
      if (opendivRef.current && !opendivRef.current.contains(e.target)) {
        setQueekView(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  const handleThumbnailClick = (item: any, index: number) => {
    setSelectedItem(item);
    // sliderRef.current.slickGoTo(index);
  };

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1599,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1366,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },

      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 479,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 374,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.title}>About this design</h2>
        {/* <p className={styles.hello}>
          <span> Hello!</span>
          <br />
          <br />
          {gigDataDetail?.aboutDesign?.description ||
            "Looking for a professional WordPress developer to create a responsive website for your business, company, or store? You’re in the right place!"}
        </p> */}

        {/* <h2 className={styles.subTitle}>What You’ll Get:</h2> */}
        {/* <ul className={styles.features}>
          {gigDataDetail?.featureId?.insights?.map(
            (feature: any, index: number) => (
              <li key={index} className={styles.featureItem}>
                &bull; &nbsp; {feature}
              </li>
            )
          )}
        </ul> */}
        <div
          className={styles.featureItem}
          dangerouslySetInnerHTML={{
            __html: gigDataDetail?.aboutDesign,
          }}
          data-lenis-prevent
        />

        {/* <p className={styles.contact}>
          <span>Let’s talk,</span> I'm flexible with my working hours and will
          be happy to discuss your project at your earliest convenience.
        </p> */}
      </div>
      {selectedItem && (
        <div className={styles.maingalleryContainer}>
          <div className={styles.subgalleryContainer}>
            <div className={styles.galleryContainer}>
              <h2 className={styles.sectionTitle}>More Case Studies</h2>

              {selectedItem && (
                <div className={styles.mainDisplayArea}>
                  <div className={styles.imageContainer}>
                    <img
                      src={`${process.env.PUBLIC_IMAGE_URL}/${selectedItem.imageURL}`}
                      alt={selectedItem.title}
                      className={styles.mainImage}
                    />
                  </div>
                  <div className={styles.contentContainer}>
                    <h3 className={styles.itemTitle}>{selectedItem.title}</h3>
                    <p className={styles.itemDescription}>
                      {selectedItem.description}
                    </p>
                    <div
                      className={styles.quickViewButton}
                      onClick={() => setQueekView(!queekview)}
                    >
                      Quick View
                      <span className={styles.arrowIcon}>
                        <img src="/service/arrow.png" alt="arrow" />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className={styles.thumbnailsWrapper}>
                <Suspense fallback={<div>Loading Slider...</div>}>
                  <Slider
                    ref={sliderRef}
                    {...sliderSettings}
                    className={styles.thumbnailsSlider}
                  >
                    {caseStudy &&
                      caseStudy.length > 0 &&
                      caseStudy.map((item: any, index: number) => (
                        <div key={item._id} className={styles.thumbnailSlide}>
                          <div
                            className={`${styles.thumbnail} ${
                              selectedItem._id === item._id
                                ? styles.activeThumbnail
                                : ""
                            }`}
                            onClick={() => handleThumbnailClick(item, index)}
                          >
                            <img
                              src={`${process.env.PUBLIC_IMAGE_URL}/${item.imageURL}`}
                              alt={`${item.title} thumbnail`}
                              className={styles.thumbnailImage}
                            />
                            <p className={styles.thumbnailTitle}>
                              {item.title}
                            </p>
                          </div>
                        </div>
                      ))}
                  </Slider>
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className={styles.border}></div>

      {queekview && (
        <CaseStudyPopup
          setQueekView={setQueekView}
          opendivRef={opendivRef}
          caseStydyId={selectedItem.titleUrl}
        />
      )}
    </>
  );
};

export default Mainrelatedservice;

// import React, { useState, useRef, Suspense, useEffect } from "react";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import styles from "./mainrelatedservice.module.scss";
// import Faqservice from "./Faqservice";
// import CaseStudyPopup from "../CaseStudyPopup/CaseStudyPopup";
// const Slider = React.lazy(() => import("react-slick"));

// // Sample data for the portfolio items
// const portfolioItems = [
//   {
//     id: 1,
//     title: "Black Tie Cards",
//     description:
//       "Redefining elegance and functionality, the Black Tie Cards website delivers a seamless user experience for customers seeking stylish event cards.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 2,
//     title: "Houston Meal & Grain",
//     description:
//       "A modern website showcasing healthy meal options with a clean, intuitive interface.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 3,
//     title: "Stylish",
//     description:
//       "Fashion-forward website with responsive design for all devices.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 4,
//     title: "PRO Meta Algorithmic",
//     description:
//       "Technical website with sophisticated interface for algorithmic solutions.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 5,
//     title: "Sleezyan",
//     description:
//       "Modern dark-themed interface for digital products and services.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 6,
//     title: "Sleezyan",
//     description:
//       "Modern dark-themed interface for digital products and services.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 7,
//     title: "Sleezyan",
//     description:
//       "Modern dark-themed interface for digital products and services.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
//   {
//     id: 8,
//     title: "Sleezyan",
//     description:
//       "Modern dark-themed interface for digital products and services.",
//     image: "/service/related.png",
//     thumbnailImage: "/service/related.png",
//   },
// ];

// const features = [
//   "Modern & Attractive Design",
//   "Fully Responsive (Mobile, Tablet, Desktop)",
//   "Complete Website Development",
//   "Elementor Pro WordPress Design",
//   "Website Redesign for a Fresh Look",
//   "Social Media Integration",
//   "Site Transfer to a New Domain or Hosting",
//   "SEO-Friendly Setup",
//   "Contact Forms & Social Media Links",
//   "eCommerce Features with WooCommerce",
// ];

// const Mainrelatedservice = ({ gigDataDetail }: any) => {
//   const sliderRef = useRef<any>(null);
//   const [selectedItem, setSelectedItem] = useState(portfolioItems[0]);
//   const [queekview, setQueekView] = useState(false);
//   const opendivRef = useRef<any>(null);

//   useEffect(() => {
//     const handler = (e: any) => {
//       if (opendivRef.current && !opendivRef.current.contains(e.target)) {
//         setQueekView(false);
//       }
//     };

//     document.addEventListener("mousedown", handler);

//     return () => {
//       document.removeEventListener("mousedown", handler);
//     };
//   });

//   const handleThumbnailClick = (item: any, index: number) => {
//     setSelectedItem(item);
//     // sliderRef.current.slickGoTo(index);
//   };

//   const sliderSettings = {
//     dots: false,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 5,
//     slidesToScroll: 1,
//     arrows: true,
//     responsive: [
//       {
//         breakpoint: 1599,
//         settings: {
//           slidesToShow: 4,
//         },
//       },
//       {
//         breakpoint: 1366,
//         settings: {
//           slidesToShow: 3,
//         },
//       },
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 3,
//         },
//       },

//       {
//         breakpoint: 767,
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 479,
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 374,
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <>
//       <div className={styles.container}>
//         <h1 className={styles.title}>About this design</h1>
//         <p className={styles.hello}>
//           <span> Hello!</span>
//           <br />
//           Looking for a professional WordPress developer to create a responsive
//           website for your business, company, or store? You’re in the right
//           place!
//         </p>

//         <h2 className={styles.subTitle}>What You’ll Get:</h2>
//         <ul className={styles.features}>
//           {features.map((feature, index) => (
//             <li key={index} className={styles.featureItem}>
//               &bull; &nbsp; {feature}
//             </li>
//           ))}
//         </ul>

//         <p className={styles.contact}>
//           <span>Let’s talk,</span> I'm flexible with my working hours and will
//           be happy to discuss your project at your earliest convenience.
//         </p>
//       </div>
//       <div className={styles.maingalleryContainer}>
//         <div className={styles.subgalleryContainer}>
//           <div className={styles.galleryContainer}>
//             <h2 className={styles.sectionTitle}>Related Services</h2>

//             <div className={styles.mainDisplayArea}>
//               <div className={styles.imageContainer}>
//                 <img
//                   src={selectedItem.image}
//                   alt={selectedItem.title}
//                   className={styles.mainImage}
//                 />
//               </div>
//               <div className={styles.contentContainer}>
//                 <h3 className={styles.itemTitle}>{selectedItem.title}</h3>
//                 <p className={styles.itemDescription}>
//                   {selectedItem.description}
//                 </p>
//                 <div
//                   className={styles.quickViewButton}
//                   onClick={() => setQueekView(!queekview)}
//                 >
//                   Quick View
//                   <span className={styles.arrowIcon}>
//                     <img src="/service/arrow.png" alt="arrow" />
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <div className={styles.thumbnailsWrapper}>
//               <Suspense fallback={<div>Loading Slider...</div>}>
//                 <Slider
//                   ref={sliderRef}
//                   {...sliderSettings}
//                   className={styles.thumbnailsSlider}
//                 >
//                   {portfolioItems.map((item, index) => (
//                     <div key={item.id} className={styles.thumbnailSlide}>
//                       <div
//                         className={`${styles.thumbnail} ${
//                           selectedItem.id === item.id
//                             ? styles.activeThumbnail
//                             : ""
//                         }`}
//                         onClick={() => handleThumbnailClick(item, index)}
//                       >
//                         <img
//                           src={item.thumbnailImage}
//                           alt={`${item.title} thumbnail`}
//                           className={styles.thumbnailImage}
//                         />
//                         <p className={styles.thumbnailTitle}>{item.title}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </Slider>
//               </Suspense>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className={styles.border}></div>

//       {queekview && (
//         <CaseStudyPopup
//           setQueekView={setQueekView}
//           opendivRef={opendivRef}
//           gigDataDetail={gigDataDetail}
//         />
//       )}
//     </>
//   );
// };

// export default Mainrelatedservice;
