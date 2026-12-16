---
title: Sitemap
title_zh: 网站地图
permalink: /sitemap/
---

<ul>
  <li><a href="{{ '/' | relative_url }}">{{ site.name }}</a></li>
  {% for entry in site.pages %}
    {% if entry.title and entry.sitemap != false and entry.url != page.url and entry.url != '/photography/album/' %}
    <li><a href="{{ entry.url | relative_url }}">{% if entry.title_zh %}<span class="lang-en">{{ entry.title }}</span><span class="lang-zh">{{ entry.title_zh }}</span>{% else %}{{ entry.title }}{% endif %}</a></li>
    {% endif %}
  {% endfor %}
</ul>
