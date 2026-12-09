// =========================================================
// CONTACT DETAILS: change these lines and every button on the site updates.
// =========================================================
const SITE = {
  // WhatsApp number in international format: digits only, no "+", no spaces.
  whatsapp: "923194869688",   // +92 319 4869688
  // Full LinkedIn profile address, e.g. "https://www.linkedin.com/in/your-name/"
  linkedin: "",               // TODO: Zain will send this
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

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") setMenu(false);
});

// ---------- Scroll reveal ----------
// Elements with class "rv" fade up once when they scroll into view.
// Skipped for visitors who turned on "reduce motion" in their settings.
const revealItems = document.querySelectorAll(".rv");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach(function (el) { el.classList.add("in"); });
} else {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  revealItems.forEach(function (el) { observer.observe(el); });
}

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
