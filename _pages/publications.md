---
permalink: /publications/
layout: single
author_profile: false
body_class: academic-layout
---

<h1 class="research-heading"><span class="lang-en">Publications</span><span class="lang-zh">发表论文</span></h1>

<div class="publication-list">

{% include sorted-publications.html %}

{% for pub in sorted_publications %}
  {% include publication-entry.html publication=pub %}
{% endfor %}

</div>
