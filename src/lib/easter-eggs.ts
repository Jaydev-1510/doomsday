export function initTabTitle() {
  const original = document.title;
  let timer = 0;
  document.addEventListener("visibilitychange", () => {
    clearTimeout(timer);
    if (document.hidden) {
      document.title = "Doom is watching…";
    } else {
      document.title = "You came back. Wise.";
      timer = window.setTimeout(() => (document.title = original), 2800);
    }
  });
}

export function initDoomstadt(root: HTMLElement, sentinel: HTMLElement) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      root.dataset.reached = "true";
      io.disconnect();
    },
    { threshold: 0.5 },
  );
  io.observe(sentinel);
}
