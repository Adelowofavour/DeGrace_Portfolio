import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">

      <div className={styles.content}>
        <p className={`section-label ${styles.eyebrow}`}>
          Available for work
        </p>

        <h1 className={styles.heading}>
          Tsado Mana Paul
          <br />
          <em className={styles.aka}>DeGrace</em>
        </h1>

        <p className={styles.tagline}>
          Multidisciplinary creative turning{" "}
          <span className={styles.highlight}>ideas</span> into powerful visuals
          from expressive art to cinematic video.
        </p>

        <div className={styles.actions}>
          <a href="#work" className={styles.btnPrimary}>View My Work</a>
          <a href="#contact" className={styles.btnSecondary}>Let&apos;s Talk</a>
        </div>
      </div>

      {/* Right side image/visual */}
      <div className={styles.visual}>
        <div className={styles.imageFrame}>
          <img src="/degrace.jpeg" alt="DeGrace" className={styles.photo} />
          <div className={styles.frameAccent} />
        </div>
      </div>

      {/* Marquee strip */}
      {/* <div className={styles.marqueeWrap}>
        <div className={styles.marquee}>
          {[...Array(4)].map((_, i) => (
            <span key={i}>
              VIDEO EDITING ✦ GRAPHIC DESIGN ✦ VISUAL ART ✦ CONTENT CREATION ✦ BRANDING ✦ PHOTOGRAPHY ✦&nbsp;
            </span>
          ))}
        </div>
      </div> */}
    </section>
  );
}