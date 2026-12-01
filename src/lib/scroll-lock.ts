/** Locks page scroll and restores the exact position afterwards (iOS-safe). */
export function lockScroll(): () => void {
  const y = window.scrollY;
  const body = document.body;
  const prev = { position: body.style.position, top: body.style.top, width: body.style.width };
  window.__lenis?.stop();
  body.style.position = 'fixed';
  body.style.top = `-${y}px`;
  body.style.width = '100%';
  return () => {
    body.style.position = prev.position;
    body.style.top = prev.top;
    body.style.width = prev.width;
    window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    window.__lenis?.start();
  };
}
