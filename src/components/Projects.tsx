"use client";
import { useState } from "react";
import styles from "./Projects.module.css";

const categories = ["All", "True Crime", "Events", "AI Contents"];

const projects = [
  {
    id: "1",
    title: "True Crime Edit I",
    category: "True Crime",
    driveId: "18S7iBIWPUTShzicPmZuN9KBTCuJubR9m",
  },
  {
    id: "2",
    title: "True Crime Edit II",
    category: "True Crime",
    driveId: "1HZVqI9quMsfOJpsvnGTPJuqhXgfKUvyb",
  },
  {
    id: "3",
    title: "Event Coverage I",
    category: "Events",
    driveId: "1RogJx5TrUNdTL_4LOIeeL0fk9IP0JUu1",
  },
  {
    id: "4",
    title: "Event Coverage II",
    category: "Events",
    driveId: "1I6f2sXY_D4Qi9rkF6RDLAb2B_X7e6U_z",
  },
  {
    id: "5",
    title: "AI Content Edit",
    category: "AI Contents",
    driveId: "1m36xzhW8KukU2Od1GbKAFAgymuShKgb7",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [modal, setModal] = useState<string | null>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className={styles.projects} id="work">
      <div className={styles.inner}>

        <div className={styles.header}>
          <p className="section-label">Portfolio</p>
          <h2 className={styles.heading}>Selected <span>Work</span></h2>
          <p className={styles.sub}>A collection of video edits across different styles and formats.</p>
        </div>

        {/* Filter tabs */}
        <div className={styles.filters}>
          {categories.map((c) => (
            <button
              key={c}
              className={`${styles.filter} ${active === c ? styles.filterActive : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filtered.map((p) => (
            <div key={p.id} className={styles.card} onClick={() => setModal(p.driveId)}>
              <div className={styles.cardThumb}>
                <iframe
                  src={`https://drive.google.com/file/d/${p.driveId}/preview`}
                  className={styles.cardIframe}
                  allow="autoplay"
                  tabIndex={-1}
                />
                <div className={styles.cardOverlay}>
                  <div className={styles.playBtn}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5,3 19,12 5,21"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className={styles.cardInfo}>
                <span className={styles.cardCategory}>{p.category}</span>
                <h3 className={styles.cardTitle}>{p.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* View all link */}
      <div className={styles.viewAll}>
      <p className={styles.viewAllText}>Want to see more?</p>
      <a
        href="https://drive.google.com/drive/folders/18IIqZTN5arZBd4F06shHWoev4HTqj15I"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.viewAllBtn}
      >
        View Full Portfolio on Drive
      </a>
    </div>
     </div>

      {/* Modal */}
      {modal && (
        <div className={styles.modalBackdrop} onClick={() => setModal(null)}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setModal(null)}>✕</button>
            <iframe
              src={`https://drive.google.com/file/d/${modal}/preview`}
              className={styles.modalIframe}
              allow="autoplay"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}