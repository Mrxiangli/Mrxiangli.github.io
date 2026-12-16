---
layout: single
author_profile: false
body_class: travel-layout
permalink: /photography/
title: Photography & Life
title_zh: 摄影与生活
---

<button id="travel-map-toggle" class="travel-control" type="button" aria-expanded="false" aria-controls="travel-map-panel" hidden>
  <span class="lang-en">Show map</span><span class="lang-zh">显示地图</span>
</button>

<div class="travel-explorer">
  <section id="travel-map-panel" class="travel-map-panel" aria-labelledby="travel-map-heading">
    <div class="travel-panel-heading">
      <h2 id="travel-map-heading"><span class="lang-en">On the map</span><span class="lang-zh">旅行足迹</span></h2>
      <button id="travel-map-reset" class="travel-control" type="button" hidden><span class="lang-en">Reset view</span><span class="lang-zh">重置视图</span></button>
    </div>
    <div id="photo-map" data-states="{{ '/assets/map/states-10m.json' | relative_url }}" class="styled-map" aria-label="Photo locations"></div>
    <p class="travel-hint"><span class="lang-en">A collection of places, near and far.<br>Choose a dot to explore an album.</span><span class="lang-zh">远近之间，皆是风景。<br>点击圆点，探索相册。</span></p>
    <p id="travel-map-error" class="travel-hint" hidden><span class="lang-en">The map is unavailable. You can still browse every album.</span><span class="lang-zh">地图暂时不可用，您仍可浏览所有相册。</span></p>
  </section>

  <section class="travel-albums" aria-labelledby="travel-albums-heading">
    <div class="travel-panel-heading">
      <h2 id="travel-albums-heading"><span class="lang-en">Photo albums</span><span class="lang-zh">旅行相册</span></h2>
      <span class="travel-count">{{ site.data.map_locations.size }} <span class="lang-en">places</span><span class="lang-zh">个地点</span></span>
    </div>
    <div id="travel-album-grid" class="travel-album-grid">
      {% for album in site.data.map_locations %}
      {% assign cover_width = album.image_width | default: 3 %}
      {% assign cover_height = album.image_height | default: 2 %}
      {% assign preview = site.data.photo_previews[album.image] %}
      <a href="{{ album.link | relative_url }}" class="travel-album" style="--photo-ratio: {{ cover_width | times: 1.0 | divided_by: cover_height }}" data-lat="{{ album.lat }}" data-lng="{{ album.lng }}" data-title="{{ album.title | escape }}">
        <div class="travel-album-image"><img src="{% if preview %}{{ preview.sources.first.path | relative_url }}{% else %}{{ album.image | relative_url }}{% endif %}" {% if preview %}srcset="{% for source in preview.sources %}{{ source.path | relative_url }} {{ source.width }}w{% unless forloop.last %}, {% endunless %}{% endfor %}" sizes="(max-width: 600px) 60vw, (max-width: 900px) 40vw, 32vw"{% endif %} alt="" loading="lazy" decoding="async" width="{{ cover_width }}" height="{{ cover_height }}"></div>
        <div class="travel-album-caption"><h3>{{ album.title }}</h3><span aria-hidden="true">↗</span></div>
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
