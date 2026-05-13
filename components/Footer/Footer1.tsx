import React from "react";
import style from "./Footer1.module.scss";
import { Link } from "@remix-run/react";

const Footer1 = () => {
  return (
    <>
      <div className={style.footerMainDiv}>
        <div className={style.mainCon}>
          <div className={style.subCon}>
            <div className={style.leftDiv}>
              {/* <Link to={"/"}>
                <div className={style.logo}>
                  <img src="/logo.png" alt="10turtle logo" />
                </div>
              </Link> */}
              <div className={style.icon}>
                {/* <Link
                  href="https://www.facebook.com/profile.php?viewas=100000686899395&id=61570877218481"
                  target="_blank"
                >
                  <img src="/footer/social1.png" alt="10turtle" />
                </Link> */}
                <a href="https://www.youtube.com/@10turtle_com" target="_blank">
                  <img src="/footer/youtube.png" alt="YouTube - 10turtle" />
                </a>
                <a
                  href="https://www.linkedin.com/company/10-turtle"
                  target="_blank"
                >
                  <img src="/footer/linkedin.svg" alt="Linkedin - 10turtle" />
                </a>
                {/* <Link href="https://github.com/10turtle-com" target="_blank">
                  <img src="/footer/social2.png" alt="10turtle" />
                </Link> */}
                <a
                  href="https://www.instagram.com/10turtle.global/"
                  target="_blank"
                >
                  <img src="/footer/instagram.png" alt="Instagram - 10turtle" />
                </a>
                <a href="https://www.behance.net/10turtle" target="_blank">
                  <img src="/footer/behance.svg" alt="Behance - 10turtle" />
                </a>
                <a href="https://x.com/10turtle_com" target="_blank">
                  <img src="/footer/twitter.png" alt="X - 10turtle" />
                </a>
                <a href="https://in.pinterest.com/10turtle_com" target="_blank">
                  <img src="/footer/pinterest.png" alt="Pinterest - 10turtle" />
                </a>
              </div>
              <h2 className={style.title}>Book Now!</h2>
              <b className={style.titleHighlight}>
                Your Free Consultation Call.
              </b>
              <Link to={"/schedulecall"}>
                <div>
                  <button className={style.btn}>Book a Free call</button>
                </div>
              </Link>
              {/* <div className={style.addressMain}>
                <p className={style.address}>
                  802 to 810, APMC Krushi Bazaar, Ring Rd, Surat, Gujarat, India
                </p>
                <p className={style.address}>
                  Reception at ground floor, Building 8, Dubai media city,
                  Dubai, UAE
                </p>
                <p className={style.address}>
                  710 W Walnut st Watseka IL 60970, USA
                </p>
              </div> */}
            </div>

            <div className={style.rightDiv}>
              {/* <a href={"/pricing"}>
                <button className={style.subscribeBtn}>Subscribe now</button>
              </a> */}
              {/* <a href={"/schedulecall"}>
                <button className={style.btn}>Book a Free call</button>
              </a> */}

              <div className={style.content}>
                <div className={style.brow}>
                  <p className={style.mainDes}>Browse</p>
                  <div className={style.des}>
                    <Link to="/work">
                      <p>Work</p>
                    </Link>
                    {/* <Link to="/news">
                      <p>News</p>
                    </Link> */}
                    <Link to="/about">
                      <p>About</p>
                    </Link>
                    <Link to="/whyturtle">
                      <p>Why 10turtle </p>
                    </Link>
                    <Link to="/article">
                      <p>Blog </p>
                    </Link>
                  </div>
                </div>
                <div className={style.res}>
                  <p className={style.mainDes}>Resources</p>
                  <div className={style.des}>
                    <Link to="/career">
                      <p>Career</p>
                    </Link>
                    <Link to="/contact">
                      <p>Contact</p>
                    </Link>
                    <Link to="/sitemap">
                      <p>Sitemap</p>
                    </Link>
                    <Link to="https://10turtle.ai/" target="_blank">
                      <p>10turtle AI</p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Link to={"/"}>
            <div className={style.bigLogo}>
              <img
                src="/logocolor.svg"
                alt="10turtle footer logo"
                className={style.lineddd}
              />
            </div>
          </Link>
          <div className={style.line}></div>
          <div className={style.copyrgt}>
            <div className={style.copyrgtxt}>
              Copyright © 2026 by 10turtle. All rights reserved
            </div>

            <div className={style.copyrgtMenu}>
              <Link to="/terms-and-conditions">
                <p>Terms & Conditions</p>
              </Link>
              <Link to="/privacy-policy">
                <p>Privacy Policy</p>
              </Link>
              <Link to="/cookie-policy">
                <p>Cookie Policy</p>
              </Link>
              <Link to="/trust-security">
                <p>Trust & Security</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer1;

// import React from "react";
// import style from "./Footer1.module.scss";
// import Footer2 from "../HomePageNew/SeoFooter/Footer2";
// import { Link } from "@remix-run/react";

// const Footer1 = () => {
//   return (
//     <>
//       <div className={style.footerMainDiv}>
//         <div className={style.mainCon}>
//           <Footer2 />

//           <div className={style.bigLogo}>
//             <img
//               src="/footerlogo.png"
//               alt="10turtle footer logo"
//               className={style.lineddd}
//             />
//           </div>
//           <div className={style.line}></div>
//           <div className={style.copyrgt}>
//             <div className={style.copyrgtxt}>
//               Copyright © 2025 by 10turtle. All rights reserved
//             </div>

//             <div className={style.copyrgtMenu}>
//               <Link to="/terms-and-conditions">
//                 <p>Terms & Conditions</p>
//               </Link>
//               <Link to="/privacy-policy">
//                 <p>Privacy Policy</p>
//               </Link>
//               <Link to="/cookie-policy">
//                 <p>Cookie Policy</p>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Footer1;
