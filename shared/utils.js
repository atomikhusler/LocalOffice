/* LocalOffice Shared Utilities (v3.1.0)
   Place at: shared/utils.js
   Exposed as window.LocalOffice (standard script, works on both GitHub Pages & file://)
*/

(function (global) {
  "use strict";

  const THEME_KEY = "localoffice_theme";
  const DB_NAME = "LocalOfficeDB";
  const DB_VERSION = 1;
  const STORE_NAME = "kv_store";
  const HANDOFF_KEY = "__handoff_file__";

  const DEVELOPER = {
    name: "Sahil Kumar Rout",
    initials: "SR",
    role: "Creator, LocalOffice",
    tagline: "Private, offline office tools — built to run fast on your device, with zero uploads.",
    thanks: "Thank you for using LocalOffice.",
    photoFile: "assets/Sahil.png",
    autoCloseMs: 6000
  };

  function _rootPrefix() {
    return /\/tools\/[^/]*$/i.test(global.location.pathname) ? "../" : "./";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ============================================================
  // 1. Flagship Minimal Developer Spotlight Modal & Auto-Footer
  // ============================================================
  function _ensureSpotlightStyles() {
    if (document.getElementById("lo-dev-styles")) return;
    const style = document.createElement("style");
    style.id = "lo-dev-styles";
    style.textContent = `
      .lo-dev-footer {
        max-width: 1120px;
        margin: 28px auto 0;
        padding: 18px 18px 34px;
        border-top: 1px solid var(--border, rgba(255,255,255,0.08));
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        font-size: 0.78rem;
        color: var(--muted, #a1a1aa);
      }
      .lo-dev-trigger {
        background: none;
        border: none;
        padding: 0;
        font: inherit;
        color: var(--text, #f4f4f5);
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: color 0.15s ease;
      }
      .lo-dev-trigger:hover { color: var(--accent, #3b82f6); }

      .lo-dev-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9998;
        background: rgba(5, 6, 10, 0.76);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        opacity: 0;
        transition: opacity 0.25s ease;
      }
      .lo-dev-backdrop.open { opacity: 1; }

      .lo-dev-card {
        position: relative;
        width: 100%;
        max-width: 360px;
        border-radius: 22px;
        padding: 34px 26px 26px;
        text-align: center;
        overflow: hidden;
        background:
          radial-gradient(280px 160px at 50% 0%, rgba(59, 130, 246, 0.16), transparent 72%),
          linear-gradient(180deg, #141418 0%, #0d0d11 100%);
        color: #f4f4f5;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 32px 64px -16px rgba(0, 0, 0, 0.85);
        transform: translateY(16px) scale(0.94);
        opacity: 0;
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
      }
      [data-theme="light"] .lo-dev-card {
        background:
          radial-gradient(280px 160px at 50% 0%, rgba(37, 99, 235, 0.08), transparent 72%),
          linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        color: #0f172a;
        border-color: rgba(15, 23, 42, 0.1);
        box-shadow: 0 28px 60px -16px rgba(15, 23, 42, 0.22);
      }
      .lo-dev-backdrop.open .lo-dev-card {
        transform: translateY(0) scale(1);
        opacity: 1;
      }

      .lo-dev-close {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.05);
        color: inherit;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        display: grid;
        place-items: center;
        opacity: 0.75;
        transition: opacity 0.15s, background 0.15s;
      }
      [data-theme="light"] .lo-dev-close {
        border-color: rgba(15, 23, 42, 0.12);
        background: rgba(15, 23, 42, 0.04);
      }
      .lo-dev-close:hover { opacity: 1; }

      .lo-avatar-frame {
        width: 104px;
        height: 104px;
        margin: 2px auto 18px;
        border-radius: 50%;
        padding: 3px;
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(59, 130, 246, 0.35));
        box-shadow: 0 12px 30px -8px rgba(59, 130, 246, 0.35);
        transform: scale(0.86);
        opacity: 0;
        transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.08s, opacity 0.35s ease 0.08s;
      }
      .lo-dev-backdrop.open .lo-avatar-frame {
        transform: scale(1);
        opacity: 1;
      }
      .lo-avatar-inner {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        overflow: hidden;
        background: #121216;
        display: grid;
        place-items: center;
      }
      .lo-avatar-inner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center top;
        display: block;
      }
      .lo-avatar-fallback {
        font-size: 1.85rem;
        font-weight: 800;
        letter-spacing: -0.03em;
        background: linear-gradient(135deg, #60a5fa, #34d399);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .lo-dev-name {
        font-size: 1.28rem;
        font-weight: 750;
        letter-spacing: -0.03em;
        margin-bottom: 3px;
      }
      .lo-dev-role {
        font-size: 0.78rem;
        font-weight: 600;
        color: #60a5fa;
        margin-bottom: 14px;
      }
      [data-theme="light"] .lo-dev-role { color: #2563eb; }

      .lo-dev-tagline {
        font-size: 0.86rem;
        line-height: 1.55;
        color: #a1a1aa;
        margin-bottom: 18px;
      }
      [data-theme="light"] .lo-dev-tagline { color: #475569; }

      .lo-dev-thanks {
        font-size: 0.78rem;
        font-weight: 500;
        color: #71717a;
        padding-top: 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .lo-dev-thanks {
        border-top-color: rgba(15, 23, 42, 0.08);
        color: #64748b;
      }

      .lo-dev-progress {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2.5px;
        width: 100%;
        background: linear-gradient(90deg, #3b82f6, #10b981);
        transform-origin: left center;
        transform: scaleX(1);
      }
    `;
    document.head.appendChild(style);
  }

  function openDeveloperSpotlight() {
    _ensureSpotlightStyles();
    const existing = document.getElementById("lo-dev-backdrop");
    if (existing) existing.remove();

    const photoSrc = `${_rootPrefix()}${DEVELOPER.photoFile}`;

    const backdrop = document.createElement("div");
    backdrop.id = "lo-dev-backdrop";
    backdrop.className = "lo-dev-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", `About ${DEVELOPER.name}`);

    backdrop.innerHTML = `
      <div class="lo-dev-card">
        <button type="button" class="lo-dev-close" id="loDevCloseBtn" title="Close (Esc)" aria-label="Close">✕</button>

        <div class="lo-avatar-frame">
          <div class="lo-avatar-inner" id="loAvatarInner">
            <img src="${escapeHtml(photoSrc)}" alt="${escapeHtml(DEVELOPER.name)}" id="loDevImg" />
          </div>
        </div>

        <div class="lo-dev-name">${escapeHtml(DEVELOPER.name)}</div>
        <div class="lo-dev-role">${escapeHtml(DEVELOPER.role)}</div>
        <p class="lo-dev-tagline">${escapeHtml(DEVELOPER.tagline)}</p>
        <div class="lo-dev-thanks">${escapeHtml(DEVELOPER.thanks)}</div>

        <div class="lo-dev-progress" id="loDevProgress"></div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const imgEl = backdrop.querySelector("#loDevImg");
    const avatarInner = backdrop.querySelector("#loAvatarInner");
    imgEl.addEventListener("error", () => {
      avatarInner.innerHTML = `<span class="lo-avatar-fallback">${escapeHtml(DEVELOPER.initials)}</span>`;
    });

    requestAnimationFrame(() => backdrop.classList.add("open"));

    let elapsed = 0;
    let paused = false;
    let lastTs = performance.now();
    let rafId = null;
    let closed = false;

    const barEl = backdrop.querySelector("#loDevProgress");
    const cardEl = backdrop.querySelector(".lo-dev-card");

    function closeSpotlight() {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", onKey);
      backdrop.classList.remove("open");
      setTimeout(() => backdrop.remove(), 240);
    }

    function onKey(e) {
      if (e.key === "Escape") closeSpotlight();
    }
    document.addEventListener("keydown", onKey);

    backdrop.querySelector("#loDevCloseBtn").addEventListener("click", closeSpotlight);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeSpotlight();
    });

    cardEl.addEventListener("pointerenter", () => { paused = true; });
    cardEl.addEventListener("pointerleave", () => {
      paused = false;
      lastTs = performance.now();
    });

    function tick(now) {
      if (closed) return;
      const dt = now - lastTs;
      lastTs = now;
      if (!paused) {
        elapsed += dt;
        const remain = Math.max(0, 1 - elapsed / DEVELOPER.autoCloseMs);
        barEl.style.transform = `scaleX(${remain.toFixed(4)})`;
        if (remain <= 0) {
          closeSpotlight();
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function injectDeveloperFooter() {
    _ensureSpotlightStyles();
    if (document.querySelector(".footer") || document.querySelector(".lo-dev-footer")) return;
    const footer = document.createElement("footer");
    footer.className = "lo-dev-footer";
    footer.innerHTML = `
      <span>100% on-device • Zero uploads</span>
      <button type="button" class="lo-dev-trigger" title="About the developer">
        <span>Developed by ${escapeHtml(DEVELOPER.name)}</span>
        <span aria-hidden="true">↗</span>
      </button>
    `;
    footer.querySelector(".lo-dev-trigger").addEventListener("click", openDeveloperSpotlight);
    document.body.appendChild(footer);
  }

  // ============================================================
  // 2. Toast & Download Helpers
  // ============================================================
  let _toastTimer = null;
  function showToast(message, durationMs = 3200) {
    let el = document.getElementById("lo-global-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "lo-global-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      Object.assign(el.style, {
        position: "fixed",
        bottom: "22px",
        left: "50%",
        transform: "translateX(-50%) translateY(16px)",
        background: "var(--surface, #121216)",
        color: "var(--text, #f4f4f5)",
        border: "1px solid var(--accent, #3b82f6)",
        padding: "10px 18px",
        borderRadius: "10px",
        fontSize: "0.85rem",
        fontWeight: "600",
        boxShadow: "0 14px 32px rgba(0, 0, 0, 0.45)",
        opacity: "0",
        pointerEvents: "none",
        zIndex: "9999",
        maxWidth: "min(92vw, 460px)",
        textAlign: "center",
        transition: "opacity 0.2s ease, transform 0.2s ease"
      });
      document.body.appendChild(el);
    }
    el.textContent = String(message);
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateX(-50%) translateY(0)";
    });
    clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(-50%) translateY(16px)";
    }, durationMs);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // ============================================================
  // 3. IndexedDB "Send to Next Tool" Handoff Engine
  // ============================================================
  function _openHandoffDb() {
    if (!("indexedDB" in global)) return Promise.resolve(null);
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function handoffSend(blob, filename, targetToolHref) {
    const db = await _openHandoffDb();
    if (!db) {
      showToast("Browser storage unavailable for direct handoff. Download the file instead.");
      return false;
    }
    const payload = {
      blob,
      filename: filename || "document",
      type: blob.type || "application/octet-stream",
      ts: Date.now()
    };
    const saved = await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(payload, HANDOFF_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
    db.close();
    if (!saved) {
      showToast("Could not stage file for handoff. Download it instead.");
      return false;
    }
    const sep = targetToolHref.includes("?") ? "&" : "?";
    global.location.href = `${targetToolHref}${sep}handoff=1`;
    return true;
  }

  async function handoffReceive() {
    const params = new URLSearchParams(global.location.search);
    if (params.get("handoff") !== "1") return null;

    try {
      params.delete("handoff");
      const qs = params.toString();
      const cleanUrl = `${global.location.pathname}${qs ? "?" + qs : ""}${global.location.hash}`;
      global.history.replaceState({}, "", cleanUrl);
    } catch (_) {}

    const db = await _openHandoffDb();
    if (!db) return null;

    const payload = await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(HANDOFF_KEY);
        req.onsuccess = () => {
          const val = req.result || null;
          store.delete(HANDOFF_KEY);
          resolve(val);
        };
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    db.close();

    if (!payload || !payload.blob) return null;
    return new File([payload.blob], payload.filename || "document", {
      type: payload.type || payload.blob.type || "application/octet-stream",
      lastModified: payload.ts || Date.now()
    });
  }

  // ============================================================
  // 4. Theme, Network, Formatting & PDF.js Worker Helpers
  // ============================================================
  function initTheme(toggleBtnId) {
    const htmlEl = document.documentElement;
    const btn = toggleBtnId ? document.getElementById(toggleBtnId) : null;

    function apply(theme) {
      htmlEl.setAttribute("data-theme", theme);
      if (btn) btn.textContent = theme === "dark" ? "☀ Light" : "🌙 Dark";
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", theme === "dark" ? "#09090b" : "#f6f8fb");
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (_) {}
    }

    let saved = "dark";
    try {
      saved = localStorage.getItem(THEME_KEY) || "dark";
    } catch (_) {}
    apply(saved);

    if (btn) {
      btn.addEventListener("click", () => {
        const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", injectDeveloperFooter, { once: true });
    } else {
      injectDeveloperFooter();
    }
  }

  function initNetworkStatus(pillId, textId) {
    const pill = document.getElementById(pillId);
    const text = document.getElementById(textId);
    if (!pill || !text) return;

    function update() {
      const online = navigator.onLine;
      pill.classList.toggle("offline", !online);
      text.textContent = online ? "Online • 100% Local" : "Offline Mode Active";
    }
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    update();
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function parsePageRange(input, maxPage) {
    const pages = new Set();
    const invalidTokens = [];
    if (!input || !input.trim()) return { pages, invalidTokens };

    const tokens = input.split(",").map((t) => t.trim()).filter(Boolean);
    for (const token of tokens) {
      const rangeMatch = token.match(/^(\d+)\s*-\s*(\d+)$/);
      const singleMatch = token.match(/^(\d+)$/);

      if (rangeMatch) {
        let start = parseInt(rangeMatch[1], 10);
        let end = parseInt(rangeMatch[2], 10);
        if (start > end) [start, end] = [end, start];
        const clampedStart = Math.max(1, start);
        const clampedEnd = Math.min(maxPage, end);
        if (clampedStart > maxPage || clampedEnd < 1) {
          invalidTokens.push(token);
        } else {
          for (let p = clampedStart; p <= clampedEnd; p++) pages.add(p);
          if (start < 1 || end > maxPage) invalidTokens.push(`${token} (clamped)`);
        }
      } else if (singleMatch) {
        const p = parseInt(singleMatch[1], 10);
        if (p >= 1 && p <= maxPage) {
          pages.add(p);
        } else {
          invalidTokens.push(token);
        }
      } else {
        invalidTokens.push(token);
      }
    }
    return { pages, invalidTokens };
  }

  function formatPageRange(pageNumbers) {
    const sorted = Array.from(new Set(pageNumbers)).sort((a, b) => a - b);
    if (sorted.length === 0) return "";

    const parts = [];
    let start = sorted[0];
    let prev = sorted[0];

    for (let i = 1; i < sorted.length; i++) {
      const curr = sorted[i];
      if (curr === prev + 1) {
        prev = curr;
      } else {
        parts.push(start === prev ? `${start}` : `${start}-${prev}`);
        start = curr;
        prev = curr;
      }
    }
    parts.push(start === prev ? `${start}` : `${start}-${prev}`);
    return parts.join(", ");
  }

  function loadPrefs(key, defaults = {}) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
    } catch (_) {
      return { ...defaults };
    }
  }

  function savePrefs(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
  }

  async function configurePdfWorker(workerUrl) {
    if (typeof global.pdfjsLib === "undefined") return;
    const url =
      workerUrl ||
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Worker fetch failed");
      const blob = new Blob([await res.text()], { type: "application/javascript" });
      global.pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(blob);
    } catch (err) {
      console.warn("PDF.js worker fallback active:", err);
    }
  }

  global.LocalOffice = {
    escapeHtml,
    showToast,
    downloadBlob,
    handoffSend,
    handoffReceive,
    openDeveloperSpotlight,
    injectDeveloperFooter,
    initTheme,
    initNetworkStatus,
    formatBytes,
    parsePageRange,
    formatPageRange,
    loadPrefs,
    savePrefs,
    configurePdfWorker
  };
})(window);
