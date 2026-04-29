"use client";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const links = ["About", "Skills", "Work", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <a href="#hero" className={styles.logo}>
        De<span>Grace</span>
      </a>

      <nav className={`${styles.links} ${open ? styles.open : ""}`}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className={styles.link}
            onClick={() => setOpen(false)}
          >
            {l}
          </a>
        ))}
        <a href="#contact" className={styles.cta} onClick={() => setOpen(false)}>
          Hire Me
        </a>
      </nav>

      <button
        className={styles.burger}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className={open ? styles.burgerOpen : ""} />
        <span className={open ? styles.burgerOpen : ""} />
        <span className={open ? styles.burgerOpen : ""} />
      </button>
    </header>
    {/* Mobile bottom nav */}
 <nav className={styles.bottomNav}>
        <a href="#hero" className={styles.bottomLink}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
            <polyline points="9,22 9,12 15,12 15,22"/>
          </svg>
        </a>
        <div className={styles.bottomDivider}/>
        <a href="#about" className={styles.bottomLink}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </a>
        <a href="#skills" className={styles.bottomLink}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
          </svg>
        </a>
        <a href="#work" className={styles.bottomLink}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
          </svg>
        </a>
        <div className={styles.bottomDivider}/>
        <a href="#contact" className={styles.bottomCta}>Hire Me</a>
  </nav>
    </>
  );
}
