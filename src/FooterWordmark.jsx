import { useEffect, useId, useRef } from "react";

export default function FooterWordmark({ name }) {
  const filterId = useId();
  const wordmarkRef = useRef(null);
  const displacementRef = useRef(null);

  useEffect(() => {
    const wordmark = wordmarkRef.current;
    const displacement = displacementRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let lastMove = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let strength = 0;

    function clearRipple() {
      cancelAnimationFrame(frame);
      frame = 0;
      delete wordmark.dataset.rippling;
    }

    function draw(time) {
      const fade = Math.max(0, 1 - Math.max(0, time - lastMove - 70) / 520);
      if (fade === 0 || !motion.matches) {
        clearRipple();
        return;
      }

      x += (targetX - x) * 0.24;
      y += (targetY - y) * 0.24;
      wordmark.style.setProperty("--ripple-center", `${x}px ${y}px`);
      displacement.setAttribute("scale", strength * fade ** 2);
      wordmark.dataset.rippling = "";
      frame = requestAnimationFrame(draw);
    }

    function move(event) {
      if (!motion.matches || event.pointerType === "touch") return;

      const bounds = wordmark.getBoundingClientRect();
      const nextX = event.clientX - bounds.left;
      const nextY = event.clientY - bounds.top;
      strength = 32 + Math.min(22, Math.hypot(nextX - targetX, nextY - targetY) * 0.7);
      targetX = nextX;
      targetY = nextY;
      lastMove = performance.now();

      if (!frame) {
        x = targetX;
        y = targetY;
        frame = requestAnimationFrame(draw);
      }
    }

    wordmark.addEventListener("pointermove", move);
    wordmark.addEventListener("wheel", move, { passive: true });
    motion.addEventListener("change", clearRipple);
    return () => {
      wordmark.removeEventListener("pointermove", move);
      wordmark.removeEventListener("wheel", move);
      motion.removeEventListener("change", clearRipple);
      clearRipple();
    };
  }, []);

  return (
    <div className="footer-wordmark" ref={wordmarkRef} aria-hidden="true">
      <svg className="footer-wordmark-filter" width="0" height="0" focusable="false">
        <defs>
          <filter id={filterId} x="-12%" y="-30%" width="124%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency=".027 .06" numOctaves="2" seed="8" result="noise" />
            <feDisplacementMap ref={displacementRef} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <span className="footer-wordmark-solid">{name}</span>
      <span className="footer-wordmark-ripple">
        <span style={{ filter: `url(#${filterId})` }}>{name}</span>
      </span>
    </div>
  );
}
