document.addEventListener("click", function (event) {
  var toggle = event.target.closest(".publication-abstract-toggle");
  if (!toggle) return;

  var abstract = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!abstract) return;

  var expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  abstract.hidden = expanded;
});
