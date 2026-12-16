---
permalink: /
layout: default
body_class: home
redirect_from:
  - /about/
  - /about.html
---

{% include home-intro.html %}

<div class="wrap home-sections">
  <section id="news" aria-labelledby="news-title">
    <div class="news-heading">
      <h2 class="section-title" id="news-title"><span class="lang-en">News</span><span class="lang-zh">最新动态</span></h2>
      <a class="dumpling" href="{{ '/photography/dumpling/' | relative_url }}">
        <span class="sr-only"><span class="lang-en">View Dumpling’s photo album</span><span class="lang-zh">查看 Dumpling 的相册</span></span>
      </a>
    </div>
    <ul class="news">
      {% for item in site.data.news limit:5 %}
        <li>
          <span class="news-date"><span class="lang-en">{{ item.date }}</span><span class="lang-zh">{{ item.date_zh | default: item.date }}</span></span>
          <div class="lang-en">{{ item.content | markdownify }}</div>
          <div class="lang-zh">{{ item.content_zh | default: item.content | markdownify }}</div>
        </li>
      {% endfor %}
    </ul>
  </section>
  {% for group in site.data.background %}
    {% assign category = group[0] %}
    <section id="{{ category }}" aria-labelledby="{{ category }}-title">
      <h2 class="section-title" id="{{ category }}-title">
        <span class="lang-en">{{ category | capitalize }}</span>
        <span class="lang-zh">{% if category == 'experience' %}职业经历{% else %}教育背景{% endif %}</span>
      </h2>
      {% for item in group[1] %}
        <div class="position">
          <div class="lang-en"><h3>{{ item.role }}</h3><p>{{ item.organization }}</p></div>
          <div class="lang-zh"><h3>{{ item.role_zh }}</h3><p>{{ item.organization_zh }}</p></div>
          <span class="dates lang-en">{{ item.dates }}</span>
          <span class="dates lang-zh">{{ item.dates_zh | default: item.dates }}</span>
        </div>
      {% endfor %}
    </section>
  {% endfor %}
  <section id="publications" aria-labelledby="papers-title">
    <div class="section-heading">
      <h2 class="section-title" id="papers-title"><span class="lang-en">Selected Publications</span><span class="lang-zh">代表论文</span></h2>
      <a href="{{ '/publications/' | relative_url }}"><span class="lang-en">View all</span><span class="lang-zh">查看全部</span>{% include icon.html name="right" %}</a>
    </div>
    {% include sorted-publications.html %}
    {% for pub in sorted_publications %}
      {% if pub.selected %}{% include publication-entry.html publication=pub %}{% endif %}
    {% endfor %}
  </section>
</div>
