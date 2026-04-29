import styles from "./About.module.css";
import Image from "next/image";

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.grid}>
        {/* Left — visual column */}
        <div className={styles.visual}>
          <div className={styles.imageBox}>
            <div className={styles.imagePlaceholder}>
            <div className={styles.imagePlaceholder}>
              <Image
                src="/degrace.jpeg"
                alt="DeGrace"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            </div>
            <div className={styles.decorBox} />
            <div className={styles.decorDot} />
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>3+</span>
              <span className={styles.statLabel}>Years Creating</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Projects Done</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>∞</span>
              <span className={styles.statLabel}>Creative Ideas</span>
            </div>
          </div>
        </div>

        {/* Right — text column */}
        <div className={styles.text}>
          <p className="section-label">About Me</p>

          <h2 className={styles.heading}>
            A creative who lives &amp; breathes <span>visual storytelling</span>
          </h2>

          <p className={styles.body}>
            I&apos;m <strong>Tsado Mana Paul</strong>, known creatively as{" "}
            <strong className={styles.accent}>DeGrace</strong> — a passionate
            Video Editor, Graphic Designer, and Visual Artist with a strong eye
            for detail and a deep love for storytelling through visuals.
          </p>

          <p className={styles.body}>
            I specialize in transforming ideas into powerful visuals — from
            expressive drawings and artistic illustrations to clean, cinematic
            video content that connects with people and communicates meaning
            beyond words.
          </p>

          <p className={styles.body}>
            Whether it&apos;s a detailed pencil sketch, an awesome design, or a
            carefully edited video, I bring creativity, intention, and emotion
            into every piece I create. I also work with individuals and brands
            to develop visuals that stand out, tell stories, and leave a lasting
            impression.
          </p>

          <div className={styles.tags}>
            {["Video Editor", "Graphic Designer", "Visual Artist", "Content Creator", "Creative Director"].map(
              (t) => (
                <span key={t} className={styles.tag}>
                  {t}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
