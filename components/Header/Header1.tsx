import React, { useState } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";
import { FiMenu } from "react-icons/fi";
import styles from "./Header1.module.scss";
import { useRouter } from "next/router";
import Link from "next/link";

const Header1 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const { pathname } = router;

  const navLinks = [
    { href: "/", text: "Home" },
    { href: "/about", text: "About Us" },
    { href: "/services", text: "Services" },
    { href: "/work", text: "Our Work" },
    { href: "/pricing", text: "Pricing" },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.navbar}>
          {/* Logo */}
          <Link href="/">
            <img src="/logo1.svg" alt="10turtle Logo" className={styles.logo} />
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.nav}>
            {navLinks.map((link) => (
              <Link
                key={link.text}
                href={link.href}
                className={`${styles.navLink} ${
                  pathname === link.href ? styles.active : ""
                }`}
              >
                {link.text}
              </Link>
            ))}
          </nav>

          {/* Contact Button */}
          <Link href="/contact">
            <div className={styles.contactBtn}>Contact Us</div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={styles.mobileBtn}
          >
            {isMenuOpen ? (
              <IoCloseCircleOutline size={24} />
            ) : (
              <FiMenu size={24} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={styles.mobileMenu}>
            {navLinks.map((link) => (
              <Link
                key={link.text}
                href={link.href}
                className={styles.mobileLink}
              >
                {link.text}
              </Link>
            ))}
            <Link href="/contact" className={styles.mobileLink}>
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header1;
