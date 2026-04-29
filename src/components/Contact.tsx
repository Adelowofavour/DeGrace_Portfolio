import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.inner}>

        {/* Top label row */}
        <div className={styles.topRow}>
          <p className="section-label">Get In Touch</p>
          <div className={styles.availability}>
            <span className={styles.dot} />
            Available for projects
          </div>
        </div>

        {/* Heading */}
        <h2 className={styles.heading}>
          Let&apos;s make something <span>great.</span>
        </h2>

        <p className={styles.sub}>
          Video, design, or creative direction — reach out and let&apos;s talk.
        </p>

        {/* Contact methods */}
        <div className={styles.methods}>
          <a href="tel:+2348168187046" className={styles.method}>
            <span className={styles.methodLabel}>Phone</span>
            <span className={styles.methodValue}>+234 816 818 7046</span>
            <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
          <a href="mailto:tsadomanapaul2710@gmail.com" className={styles.method}>
            <span className={styles.methodLabel}>Email</span>
            <span className={styles.methodValue}>tsadomanapaul2710@gmail.com</span>
            <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>

        {/* Bottom row: CTA + socials */}
        <div className={styles.bottom}>
        <a href="https://wa.me/2348168187046?text=Hi%20Paul%2C%20I%27d%20like%20to%20work%20with%20you!"
          target="_blank"
          rel="noreferrer"
          className={styles.bigBtn}
        >
          Send a message
        </a>


          <div className={styles.socials}>
            <a href="https://www.instagram.com/degrace_shotit?igsh=MTVhNnJvMTBweHhqag==" target="_blank" rel="noreferrer" className={styles.social} aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
            <a href="https://x.com/Im_DeGRACE2" target="_blank" rel="noreferrer" className={styles.social} aria-label="Twitter / X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
           <a href="https://www.facebook.com/profile.php?id=100086830101974" target="_blank" rel="noreferrer" className={styles.social} aria-label="Facebook">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
          </svg>
        </a>
        <a href="https://www.tiktok.com/@degrace_shotit?_r=1&_t=ZS-95wVkT5pFyh" target="_blank" rel="noreferrer" className={styles.social} aria-label="TikTok">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z"/>
        </svg>
      </a>
          </div>
        </div>

        <p className={styles.response}>Typically responds within 24 hours</p>
      </div>
    </section>
  );
}