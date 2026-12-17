// Shared by the public page and its read-only report. Use fixed names only.
const dataStart = "2026-12-18";
const dayKey = (ms = Date.now()) => new Date(ms + 8 * 3600000).toISOString().slice(0, 10);
const options = { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" };

function counterURL(metric, day, write) {
  // Count API keys are global and public. No visitor IDs or page URLs.
  const key = "wrioste_home_20261218_" + metric + (day ? "_" + day.replaceAll("-", "") : "");
  return `https://countapi.mileshilliard.com/api/v1/${write ? "hit" : "get"}/${key}`;
}

async function readCount(metric, day) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const response = await fetch(counterURL(metric, day, false), { ...options, signal: ctrl.signal });
    const data = await response.json();
    // Unused counters do not exist until the first hit.
    if (response.status === 404 && data.error === "Key not found") return 0;
    if (!response.ok || !/^\d+$/.test(String(data.value))) throw new Error("Counter unavailable");
    return Number(data.value);
  } finally {
    clearTimeout(timer);
  }
}

function record(metric) {
  // Send once without retrying. A lost response may still have incremented the count.
  for (const day of [null, dayKey()]) {
    fetch(counterURL(metric, day, true), { ...options, keepalive: true }).catch(() => {});
  }
}

function trackPage() {
  if (location.origin !== "https://wrioste.github.io" ||
      !["/", "/index.html"].includes(location.pathname) ||
      navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  record("views");
  // Match repeated links in the intro by destination. Only send fixed metric names.
  const resources = new Map();
  for (const a of document.querySelectorAll(".paper-links a[href]")) {
    const label = a.textContent.trim();
    if (label === "Paper") resources.set(a.href, "paper");
    else if (a.hostname === "github.com") resources.set(a.href, "github");
    else if (label === "Project Page" || label === "Blog") resources.set(a.href, "project");
  }
  function trackClick(event) {
    if (event.type === "auxclick" && event.button !== 1) return;
    const metric = resources.get(event.target.closest("a[href]")?.href);
    if (metric) record(metric);
  }
  document.addEventListener("click", trackClick, true);
  document.addEventListener("auxclick", trackClick, true);
}

export { dataStart, dayKey, readCount, trackPage };
