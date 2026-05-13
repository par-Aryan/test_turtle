// components/Footer.js
import { Link } from "@remix-run/react";
import styles from "./Footer2.module.scss";

const Footer2 = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Left Section: Logo, Description, Social Icons, Buttons */}
        <div className={styles.footerLeft}>
          <div className={styles.logo}>
            <img src="/logo.png" alt="10turtle" />
          </div>
          <p>Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam</p>
          <div className={styles.socialIcons}>
            <a
              href="https://www.linkedin.com/company/10-turtle"
              target="_blank"
            >
              <img src="/footer/linkedin.svg" alt="Linkedin - 10turtle" />
            </a>
            <a
              href="https://www.instagram.com/10turtle.global/"
              target="_blank"
            >
              <img src="/footer/instagram.png" alt="Instagram - 10turtle" />
            </a>
            <a href="https://www.behance.net/10turtle" target="_blank">
              <img src="/footer/behance.svg" alt="Behance - 10turtle" />
            </a>
            <a href="https://x.com/10Turtle_com" target="_blank">
              <img src="/footer/twitter.png" alt="X - 10turtle" />
            </a>
          </div>
          <div className={styles.buttons}>
            <button className={styles.subscribeBtn}>Subscribe now</button>
            <button className={styles.bookBtn}>Book a call</button>
          </div>
        </div>

        {/* Right Section: Navigation Links */}
        <div className={styles.footerRight}>
          <div className={styles.navColumn}>
            <h3>10turtle</h3>
            <ul>
              <li>
                <Link to="#">Why 10turtle?</Link>
              </li>
              <li>
                <Link to="#">Our Mission</Link>
              </li>
              <li>
                <Link to="#">How it works</Link>
              </li>
              <li>
                <Link to="#">Our Work</Link>
              </li>
              <li>
                <Link to="#">Pricing</Link>
              </li>
              <li>
                <Link to="#">Reviews</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Services</h3>
            <ul>
              <li>
                <Link to="#">Graphic Designs</Link>
              </li>
              <li>
                <Link to="#">Illustrations</Link>
              </li>
              <li>
                <Link to="#">Advertisements</Link>
              </li>
              <li>
                <Link to="#">Motion Graphics</Link>
              </li>
              <li>
                <Link to="#">Web Designs</Link>
              </li>
              <li>
                <Link to="#">Presentation</Link>
              </li>
              <li>
                <Link to="#">UI/UX</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Comparisons</h3>
            <ul>
              <li>
                <Link to="#">vs DesignPickle</Link>
              </li>
              <li>
                <Link to="#">vs Flocksy</Link>
              </li>
              <li>
                <Link to="#">vs ManyPixels</Link>
              </li>
              <li>
                <Link to="#">vs Canva</Link>
              </li>
              <li>
                <Link to="#">vs Kimp</Link>
              </li>
              <li>
                <Link to="#">vs NO LIMIT Creatives</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Solutions</h3>
            <ul>
              <li>
                <Link to="#">Agencies</Link>
              </li>
              <li>
                <Link to="#">Ecommerce</Link>
              </li>
              <li>
                <Link to="#">Concept art</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="#">Careers</Link>
              </li>
              <li>
                <Link to="#">Media kit</Link>
              </li>
              <li>
                <Link to="#">10turtle for good</Link>
              </li>
              <li>
                <Link to="#">Press</Link>
              </li>
              <li>
                <Link to="#">Customer stories</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Education</h3>
            <ul>
              <li>
                <Link to="#">Guides & tutors</Link>
              </li>
              <li>
                <Link to="#">Learn advertising</Link>
              </li>
              <li>
                <Link to="#">Learn email marketing</Link>
              </li>
              <li>
                <Link to="#">Learn digital marketing</Link>
              </li>
              <li>
                <Link to="#">Learn branding</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>10turtle EDU</h3>
            <ul>
              <li>
                <Link to="#">Podcasting 101</Link>
              </li>
              <li>
                <Link to="#">Small businesses: 101</Link>
              </li>
              <li>
                <Link to="#">Social media 101</Link>
              </li>
              <li>
                <Link to="#">Startup central</Link>
              </li>
              <li>
                <Link to="#">Web development 101</Link>
              </li>
              <li>
                <Link to="#">SaaS development 101</Link>
              </li>
              <li>
                <Link to="#">Marketing 101</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Marketing mastery</h3>
            <ul>
              <li>
                <Link to="#">Agencies</Link>
              </li>
              <li>
                <Link to="#">Ecommerce</Link>
              </li>
              <li>
                <Link to="#">Healthcare</Link>
              </li>
              <li>
                <Link to="#">Educational leaders</Link>
              </li>
              <li>
                <Link to="#">Merch/POD</Link>
              </li>
              <li>
                <Link to="#">Restaurants & bars</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Help</h3>
            <ul>
              <li>
                <Link to="#">About</Link>
              </li>
              <li>
                <Link to="#">Contact us</Link>
              </li>
              <li>
                <Link to="#">Refund policy</Link>
              </li>
              <li>
                <Link to="#">AUE policy</Link>
              </li>
              <li>
                <Link to="#">Privacy policy</Link>
              </li>
              <li>
                <Link to="#">Terms of service</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navColumn}>
            <h3>Resources</h3>
            <ul>
              <li>
                <Link to="#">Affiliates</Link>
              </li>
              <li>
                <Link to="#">Partners</Link>
              </li>
              <li>
                <Link to="#">Learning center</Link>
              </li>
              <li>
                <Link to="#">Scope of service</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
