import { useEffect, useState } from "react";

export default function useStoryScroll(storyRef, chapterIds) {
  const firstId = chapterIds[0];
  const [activeId, setActiveId] = useState(firstId);
  const [seenIds, setSeenIds] = useState(() => new Set([firstId]));
  const chapterKey = chapterIds.join("|");

  useEffect(() => {
    const section = storyRef.current;
    const scroller = section?.closest(".app-shell");
    if (!section || !scroller) return;
    const chapters = [...section.querySelectorAll(".me-story-chapter")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const activationLine = scroller.getBoundingClientRect().top + Math.min(scroller.clientHeight * 0.4, 340);
      let current = chapters[0];
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top <= activationLine) current = chapter;
      }
      if (!current) return;
      const id = current.dataset.chapter;
      setActiveId(previous => previous === id ? previous : id);
      setSeenIds(previous => previous.has(id) ? previous : new Set([...previous, id]));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resizeObserver = new ResizeObserver(schedule);
    chapters.forEach(chapter => resizeObserver.observe(chapter));
    update();
    return () => {
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [storyRef, chapterKey]);

  return { activeId, seenIds };
}
