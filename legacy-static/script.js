// =========================================================
// CONTACT DETAILS: change these lines and every button on the site updates.
// =========================================================
const SITE = {
  // WhatsApp number in international format: digits only, no "+", no spaces.
  whatsapp: "923194869688",   // +92 319 4869688
  // Full LinkedIn profile address, e.g. "https://www.linkedin.com/in/your-name/"
  linkedin: "https://www.linkedin.com/in/mehar-muhammad-zain/",
  // Optional. Leave empty and the "Send an email" button stays hidden.
  email: "",
};

// ---------- WhatsApp buttons ----------
// Any link with data-wa="message" opens WhatsApp with that message already typed.
document.querySelectorAll("[data-wa]").forEach(function (link) {
  if (!SITE.whatsapp) return; // no number: the link falls back to #contact
  const message = link.getAttribute("data-wa");
  link.href = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(message);
  link.target = "_blank";
  link.rel = "noopener";
});

// ---------- LinkedIn links ----------
// Hidden until a profile address is filled in above.
document.querySelectorAll("[data-linkedin]").forEach(function (link) {
  if (!SITE.linkedin) {
    link.hidden = true;
    return;
  }
  link.href = SITE.linkedin;
  link.target = "_blank";
  link.rel = "noopener";
});

// ---------- Email buttons ----------
// Hidden until an email address is filled in above.
document.querySelectorAll("[data-email]").forEach(function (link) {
  if (!SITE.email) {
    link.hidden = true;
    return;
  }
  link.href = "mailto:" + SITE.email;
});

// ---------- Mobile menu (☰) ----------
const menuBtn = document.getElementById("menubtn");
const mainNav = document.getElementById("mainnav");

function setMenu(open) {
  mainNav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuBtn.textContent = open ? "✕" : "☰";
}

menuBtn.addEventListener("click", function () {
  setMenu(!mainNav.classList.contains("open"));
});

// Close the menu after tapping a link inside it
mainNav.addEventListener("click", function (event) {
  if (event.target.closest("a")) setMenu(false);
});

// ---------- Header dropdowns ("Company setup", "Marketplaces") ----------
// On desktop they also open on hover (handled in styles.css); a click or tap toggles them.
const dropdowns = document.querySelectorAll(".dd");

function closeDropdowns(except) {
  dropdowns.forEach(function (dd) {
    if (dd === except) return;
    dd.classList.remove("open");
    dd.querySelector(".dd-btn").setAttribute("aria-expanded", "false");
  });
}

dropdowns.forEach(function (dd) {
  const button = dd.querySelector(".dd-btn");
  button.addEventListener("click", function () {
    const open = !dd.classList.contains("open");
    closeDropdowns(dd);
    dd.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  });
  // Choosing an item closes the panel
  dd.querySelector(".dd-panel").addEventListener("click", function (event) {
    if (event.target.closest("a")) closeDropdowns();
  });
});

// Clicking anywhere outside a dropdown closes it
document.addEventListener("click", function (event) {
  if (!event.target.closest(".dd")) closeDropdowns();
});

// Close the menu and any dropdown with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
    closeDropdowns();
  }
});

// ---------- Case study tabs ----------
// Each tab button shows its own panel; arrow keys move between tabs.
document.querySelectorAll('[role="tablist"]').forEach(function (list) {
  const tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));

  function select(tab) {
    tabs.forEach(function (t) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(tab); });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
});

// ---------- Companies row: endless scroll ----------
// Copies the list once so it can loop without a gap. Visitors who turn on
// "reduce motion" (and browsers without JS) see the cards wrapped instead.
const marquee = document.querySelector(".marquee");
if (marquee && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const track = marquee.querySelector(".marquee-track");
  const list = track.querySelector(".co-list");
  const originals = Array.prototype.slice.call(list.children);
  marquee.classList.add("is-moving");
  // On very wide screens, repeat the cards until one copy is wider than the screen
  while (list.scrollWidth < window.innerWidth && originals.length) {
    originals.forEach(function (item) {
      const copy = item.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      list.appendChild(copy);
    });
  }
  const second = list.cloneNode(true);
  second.setAttribute("aria-hidden", "true");
  track.appendChild(second);
}

// ---------- Scroll reveal ----------
// Elements with class "rv" fade up once when they scroll into view.
// Skipped for visitors who turned on "reduce motion" in their settings.
const revealItems = document.querySelectorAll(".rv");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach(function (el) { el.classList.add("in"); });
} else {
  function showVisible() {
    var limit = window.innerHeight + 60;
    revealItems.forEach(function (el) {
      if (!el.classList.contains("in") && el.getBoundingClientRect().top <= limit) {
        el.classList.add("in");
      }
    });
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
  revealItems.forEach(function (el) { observer.observe(el); });
  window.addEventListener("scroll", showVisible, { passive: true });
  window.addEventListener("hashchange", function () { setTimeout(showVisible, 50); });
  window.addEventListener("beforeprint", function () {
    revealItems.forEach(function (el) { el.classList.add("in"); });
  });
  showVisible();
}

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
