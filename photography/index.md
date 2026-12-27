---
layout: default
body_class: travel-layout
permalink: /photography/
title: Photography & Life
title_zh: 摄影与生活
---

{% assign albums = site.data.map_locations %}
{% assign features = albums | where_exp: "album", "album.feature_order" | sort: "feature_order" %}
<header class="travel-hero">
  <h1 class="page__title"><span class="lang-en">{{ page.title | replace: '&', '<em>&amp;</em>' }}</span><span class="lang-zh">{{ page.title_zh }}</span></h1>
  <div class="travel-features" aria-live="polite">
    {% for album in features %}
      {% assign image = album.feature_image | default: album.image %}
      {% assign priority = 'low' %}
      {% if forloop.first %}{% assign priority = 'high' %}{% endif %}
      <a class="travel-feature" href="{{ album.link | relative_url }}"{% unless forloop.first %} hidden{% endunless %}>
        {% include travel-image.html path=image sizes="(min-width: 1200px) 1056px, 89vw" priority=priority %}
        {% include icon.html name="pin" %}
        <span>{{ album.title }}</span>
        {% include icon.html name="right" %}
      </a>
    {% endfor %}
  </div>
  <div class="feature-controls" hidden>
    <span class="feature-counter" aria-hidden="true"><span id="feature-index">01</span><span class="feature-track"></span>{{ features.size | prepend: '0' | slice: -2, 2 }}</span>
    <button type="button" id="feature-previous">
      <span class="sr-only"><span class="lang-en">Previous featured photo</span><span class="lang-zh">上一张精选照片</span></span>{% include icon.html name="right" %}
    </button>
    <button type="button" id="feature-next">
      <span class="sr-only"><span class="lang-en">Next featured photo</span><span class="lang-zh">下一张精选照片</span></span>{% include icon.html name="right" %}
    </button>
  </div>
</header>

<section class="travel-albums" aria-labelledby="travel-albums-heading">
  <div class="section-heading">
    <h2 id="travel-albums-heading" class="section-title">
      <span><span class="lang-en">Albums</span><span class="lang-zh">相册</span><sup>{{ albums.size }}</sup></span>
    </h2>
    <button id="travel-map-toggle" type="button" aria-expanded="false" aria-controls="travel-map-panel" hidden>
      {% include icon.html name="map" %}
      <span class="map-show"><span class="lang-en">Show map</span><span class="lang-zh">显示地图</span></span>
      <span class="map-hide"><span class="lang-en">Hide map</span><span class="lang-zh">隐藏地图</span></span>
    </button>
  </div>
  <div id="travel-map-panel" class="travel-map-panel" hidden>
    <div id="photo-map" data-states="{{ '/assets/map/states-10m.json' | relative_url }}" aria-label="Photo locations"></div>
    <button id="travel-map-reset" type="button" hidden><span class="lang-en">Reset view</span><span class="lang-zh">重置视图</span></button>
    <p id="travel-map-error" hidden><span class="lang-en">The map is unavailable. You can still browse every album.</span><span class="lang-zh">地图暂时不可用，您仍可浏览所有相册。</span></p>
  </div>
  <div id="travel-album-grid" class="travel-album-grid">
    {% for album in albums %}
      {% assign cover = site.data.photo_previews[album.image] %}
      {% assign cover_width = cover.width | default: album.image_width | default: 3 %}
      {% assign cover_height = cover.height | default: album.image_height | default: 2 %}
      {% assign folder = album.link | split: 'folder=' | last | append: '/' %}
      {% assign photos = site.static_files | where_exp: "file", "file.path contains folder" %}
      <a href="{{ album.link | relative_url }}" class="travel-album" style="--photo-ratio: {{ cover_width | times: 1.0 | divided_by: cover_height }}" data-lat="{{ album.lat }}" data-lng="{{ album.lng }}" data-title="{{ album.title | escape }}">
        <div class="travel-album-image">
          {% include travel-image.html path=album.image sizes="(max-width: 600px) 89vw, (min-width: 1200px) 480px, 45vw" %}
        </div>
        <div class="travel-album-caption">
          <h3>{{ album.title }}</h3>
          {% if photos.size > 0 %}
            <span class="photo-count">{% include icon.html name="photos" %}{{ photos.size }}<span class="sr-only"><span class="lang-en"> photos</span><span class="lang-zh"> 张照片</span></span></span>
          {% endif %}
        </div>
      </a>
    {% endfor %}
  </div>
  <nav id="travel-pagination" class="travel-pagination" aria-label="Album pages" hidden>
    <button id="travel-previous" type="button">{% include icon.html name="right" %}<span class="lang-en">Previous</span><span class="lang-zh">上一页</span></button>
    <span id="travel-page-status" role="status" aria-live="polite"></span>
    <button id="travel-next" type="button"><span class="lang-en">Next</span><span class="lang-zh">下一页</span>{% include icon.html name="right" %}</button>
  </nav>
  <p id="travel-selection-status" class="sr-only" role="status" aria-live="polite"></p>
</section>
