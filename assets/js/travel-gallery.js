(function () {
  "use strict";
  var cards = Array.from(document.querySelectorAll(".travel-album"));
  if (!cards.length) return;

  var pageSize = 6;
  var page = 0;
  var pages = Math.ceil(cards.length / pageSize);
  var selected = -1;
  var previous = document.getElementById("travel-previous");
  var next = document.getElementById("travel-next");
  var status = document.getElementById("travel-page-status");
  var selectionStatus = document.getElementById("travel-selection-status");
  var markers = [];
  var mapPanel = document.getElementById("travel-map-panel");
  var mapToggle = document.getElementById("travel-map-toggle");
  var mobile = window.matchMedia("(max-width: 900px)");
  var mobileMapOpen = false;
  var narrowGallery = window.matchMedia("(max-width: 600px)");
  var grid = document.getElementById("travel-album-grid");
  var bounds;
  var storageKey = "photography-gallery-state";
  var saved = window.history.state && window.history.state.travelGallery;
  var currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.get("return") === "1") {
    try { saved = JSON.parse(window.sessionStorage.getItem(storageKey)) || saved; } catch (error) { /* Storage can be disabled. */ }
    currentUrl.searchParams.delete("return");
    try { window.history.replaceState(window.history.state, "", currentUrl.href); } catch (error) { /* Browsing still works without history access. */ }
  }
  if (saved && typeof saved === "object") {
    if (Number.isInteger(saved.page)) page = Math.max(0, Math.min(pages - 1, saved.page));
    if (Number.isInteger(saved.selected) && saved.selected >= 0 && saved.selected < cards.length) selected = saved.selected;
    mobileMapOpen = saved.mobileMapOpen === true;
  }

  function saveState() {
    var state = { page: page, selected: selected, mobileMapOpen: mobileMapOpen, scrollY: window.scrollY };
    try { window.sessionStorage.setItem(storageKey, JSON.stringify(state)); } catch (error) { /* Optional enhancement. */ }
    try { window.history.replaceState(Object.assign({}, window.history.state, { travelGallery: state }), ""); } catch (error) { /* Optional enhancement. */ }
  }
  window.addEventListener("pagehide", saveState);
  cards.forEach(function (card) { card.addEventListener("click", saveState); });
  if (saved && Number.isFinite(saved.scrollY) && saved.scrollY >= 0) {
    function restoreScroll() {
      requestAnimationFrame(function () { requestAnimationFrame(function () { window.scrollTo(0, saved.scrollY); }); });
    }
    if (document.readyState === "complete") restoreScroll();
    else window.addEventListener("load", restoreScroll, { once: true });
  }

  function renderPage() {
    var columns = narrowGallery.matches ? 2 : 3;
    var rows = document.createDocumentFragment();
    var row;
    cards.forEach(function (card, index) {
      card.hidden = Math.floor(index / pageSize) !== page;
      card.classList.toggle("is-selected", index === selected);
      if (index === selected) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
      if (!card.hidden) {
        if (index % pageSize % columns === 0) {
          row = document.createElement("div");
          row.className = "travel-album-row";
          rows.appendChild(row);
        }
        row.appendChild(card);
      }
    });
    grid.replaceChildren(rows);
    markers.forEach(function (marker) {
      var element = marker.getElement();
      if (element) element.classList.toggle("is-selected", marker.albumIndex === selected);
    });
    previous.disabled = page === 0;
    next.disabled = page === pages - 1;
    status.innerHTML = '<span class="lang-en">Page ' + (page + 1) + ' of ' + pages + '</span><span class="lang-zh">第 ' + (page + 1) + ' / ' + pages + ' 页</span>';
  }

  function changePage(offset) {
    page = Math.max(0, Math.min(pages - 1, page + offset));
    renderPage();
    saveState();
    // Keep keyboard focus usable when the clicked end-page button is disabled.
    if (document.activeElement === previous && previous.disabled) next.focus();
    if (document.activeElement === next && next.disabled) previous.focus();
  }
  previous.addEventListener("click", function () { changePage(-1); });
  next.addEventListener("click", function () { changePage(1); });
  document.getElementById("travel-pagination").hidden = pages <= 1;
  narrowGallery.addEventListener("change", renderPage);
  renderPage();

  function mapUnavailable() {
    document.getElementById("travel-map-error").hidden = false;
    document.getElementById("photo-map").hidden = true;
    document.getElementById("travel-map-reset").hidden = true;
  }
  if (!window.L || !window.topojson) {
    mapUnavailable();
    return;
  }

  var mapElement = document.getElementById("photo-map");
  var map = L.map(mapElement, {
    scrollWheelZoom: false, zoomSnap: 0.25, zoomDelta: 0.5,
    minZoom: 2, maxZoom: 9, zoomControl: false,
    maxBounds: [[15, -135], [58, -55]]
  }).setView([37.8, -96], 4);
  L.control.zoom({ position: "bottomright" }).addTo(map);
  // The album locations and the map are both served locally.
  fetch(mapElement.dataset.states)
    .then(function (response) { return response.json(); })
    .then(function (atlas) {
      L.geoJSON(topojson.feature(atlas, atlas.objects.states), {
        interactive: false,
        style: { color: "#fdfcf8", weight: 1, fillColor: "#bed3c9", fillOpacity: 1 },
        attribution: '<a href="https://github.com/topojson/us-atlas">U.S. Atlas</a>'
      }).addTo(map);
    })
    .catch(mapUnavailable);

  cards.forEach(function (card, index) {
    var lat = Number(card.dataset.lat);
    var lng = Number(card.dataset.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    var marker = L.marker([lat, lng], {
      title: card.dataset.title,
      alt: card.dataset.title,
      icon: L.divIcon({ className: "travel-map-dot", html: '<span></span>', iconSize: [24, 24], iconAnchor: [12, 12], popupAnchor: [0, -10] })
    }).addTo(map);
    marker.albumIndex = index;
    var popup = document.createElement("a");
    popup.href = card.href;
    popup.textContent = card.dataset.title;
    popup.addEventListener("click", saveState);
    marker.bindPopup(popup);
    marker.on("click", function () {
      selected = index;
      page = Math.floor(index / pageSize);
      renderPage();
      saveState();
      selectionStatus.textContent = card.dataset.title;
      // The selected card is directly below the optional map on small screens.
      if (mobile.matches) card.focus({ preventScroll: true });
    });
    card.addEventListener("mouseenter", function () { marker.setZIndexOffset(1000); });
    card.addEventListener("mouseleave", function () { marker.setZIndexOffset(0); });
    markers.push(marker);
  });

  if (markers.length) bounds = L.featureGroup(markers).getBounds();
  renderPage();
  function showAllPlaces() {
    if (bounds) map.fitBounds(bounds, { padding: [25, 25], maxZoom: 5, animate: false });
  }
  var reset = document.getElementById("travel-map-reset");
  reset.hidden = false;
  reset.addEventListener("click", function () {
    selected = -1;
    renderPage();
    saveState();
    map.closePopup();
    showAllPlaces();
  });

  function updateMapLayout() {
    mapToggle.hidden = !mobile.matches;
    mapPanel.hidden = mobile.matches && !mobileMapOpen;
    mapToggle.setAttribute("aria-expanded", String(!mapPanel.hidden));
    mapToggle.innerHTML = mobileMapOpen
      ? '<span class="lang-en">Hide map</span><span class="lang-zh">隐藏地图</span>'
      : '<span class="lang-en">Show map</span><span class="lang-zh">显示地图</span>';
    if (!mapPanel.hidden) {
      requestAnimationFrame(function () { map.invalidateSize(); showAllPlaces(); });
    }
  }
  mapToggle.addEventListener("click", function () {
    mobileMapOpen = !mobileMapOpen;
    updateMapLayout();
    saveState();
  });
  mobile.addEventListener("change", updateMapLayout);
  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      if (!mapPanel.hidden) map.invalidateSize();
    }).observe(document.getElementById("photo-map"));
  }
  updateMapLayout();
}());
