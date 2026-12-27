const root = document.documentElement;
const language = document.getElementById("language-switch");

language.addEventListener("click", () => {
  root.lang = root.lang === "zh" ? "en" : "zh";
  try { localStorage.setItem("site-lang", root.lang); } catch { /* Storage is optional. */ }
  document.dispatchEvent(new Event("languagechange"));
});

const siteHeader = document.querySelector(".site-header");
function updateHeader() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 0);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");

function toggleMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => {
  const open = !nav.classList.contains("is-open");
  toggleMenu(open);
  if (open) nav.querySelector("a").focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".site-header")) toggleMenu(false);
});

// A horizontal swipe uses the same controls as the keyboard and pointer.
document.querySelectorAll(".travel-hero, #photo-viewer").forEach(stage => {
  let start;
  stage.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener("touchend", event => {
    if (!start || window.visualViewport?.scale > 1) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    const direction = dx < 0 ? "next" : "previous";
    stage.querySelector(`#feature-${direction}, .viewer-${direction}`).click();
  });
});

// Match the navigation to the section just below the sticky header.
if (document.body.classList.contains("home")) {
  const links = [...nav.querySelectorAll("[data-section]")];
  const sections = links.map(link => document.getElementById(link.dataset.section));
  let current = -1;
  function highlightSection() {
    const atEnd = window.scrollY + innerHeight >= root.scrollHeight - 2;
    const threshold = Math.min(innerHeight * 0.3, 180);
    let index = 0;
    sections.forEach((section, i) => {
      if (atEnd || section.getBoundingClientRect().top <= threshold) index = i;
    });
    if (current === index) return;
    if (current >= 0) links[current].removeAttribute("aria-current");
    links[index].setAttribute("aria-current", "location");
    current = index;
  }
  window.addEventListener("scroll", highlightSection, { passive: true });
  window.addEventListener("resize", highlightSection);
  document.addEventListener("languagechange", highlightSection);
  highlightSection();
}
