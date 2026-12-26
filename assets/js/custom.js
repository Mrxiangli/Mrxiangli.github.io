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
