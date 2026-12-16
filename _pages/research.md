---
permalink: /research/
title: Research
title_zh: 研究方向
---

<section class="lang-en">
  <h2>Scheduling requests for large language models</h2>
  <p class="dates">Aug 2024 – Present</p>
  <p>How can a GPU cluster serve more requests while keeping response times predictable? I study how to schedule the computation for long prompts alongside requests that are already generating tokens. <a href="{{ '/publications/ascendra/' | relative_url }}">PaceServe</a> gives urgent requests priority when they risk missing their deadline.</p>
  <h2>Brain tissue segmentation in low-contrast CT scans</h2>
  <p class="dates">Jul 2023 – Present</p>
  <p>In non-contrast CT scans, noise and weak contrast can obscure the boundaries between tissues. We developed <a href="{{ '/publications/rgcnn/' | relative_url }}">RGCNN-nnUNet</a>, a network that combines recurrent group convolutions with a 3D U-Net to identify these boundaries more consistently.</p>
</section>
<section class="lang-zh">
  <h2>大语言模型推理调度</h2>
  <p class="dates">2024年8月 至今</p>
  <p>如何让 GPU 集群在保持响应时间稳定的同时处理更多请求？我研究如何在生成新词元的同时调度长提示词的计算。当请求可能无法按时完成时，<a href="{{ '/publications/ascendra/' | relative_url }}">PaceServe</a> 会优先处理这些紧急请求。</p>
  <h2>低对比度 CT 脑组织分割</h2>
  <p class="dates">2023年7月 至今</p>
  <p>在非增强 CT 图像中，噪声和低对比度使脑组织边界难以分辨。我们开发的 <a href="{{ '/publications/rgcnn/' | relative_url }}">RGCNN-nnUNet</a> 将循环群卷积与三维 U-Net 相结合，提高了组织边界识别的稳定性。</p>
</section>
