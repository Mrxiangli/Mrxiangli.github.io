---
permalink: /blog/llm-inference-basic/
title: Introduction to Large Language Model Inference
title_zh: 大语言模型推理入门
---

<div class="lang-en">
  <p>When you ask a language model to summarize a paper, it uses what it learned during training to generate a response. This process is called <strong>inference</strong>. The same process powers question answering, code completion, and translation. The model’s weights stay fixed throughout.</p>
  <h2>From prompt to first token</h2>
  <p>The model receives your instructions and the paper as a sequence of tokens. A token can represent a word, part of a word, or a punctuation mark. During <strong>prefill</strong>, the model processes the whole prompt and predicts the first token of the summary.</p>
  <h2>Generating the rest of the response</h2>
  <p>During <strong>decoding</strong>, the model uses the first token and the prompt to predict the next token. Each new token becomes part of the context for the next prediction. This repeats until the model generates a stop token or reaches a limit such as the maximum response length.</p>
  <p>This distinction matters when serving many users. A long paper can take time to process, while someone already reading a response expects new tokens to arrive steadily. My work on <a href="{{ '/publications/ascendra/' | relative_url }}">PaceServe</a> explores how to schedule these two kinds of computation together.</p>
</div>
<div class="lang-zh">
  <p>当你请语言模型总结一篇论文时，模型会运用训练中学到的知识生成回答。这个过程称为<strong>推理</strong>。问答、代码补全和翻译也都依赖这一过程。推理过程中模型的权重保持不变。</p>
  <h2>从提示词到第一个词元</h2>
  <p>你的指令和论文会被转换成一串词元。每个词元可以是一个词、词的一部分或一个标点。在<strong>预填充（prefill）</strong>阶段，模型处理整个输入序列，预测摘要的第一个词元。</p>
  <h2>逐步生成回答</h2>
  <p>在<strong>解码（decoding）</strong>阶段，模型根据输入和已生成的词元预测下一个词元。新生成的词元会成为下一次预测的上下文。这个过程持续到模型生成停止词元或达到最大回答长度等限制。</p>
  <p>同时为多位用户服务时，这两个阶段的差异很重要。处理一篇长论文需要时间，已经开始阅读回答的用户则希望后续词元稳定地出现。我在 <a href="{{ '/publications/ascendra/' | relative_url }}">PaceServe</a> 中研究了如何协调这两类计算任务。</p>
</div>
