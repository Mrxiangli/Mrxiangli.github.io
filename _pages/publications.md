---
permalink: /publications/
title: Publications
title_zh: 发表论文
layout: default
body_class: publications-layout
---

{% include sorted-publications.html %}
<div class="section-heading archive-heading">
  <h1><span class="lang-en">Publications</span><span class="lang-zh">发表论文</span></h1>
  <a href="{{ site.author.googlescholar | escape }}">Google Scholar {% include icon.html name="external" %}</a>
</div>
<div class="paper-filter" role="search">
  <label class="search-field">
    {% include icon.html name="search" %}
    <span class="sr-only"><span class="lang-en">Search publications</span><span class="lang-zh">搜索论文</span></span>
    <input type="search" id="paper-search" placeholder="Search by title, author, or venue" data-zh="按标题、作者或会议期刊搜索">
  </label>
  <label>
    <span class="sr-only"><span class="lang-en">Publication year</span><span class="lang-zh">发表年份</span></span>
    <select id="paper-year">
      <option value="" data-zh="全部年份">All years</option>
      {% assign years = '' | split: ',' %}
      {% for pub in sorted_publications %}
        {% assign year = pub.date | date: '%Y' %}
        {% assign year = pub.year | default: year | append: '' %}
        {% assign years = years | push: year %}
      {% endfor %}
      {% assign years = years | uniq | sort | reverse %}
      {% for year in years %}<option>{{ year }}</option>{% endfor %}
    </select>
  </label>
</div>
<div id="paper-results" role="status" class="sr-only"></div>
<div id="paper-list">
  {% for pub in sorted_publications %}
    {% include publication-entry.html publication=pub %}
  {% endfor %}
</div>
<div id="no-results" hidden>
  <p><span class="lang-en">No papers match your search.</span><span class="lang-zh">未找到符合条件的论文。</span></p>
  <button type="button"><span class="lang-en">Clear filters</span><span class="lang-zh">清除筛选</span></button>
</div>
