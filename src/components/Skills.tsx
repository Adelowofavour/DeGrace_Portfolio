import styles from "./Skills.module.css";

const skills = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="23,7 16,12 23,17"/><rect x="1" y="5" width="15" height="14" rx="2"/>
      </svg>
    ),
    title: "Video Editing",
    desc: "Cinematic cuts, colour grading, motion graphics, short & long form content.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
    title: "Graphic Design",
    desc: "Visual branding, poster design, thumbnail creation, and digital illustrations.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>
      </svg>
    ),
    title: "Visual Art & Drawing",
    desc: "Expressive pencil sketches, detailed illustrations, and fine art compositions.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/>
      </svg>
    ),
    title: "Photography & Editing",
    desc: "Compelling compositions, professional retouching, and vivid colour treatment.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    title: "Content Creation",
    desc: "YouTube development, social media strategy, and audience-engaging storytelling.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ),
    title: "Creative Direction",
    desc: "Concept development, visual language crafting, and end-to-end project management.",
  },
];

export default function Skills() {
  const half = Math.ceil(skills.length / 2);
  const left = skills.slice(0, half);
  const right = skills.slice(half);

  return (
    <section className={styles.skills} id="skills">
      <div className={styles.inner}>

        <div className={styles.header}>
          <h2 className={styles.heading}>Skills & <span>Expertise</span></h2>
          <p className={styles.sub}>A multidisciplinary toolkit built for bold, purposeful creative work.</p>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            {left.map((s) => (
              <div key={s.title} className={styles.item}>
                <div className={styles.dot}>
                  <div className={styles.dotInner} />
                </div>
                <div className={styles.itemContent}>
                  <div className={styles.itemTop}>
                    <span className={styles.itemIcon}>{s.icon}</span>
                    <h3 className={styles.itemTitle}>{s.title}</h3>
                  </div>
                  <p className={styles.itemDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.divider} />

          <div className={styles.column}>
            {right.map((s) => (
              <div key={s.title} className={styles.item}>
                <div className={styles.dot}>
                  <div className={styles.dotInner} />
                </div>
                <div className={styles.itemContent}>
                  <div className={styles.itemTop}>
                    <span className={styles.itemIcon}>{s.icon}</span>
                    <h3 className={styles.itemTitle}>{s.title}</h3>
                  </div>
                  <p className={styles.itemDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}