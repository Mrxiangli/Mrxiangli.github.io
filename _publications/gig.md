---
title: "Embodied Task Planning via Graph-Informed Action Generation with Large Language Models"
collection: publications
figure: /assets/images/publications/gig.webp
figure_alt: "GiG turns an observation into a scene graph and retrieves past experiences to guide the next action."
selected: true
short_venue: ICML
poster: /poster/gigi_poster.pdf
date: 2026-1-26   
# Display ahead of RGCNN without changing the publication date.
sort_date: 2026-06-24
venue: '43rd International Conference on Machine Learning (ICML 2026), Seoul, South Korea'
paperurl: 'https://icml.cc/virtual/2026/poster/61431'
codeurl: ''
authors: Xiang Li, Ning Yan, Masood Mortazavi
Abstract: "While Large Language Models (LLMs) have demonstrated strong zero-shot reasoning capabilities, their deployment as embodied agents still faces fundamental challenges in long-horizon planning. Unlike open-ended text generation, embodied agents must decompose high-level intent into actionable sub-goals while strictly adhering to the logic of a dynamic, observed environment. Standard LLM planners frequently fail to maintain strategy coherence over extended horizons due to context window limitation or hallucinate transitions that violate constraints. We propose GiG, a novel planning framework that structures embodied agents' memory using a Graph-in-Graph architecture. Our approach employs a Graph Neural Network (GNN) to encode environmental states into embeddings, organizing these embeddings into action-connected execution trace graphs within an experience memory bank. By clustering these graph embeddings, the framework enables retrieval of structure-aware priors, allowing agents to ground current decisions in relevant past structural patterns. Furthermore, we introduce a novel bounded lookahead module that leverages symbolic transition logic to enhance the agents' planning capabilities through the grounded action projection. We evaluate our framework on three embodied planning benchmarks-Robotouille Synchronous, Robotouille Asynchronous, and ALFWorld. Our method outperforms state-of-the-art baselines, achieving Pass@1 performance gains of up to 22% on Robotouille Synchronous, 37% on Asynchronous, and 15% on ALFWorld with comparable or lower computational cost."
---
