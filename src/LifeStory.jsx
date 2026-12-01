import React, { useEffect, useRef } from "react";
import { PhotoFrame } from "./PhotoJournal";
import useStoryScroll from "./useStoryScroll";

const universityBadges = {
  "saint-bede": { name: "Saint Bede Academy", file: "saint-bede.png" },
  kcl: { name: "King's College London", file: "kcl.png" },
  pitt: { name: "University of Pittsburgh", file: "pitt.png" },
  nyu: { name: "New York University", file: "nyu.webp" },
  usc: { name: "University of Southern California", file: "usc.png" }
};

function UniversityBadge({ institution }) {
  const badge = universityBadges[institution];
  if (!badge) return null;
  return (
    <span className={`me-university-badge me-university-badge-${institution}`} title={badge.name}>
      <span className="me-university-badge-icon"><img src={`${import.meta.env.BASE_URL}logos/${badge.file}`} alt={badge.name} width="28" height="28" loading="lazy" /></span>
    </span>
  );
}

export default function LifeStory({ story, galleries, language, copy, onOpenPhotos }) {
  const storyRef = useRef(null);
  const indexRef = useRef(null);
  const { activeId, seenIds } = useStoryScroll(storyRef, story.chapters.map(chapter => chapter.id));
  const activeIndex = story.chapters.findIndex(chapter => chapter.id === activeId);

  useEffect(() => {
    const index = indexRef.current;
    const button = index?.querySelector('[aria-current="step"]');
    if (!index || !button || index.scrollWidth <= index.clientWidth) return;
    index.scrollTo({ left: button.offsetLeft - (index.clientWidth - button.offsetWidth) / 2, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [activeId]);

  const goToChapter = (id) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chapter = document.getElementById(`me-chapter-${id}`);
    chapter?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
    chapter?.focus({ preventScroll: true });
  };

  return (
    <section className="me-story" ref={storyRef} aria-labelledby="me-story-heading">
      <header className="me-story-heading">
        <h2 className="me-eyebrow" id="me-story-heading">{story.chaptersLabel}</h2>
      </header>
      <div className="me-story-layout">
        <nav className="me-story-index" ref={indexRef} aria-label={story.chaptersNavigation}>
          {story.chapters.map((chapter) => (
            <button type="button" key={chapter.id} className={`${chapter.accent ? `has-accent is-${chapter.accent} ` : ""}${activeId === chapter.id ? "is-active" : ""}`} aria-current={activeId === chapter.id ? "step" : undefined} aria-controls={`me-chapter-${chapter.id}`} onClick={() => goToChapter(chapter.id)}>
              <span className="me-story-index-number">{chapter.number}</span><span className="me-story-index-city">{chapter.title}</span>
            </button>
          ))}
          <div className="me-story-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(activeIndex + 1) / story.chapters.length})` }} /></div>
        </nav>
        <div className="me-story-chapters">
          {story.chapters.map((chapter) => {
            const gallery = galleries[chapter.id];
            return (
            <article className={`me-story-chapter${chapter.accent ? ` has-accent is-${chapter.accent}` : ""}${activeId === chapter.id ? " is-active" : ""}${seenIds.has(chapter.id) ? " is-seen" : ""}`} id={`me-chapter-${chapter.id}`} data-chapter={chapter.id} key={chapter.id} tabIndex={-1} aria-labelledby={`me-chapter-title-${chapter.id}`}>
              <header>
                <div className="me-chapter-heading-row">
                  <h3 id={`me-chapter-title-${chapter.id}`} className="display-font"><span>{chapter.number} — </span>{chapter.title}</h3>
                  <UniversityBadge institution={chapter.institution} />
                </div>
                <p className="me-chapter-subtitle display-font">{chapter.subtitle}</p>
              </header>
              <div className="me-chapter-content">
              <div className="me-chapter-text">
                {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {gallery && (
                <div className="me-chapter-gallery">
                  {gallery.title && <h4>{gallery.title[language]}</h4>}
                  <div className={`me-chapter-photos${gallery.photos.length === 1 ? " is-single" : ""}${gallery.photos.length === 4 ? " is-graduation" : ""}${gallery.layout === "landscape" ? " is-landscape" : ""}`} role="group" aria-label={gallery.title?.[language] ?? chapter.title}>
                    {gallery.photos.map((photo, index) => (
                      <PhotoFrame key={photo.src} photo={photo} language={language} copy={copy} onOpen={() => onOpenPhotos(gallery.photos, index)} />
                    ))}
                  </div>
                </div>
              )}
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
