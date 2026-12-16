export interface Parts {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
export const UNITS = ["months", "days", "hours", "minutes", "seconds"] as const;
const ZERO: Parts = { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

/** Add calendar months, clamping the day (Jan 31 + 1 month = Feb 28, not Mar 3). */
function addMonths(d: Date, n: number): Date {
  const r = new Date(d);
  const day = r.getDate();
  r.setDate(1);
  r.setMonth(r.getMonth() + n);
  const last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
  r.setDate(Math.min(day, last));
  return r;
}

export function diffParts(now: Date, target: Date): Parts {
  if (now >= target) return ZERO;
  let months =
    (target.getFullYear() - now.getFullYear()) * 12 +
    (target.getMonth() - now.getMonth());
  let anchor = addMonths(now, months);
  if (anchor > target) {
    months--;
    anchor = addMonths(now, months);
  }
  const ms = target.getTime() - anchor.getTime();
  return {
    months,
    days: Math.floor(ms / 864e5),
    hours: Math.floor((ms % 864e5) / 36e5),
    minutes: Math.floor((ms % 36e5) / 6e4),
    seconds: Math.floor((ms % 6e4) / 1e3),
  };
}

import { createTicker } from "./tick-sound";

const pad = (n: number) => String(n).padStart(2, "0");

export function initCountdown(root: HTMLElement): () => void {
  const target = new Date(root.dataset.target ?? "");
  if (Number.isNaN(target.getTime())) return () => {};

  const cells = Object.fromEntries(
    UNITS.map((u) => [
      u,
      root.querySelector<HTMLElement>(`[data-unit="${u}"]`),
    ]),
  ) as Record<(typeof UNITS)[number], HTMLElement | null>;
  const sr = root.querySelector<HTMLElement>("[data-sr]");
  let timer = 0;
  let lastMinute = -1;

  const soundSrc = root.dataset.sound;
  const ticker = soundSrc ? createTicker(soundSrc) : null;
  const btn = root.querySelector<HTMLButtonElement>("[data-sound-toggle]");
  const btnLabel = btn?.querySelector<HTMLElement>("[data-sound-label]");
  let soundOn = false;

  const setUi = (text: string) => {
    btn?.setAttribute("aria-pressed", String(soundOn));
    if (btnLabel) btnLabel.textContent = text;
  };
  const onToggle = async () => {
    if (!ticker) return;
    if (soundOn) {
      soundOn = false;
      ticker.disable();
      setUi("Sound off");
      return;
    }
    const ok = await ticker.enable();
    soundOn = ok;
    setUi(ok ? "Sound on" : "Sound unavailable");
  };
  btn?.addEventListener("click", onToggle);

  const forceEnd = new URLSearchParams(location.search).has("doomed");

  const finish = () => {
    root.dataset.ended = "true";
    if (sr) sr.textContent = "The Earth is doomed.";
    if (soundOn) {
      soundOn = false;
      ticker?.disable();
    }
  };

  const render = () => {
    if (forceEnd || Date.now() >= target.getTime()) {
      finish();
      return;
    }
    const p = diffParts(new Date(), target);
    for (const u of UNITS) {
      const el = cells[u];
      const v = pad(p[u]);
      if (el && el.textContent !== v) el.textContent = v;
    }

    if (sr && p.minutes !== lastMinute) {
      lastMinute = p.minutes;
      sr.textContent = `${p.months} months, ${p.days} days, ${p.hours} hours and ${p.minutes} minutes remaining`;
    }
    if (soundOn && Date.now() < target.getTime()) ticker?.tick();

    timer = window.setTimeout(render, 1000 - (Date.now() % 1000));
  };

  const onVisibility = () => {
    clearTimeout(timer);
    if (document.hidden) {
      if (soundOn) ticker?.suspend();
    } else {
      if (soundOn) ticker?.resume();
      render();
    }
  };
  document.addEventListener("visibilitychange", onVisibility);
  render();

  return () => {
    clearTimeout(timer);
    ticker?.disable();
    btn?.removeEventListener("click", onToggle);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
