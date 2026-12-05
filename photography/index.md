---
layout: single
author_profile: false
body_class: travel-layout
permalink: /photography/
title: Photography & Life
---

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<div class="photography-hero">
  <p class="travel-intro"><span class="lang-en">Places explored, moments collected.</span><span class="lang-zh">走过的地方，珍藏的瞬间。</span></p>
</div>

<button id="travel-map-toggle" class="travel-control" type="button" aria-expanded="false" aria-controls="travel-map-panel" hidden>
  <span class="lang-en">Show map</span><span class="lang-zh">显示地图</span>
</button>

<div class="travel-explorer">
  <section id="travel-map-panel" class="travel-map-panel" aria-labelledby="travel-map-heading">
    <div class="travel-panel-heading">
      <h2 id="travel-map-heading"><span class="lang-en">On the map</span><span class="lang-zh">旅行足迹</span></h2>
      <button id="travel-map-reset" class="travel-control" type="button" hidden><span class="lang-en">Show all places</span><span class="lang-zh">查看全部地点</span></button>
    </div>
    <p class="travel-hint"><span class="lang-en">Choose a pin to find its album.</span><span class="lang-zh">点击地图标记，查找对应相册。</span></p>
    <div id="photo-map" class="styled-map" aria-label="Photo locations"></div>
    <p id="travel-map-error" class="travel-hint" hidden><span class="lang-en">The map is unavailable. You can still browse every album.</span><span class="lang-zh">地图暂时不可用，您仍可浏览所有相册。</span></p>
  </section>

  <section class="travel-albums" aria-labelledby="travel-albums-heading">
    <div class="travel-panel-heading">
      <h2 id="travel-albums-heading"><span class="lang-en">Photo albums</span><span class="lang-zh">旅行相册</span></h2>
      <span class="travel-count">{{ site.data.map_locations.size }} <span class="lang-en">places</span><span class="lang-zh">个地点</span></span>
    </div>
    <p class="travel-hint"><span class="lang-en">Open an album to explore the photographs.</span><span class="lang-zh">打开相册，浏览旅行中的照片。</span></p>
    <div id="travel-album-grid" class="travel-album-grid">
      {% for album in site.data.map_locations %}
      <a href="{{ album.link | relative_url }}" class="travel-album" data-lat="{{ album.lat }}" data-lng="{{ album.lng }}" data-title="{{ album.title | escape }}">
        <div class="travel-album-image"><img src="{{ album.image | relative_url }}" alt="" loading="lazy" width="480" height="270"></div>
        <h3>{{ album.title }}</h3>
      </a>
      {% endfor %}
    </div>
    <nav id="travel-pagination" class="travel-pagination" aria-label="Album pages" hidden>
      <button id="travel-previous" class="travel-control" type="button"><span class="lang-en">Previous</span><span class="lang-zh">上一页</span></button>
      <span id="travel-page-status" role="status" aria-live="polite"></span>
      <button id="travel-next" class="travel-control" type="button"><span class="lang-en">Next</span><span class="lang-zh">下一页</span></button>
    </nav>
    <p id="travel-selection-status" class="sr-only" role="status" aria-live="polite"></p>
  </section>
</div>
<noscript><p>Enable JavaScript to use the interactive map and album pagination. All albums are listed above.</p></noscript>

<script>
  if (window.L) {
  var photoMap = L.map('photo-map', {
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    zoomControl: false
  }).setView([37.8, -96], 4);

  L.control.zoom({ position: 'bottomright' }).addTo(photoMap);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=cb1_5l8b_1_40223dd334755b831a8a78fc', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
  }).addTo(photoMap);
  }
</script>
<script src="{{ '/assets/js/travel-gallery.js' | relative_url }}" defer></script>
