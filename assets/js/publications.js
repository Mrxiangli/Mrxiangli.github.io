const viewer = document.querySelector(".figure-viewer");
if (viewer?.showModal) {
  const canvas = viewer.querySelector(".figure-canvas");
  const zoom = viewer.querySelector(".figure-zoom");
  const image = canvas.querySelector("img");
  const description = viewer.querySelector("#figure-description");

  function setZoom(enlarged) {
    zoom.setAttribute("aria-pressed", String(enlarged));
    canvas.classList.toggle("zoomed", enlarged);
    canvas.tabIndex = enlarged ? 0 : -1;
  }

  document.querySelectorAll(".publication-figure").forEach(link => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      description.textContent = link.querySelector("img").alt;
      setZoom(false);
      viewer.showModal();
    });
  });

  const toggleZoom = () => setZoom(!canvas.classList.contains("zoomed"));
  zoom.addEventListener("click", toggleZoom);
  image.addEventListener("click", toggleZoom);
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}

document.querySelectorAll(".publication-links button").forEach(button => {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
  });
});

document.querySelectorAll(".copy-citation").forEach(button => {
  const code = button.parentElement.querySelector("code");
  const label = button.innerHTML;
  button.addEventListener("click", async () => {
    const chinese = document.documentElement.lang === "zh";
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = chinese ? "已复制" : "Copied";
    } catch {
      // Selecting the text still allows a manual copy in restricted browsers.
      window.getSelection().selectAllChildren(code);
      button.textContent = chinese ? "请手动复制" : "Copy selected text";
    }
    setTimeout(() => { button.innerHTML = label; }, 2000);
  });
});

const search = document.getElementById("paper-search");
if (search) {
  const year = document.getElementById("paper-year");
  const results = document.getElementById("paper-results");
  const empty = document.getElementById("no-results");
  const papers = [...document.querySelectorAll("#paper-list .publication")].map(article => {
    const fields = article.querySelectorAll(".publication-label, .publication-title, .publication-authors, .publication-venue");
    return { article, text: [...fields].map(field => field.textContent).join(" ").toLowerCase() };
  });
  const placeholder = search.placeholder;
  const allYears = year.options[0].textContent;

  function filterPapers() {
    const chinese = document.documentElement.lang === "zh";
    search.placeholder = chinese ? search.dataset.zh : placeholder;
    year.options[0].textContent = chinese ? year.options[0].dataset.zh : allYears;
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const { article, text } of papers) {
      article.hidden = (year.value && year.value !== article.dataset.year) || !terms.every(term => text.includes(term));
      if (!article.hidden) count++;
    }
    empty.hidden = count !== 0;
    results.textContent = chinese ? `找到 ${count} 篇论文` : `${count} publication${count === 1 ? "" : "s"}`;
  }
  search.addEventListener("input", filterPapers);
  year.addEventListener("change", filterPapers);
  document.addEventListener("languagechange", filterPapers);
  empty.querySelector("button").addEventListener("click", () => {
    search.value = year.value = "";
    filterPapers();
    search.focus();
  });
  filterPapers();
}
