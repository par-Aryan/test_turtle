import React, { useEffect, useState } from "react";
import styles from "./HomeService.module.scss";
import axios from "axios";
import { Link } from "@remix-run/react";

export default function HomeService() {
  const [data, setData] = useState<any>([]);

  useEffect(() => {
    axios({
      method: "get",
      url: `${process.env.VITE_BASE_URL}/mainCategory/getMainCategory`,
    })
      .then((res) => {
        // Filter only the 8 specific categories you want to display
        const filteredCategories = filterRequestedCategories(res.data);
        setData(filteredCategories);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // Function to filter only the requested categories and sort them in the desired order
  const filterRequestedCategories = (allCategories: any[]) => {
    const requestedCategories = [
      "Graphics & Design",
      "UI/UX",
      "Web Development",
      "AI Services",
      "Mobile App",
      "Video & Animation",
      "Digital Marketing",
      "Blockchain & Web3",
    ];

    // Filter categories that exist in the requestedCategories array
    const filtered = allCategories.filter((item) =>
      requestedCategories.includes(item.title),
    );

    // Sort the filtered categories according to the order in requestedCategories
    return filtered.sort((a, b) => {
      return (
        requestedCategories.indexOf(a.title) -
        requestedCategories.indexOf(b.title)
      );
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Our Trusted Services</h2>
      <div className={styles.servicesGrid}>
        {data &&
          data.length > 0 &&
          data.map((service: any) => (
            <Link
              to={`/service/${service.titleUrl}`}
              key={service._id}
              className={styles.serviceCard}
            >
              <div className={styles.serviceCardInner}>
                <div className={styles.serviceIcon}>
                  <img
                    src={
                      `${process.env.PUBLIC_IMAGE_URL}/${service?.icon}` ||
                      "/homenew/service/logo.svg"
                    }
                    alt={`${service.title}-10turtle`}
                  />
                </div>
                <div className={styles.serviceContent}>
                  <div className={styles.serviceText}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    {/* <p className={styles.serviceDescription}>
                      {service.description}
                    </p> */}
                  </div>
                  <div className={styles.serviceLink}>
                    <img src="/homenew/service/arrow.png" alt="10turtle" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
      </div>
      {/* <div className={styles.allinOne}>
        <p className={styles.allinOneText}>
          Why Hire a Full Team? When You Can Have It{" "}
          <span>All in One Place!</span>
        </p>
      </div> */}
    </div>
  );
}

// import React, { useEffect, useState } from "react";
// import styles from "./HomeService.module.scss";
// import axios from "axios";

// const services = [
//   {
//     icon: "/homenew/service/logo.svg",
//     title: "Logo Design",
//     description: "Custom logos tailored for brand identity.",
//     href: "/services/logo-design",
//   },
//   {
//     icon: "/homenew/service/branding.svg",
//     title: "Branding & Identity",
//     description: "Full brand strategy, including color palettes, typography.",
//     href: "/services/branding",
//   },
//   {
//     icon: "/homenew/service/uiux.svg",
//     title: "UI/UX Design",
//     description: "Engaging and user-friendly website & interface designs.",
//     href: "/services/ui-ux",
//   },
//   {
//     icon: "/homenew/service/devlopment.svg",
//     title: "Development",
//     description: "Modern, responsive websites that drive results.",
//     href: "/services/development",
//   },
//   {
//     icon: "/homenew/service/mobileapp.svg",
//     title: "Mobile App Design",
//     description: "High-quality mobile UI/UX designs for Android & iOS apps.",
//     href: "/services/mobile-app",
//   },
//   {
//     icon: "/homenew/service/ecommerce.svg",
//     title: "E-commerce Design",
//     description: "Custom Shopify, E-Commerce & Magento store designs.",
//     href: "/services/ecommerce",
//   },
//   {
//     icon: "/homenew/service/graphics.svg",
//     title: "Graphic Designs",
//     description:
//       "Social media graphics, infographics, and custom illustrations.",
//     href: "/services/graphic-design",
//   },
//   {
//     icon: "/homenew/service/graphics1.svg",
//     title: "Motion Graphics",
//     description: "Engaging animations, explainer videos, and product promos.",
//     href: "/services/motion-graphics",
//   },
// ];

// export default function HomeService() {
//   const [data, setData] = useState<any>([]);
//   console.log("data", data);

//   useEffect(() => {
//     axios({
//       method: "get",
//       url: `${process.env.VITE_BASE_URL}/mainCategory/getMainCategory`, // Adjust env variable access
//     })
//       .then((res) => {
//         setData(res.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, []);

//   return (
//     <div className={styles.container}>
//       <div className={styles.servicesGrid}>
//         {services.map((service, index) => (
//           <div key={index} className={styles.serviceCard}>
//             <div className={styles.serviceCardInner}>
//               <div className={styles.serviceIcon}>
//                 <img src={service.icon} alt="10turtle" />
//               </div>
//               <div className={styles.serviceContent}>
//                 <div className={styles.serviceText}>
//                   <h3 className={styles.serviceTitle}>{service.title}</h3>
//                   <p className={styles.serviceDescription}>
//                     {service.description}
//                   </p>
//                 </div>
//                 <div className={styles.serviceLink}>
//                   <img src="/homenew/service/arrow.png" alt="10turtle" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
