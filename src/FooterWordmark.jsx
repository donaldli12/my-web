function trackHighlight(event) {
  if (event.pointerType === "touch") return;

  const text = event.currentTarget;
  const bounds = text.getBoundingClientRect();
  text.style.setProperty(
    "--wordmark-highlight",
    `${event.clientX - bounds.left}px ${event.clientY - bounds.top}px`
  );
}

export default function FooterWordmark({ name }) {
  return (
    <div className="footer-wordmark" aria-hidden="true">
      <span className="footer-wordmark-text" data-name={name} onPointerMove={trackHighlight}>
        {name}
      </span>
    </div>
  );
}
