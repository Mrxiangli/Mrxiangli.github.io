---
permalink: /
title:
author_profile: false
analytics: true
redirect_from: 
  - /about/
  - /about.html
layout: single
body_class: academic-layout
---

{% include home-intro.html %}

## <span class="lang-en">News</span><span class="lang-zh">最新动态</span>
<div class="news-container">
  {% for item in site.data.news limit:5 %}
    <div class="news-item">
      <div class="news-date">{{ item.date }}</div>
      <div class="news-content">
        <span class="lang-en">{{ item.content | markdownify | remove: '<p>' | remove: '</p>' }}</span>
        <span class="lang-zh">{{ item.content_zh | default: item.content | markdownify | remove: '<p>' | remove: '</p>' }}</span>
      </div>
    </div>
  {% endfor %}
</div>

## <span class="lang-en">Education</span><span class="lang-zh">教育背景</span>
<div class="education-list">
  <div class="education-item">
    <div class="education-info">
      <h3><span class="lang-en">Ph.D. in Computer Engineering</span><span class="lang-zh">计算机工程博士</span></h3>
      <p><span class="lang-en">Purdue University</span><span class="lang-zh">普渡大学</span></p>
    </div>
    <div class="education-date"><span class="lang-en">2021 – Present</span><span class="lang-zh">2021 至今</span></div>
  </div>
  <div class="education-item">
    <div class="education-info">
      <h3><span class="lang-en">B.S. in Computer Engineering</span><span class="lang-zh">计算机工程学士</span></h3>
      <p><span class="lang-en">Purdue University · With Distinction</span><span class="lang-zh">普渡大学 · 优秀毕业生</span></p>
    </div>
    <div class="education-date">2015 – 2019</div>
  </div>
</div>

## <span class="lang-en">Professional Experience</span><span class="lang-zh">职业经历</span>
<div class="experience-container">
 <div class="experience-item">
    <div class="exp-info">
      <span class="lang-en"><span class="exp-role">AI/ML System Research Intern</span><span class="exp-company">Nokia Bell Lab, Murray Hill, New Jersey</span></span>
      <span class="lang-zh"><span class="exp-role">AI/ML系统研究实习生</span>, <span 
      class="exp-company">贝尔实验室, 新泽西州莫里山</span></span>
    </div>
    <div class="exp-date">
      <span class="lang-en">May 2026 – Aug 2026</span>
      <span class="lang-zh">2026年5月 – 2026年8月</span>
    </div>
  </div>
  <div class="experience-item">
    <div class="exp-info">
      <span class="lang-en"><span class="exp-role">ML Algorithm Intern</span><span class="exp-company">Futurewei Technologies, San Jose, California</span></span>
      <span class="lang-zh"><span class="exp-role">机器学习算法实习生</span><span class="exp-company">Futurewei Technologies, 加州圣何塞</span></span>
    </div>
    <div class="exp-date">
      <span class="lang-en">Sept 2025 – Dec 2025</span>
      <span class="lang-zh">2025年9月 – 2025年12月</span>
    </div>
  </div>
  <div class="experience-item">
    <div class="exp-info">
      <span class="lang-en"><span class="exp-role">ML Research Intern</span><span class="exp-company">Houston Methodist Research Institute, Houston, Texas</span></span>
      <span class="lang-zh"><span class="exp-role">机器学习研究实习生</span><span class="exp-company">休斯顿卫理公会研究所 (Houston Methodist Research Institute), 德克萨斯州休斯顿</span></span>
    </div>
    <div class="exp-date">
      <span class="lang-en">May 2023 – Aug 2023</span>
      <span class="lang-zh">2023年5月 – 2023年8月</span>
    </div>
  </div>
  <div class="experience-item">
    <div class="exp-info">
      <span class="lang-en"><span class="exp-role">Software/Control Engineer</span><span class="exp-company">Cummins Inc, Columbus, Indiana</span></span>
      <span class="lang-zh"><span class="exp-role">软件/控制工程师</span><span class="exp-company">康明斯 (Cummins Inc), 印第安纳州哥伦布</span></span>
    </div>
    <div class="exp-date">
      <span class="lang-en">June 2019 – July 2021</span>
      <span class="lang-zh">2019年6月 – 2021年7月</span>
    </div>
  </div>
</div>


## <span class="lang-en">Publications</span><span class="lang-zh">发表论文</span>
<div class="publication-list">
  {% include sorted-publications.html %}
  {% for pub in sorted_publications %}
    {% include publication-entry.html publication=pub %}
  {% endfor %}
</div>
