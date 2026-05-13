import React, { useCallback, useEffect, useRef, useState } from "react";
import style from "./Footer.module.scss";
import { Link } from "@remix-run/react";

const Footer = () => {
  return (
    <>
      <div className={style.footerMainDiv}>
        <footer>
          <div className={style.footerContainer}>
            <div className={style.footerSubDiv}>
              <div className={style.footerDetails}>
                <div className={style.letstalkDiv}>
                  <h2>Let&apos;s Talk</h2>
                </div>
                <Link to="mailto:hey@10turtle.com">
                  <p>hey@10turtle.com</p>
                </Link>
                <Link to="tel:+916352275847">
                  <p>+91 6352275847</p>
                </Link>
              </div>

              <div className={style.footerRightDiv}>
                <div className={style.footerMenuDiv}>
                  <div className={style.followUsDiv}>
                    <h3>Follow us on</h3>

                    <div className={style.socialDiv}>
                      <Link to="https://dribbble.com/10turtle" target="_blank">
                        <p>Dribbble</p>
                      </Link>
                      <Link
                        to="https://www.youtube.com/@10turtle_com"
                        target="_blank"
                      >
                        <p>Youtube</p>
                      </Link>
                      <Link
                        to="https://www.facebook.com/profile.php?viewas=100000686899395&id=61570877218481"
                        target="_blank"
                      >
                        <p>Facebook</p>
                      </Link>
                      <Link to="https://linktr.ee/10turtle_com" target="_blank">
                        <p>Linktree</p>
                      </Link>
                      <Link
                        to="https://www.instagram.com/10turtle.global/"
                        target="_blank"
                      >
                        <p>Instagram</p>
                      </Link>
                      <Link
                        to="https://github.com/10turtle-com"
                        target="_blank"
                      >
                        <p>Github</p>
                      </Link>
                      <Link to="https://x.com/10Turtle_com" target="_blank">
                        <p>X</p>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className={style.quickLinksDiv}>
                  <div>
                    <ul>
                      <li>
                        <Link to="/work">
                          <p>Work</p>
                        </Link>
                      </li>
                      <li>
                        <Link to="/pricing">
                          <p>Pricing</p>
                        </Link>
                      </li>
                      <li>
                        <Link to="/news">
                          <p>News</p>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <ul>
                      <li>
                        <Link to="/about">
                          <p>About</p>
                        </Link>
                      </li>
                      <li>
                        <Link to="/contact">
                          <p>Contact</p>
                        </Link>
                      </li>
                      <li style={{ visibility: "hidden" }}>
                        <p>Privacy Policy</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className={style.line}></div>
            <div className={style.copyrgt}>
              <div className={style.copyrgtxt}>
                Copyright © 2025 by 10turtle. All rights reserved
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
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};
export default Footer;
