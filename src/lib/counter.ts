const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

function format(el: HTMLElement, v: number): string {
  const dec = Number(el.dataset.dec ?? 0);
  return new Intl.NumberFormat(el.dataset.locale ?? "en-US", {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  }).format(v);
}

function animate(el: HTMLElement, duration = 1800) {
  const end = Number(el.dataset.count);
  let t0 = 0;
  const step = (t: number) => {
    t0 ||= t;
    const p = Math.min((t - t0) / duration, 1);
    el.textContent = format(el, end * easeOut(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initCounters(selector = "[data-count]") {
  const els = document.querySelectorAll<HTMLElement>(selector);
  if (!els.length || reduced()) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        animate(e.target as HTMLElement);
        io.unobserve(e.target);
      }
    },
    { threshold: 0.4 },
  );
  els.forEach((el) => {
    el.textContent = format(el, 0);
    io.observe(el);
  });
}
