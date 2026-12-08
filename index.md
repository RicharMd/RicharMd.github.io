---
layout: default
---

<style>
  .featured-paper h3 {
    margin-bottom: 0.15rem;
  }
  .paper-authors {
    margin: 0 0 0.35rem;
    font-size: 0.92rem;
    line-height: 1.45;
    color: #8a8a8a;
  }
  .paper-authors a {
    color: #8a8a8a;
  }
  .paper-authors strong {
    font-weight: 650;
    color: #6e6e6e;
  }
</style>

<div class="hero">
  <div class="hero-text">
    <h1>Yiteng (Eton) Mao</h1>
    <p class="subtitle"><strong>Undergraduate @ UW-Madison CS</strong></p>
    <p class="tagline"><em>Methodology-Driven AI Researcher</em></p>
    <p class="tagline">Currently collaborating with <strong><a href="https://pages.cs.wisc.edu/~sharonli/">Prof. Sharon Li</a></strong></p>
    <div class="link-row">
      <a href="./assets/CV_Yiteng_Mao.pdf?v=20261113">CV (PDF)</a>
      <a href="mailto:mao85@wisc.edu">Email</a>
      <a href="https://github.com/RicharMd">GitHub</a>
      <a href="https://scholar.google.com/citations?user=xqWzuW0AAAAJ&hl=en">Google Scholar</a>
    </div>
  </div>
  <img class="hero-avatar" src="./assets/profile.jpg?v=20261113" alt="Yiteng Mao">
</div>

## Research Vision

<div class="vision" markdown="1">

I am interested in reliable learning signals for large language models, currently focusing on **continual / lifelong learning**, **agentic RL**, **LLM RL**, and **RSI (recursive self-improvement)**.

My recent work started from a question about **hallucination** and evaluation failure, and has gradually pushed me toward post-training as a practical entry point: how **RLHF/RLVF** pipelines handle real, high-variance human reasoning rather than only cleaner model-generated distributions.

At the same time, I remain deeply interested in **hallucination awareness**, **internalized awareness**, and the deeper question of how models come to internalize reliable reasoning rather than merely imitate it.

</div>

## Ongoing Research

<div class="featured-paper">

<h3>Trust-region Constraint Improves Continual Learning of Self-distillation Fine-tuning</h3>

<p class="paper-authors"><strong>Yiteng Mao</strong>, Wendi Li, <a href="https://pages.cs.wisc.edu/~sharonli/">Sharon Li</a></p>

<p class="paper-meta">Research Collaboration | Advisor: <a href="https://pages.cs.wisc.edu/~sharonli/">Prof. Sharon Li</a> | <a href="https://arxiv.org/abs/2612.08430">arXiv:2612.08430</a></p>

<div class="paper-grid">
  <div>
    <div class="btn-row">
      <a href="https://arxiv.org/abs/2612.08430">Paper</a>
      <a href="https://github.com/RicharMd/TRSD">Code</a>
    </div>
    <ul class="paper-points">
      <li><strong>The Problem</strong>: Self-Distillation Fine-Tuning (SDFT) uses a demonstration-conditioned on-policy teacher, but the teacher–student divergence remains heavily tailed and high-divergence samples drive forgetting under continual adaptation.</li>
      <li><strong>The Method</strong>: <strong>TRSD</strong> builds a sample-wise trust-region-constrained teacher over the <em>f</em>-divergence family (forward KL, reverse KL, squared Hellinger), staying faithful to the SDFT teacher while limiting divergence from the current student.</li>
      <li><strong>The Result</strong>: On tool use, science QA, and medical reasoning, TRSD improves instruction-following retention over matched SDFT, including under sequential adaptation and broad hyperparameter sweeps.</li>
      <li><strong>Current Status</strong>: Preprint on <strong>arXiv</strong>.</li>
    </ul>
  </div>
  <div class="paper-figure-wrap">
    <a href="https://arxiv.org/abs/2612.08430">
      <img class="paper-figure" src="./assets/trsd_overview.png" alt="TRSD overview figure">
    </a>
    <p class="paper-figure-caption">Figure 1. Overview of TRSD: from SDFT's heavy-tailed teacher divergence to trust-region constrained self-distillation for continual adaptation.</p>
  </div>
</div>

</div>

<div class="featured-paper">

<h3>RealMath-Eval: Benchmarking LLM Judges on Authentic Student Reasoning</h3>

<p class="paper-authors"><strong>Yiteng Mao</strong>, Kenan Xu, Yijia Lyu, Wenhao Li, Jianlong Chen, Xiangfeng Wang</p>

<p class="paper-meta">Independent Research | Advisor: Prof. Hongyuan Zha | <a href="https://arxiv.org/abs/2606.10254">arXiv:2606.10254</a></p>

<div class="paper-grid">
  <div>
    <div class="btn-row">
      <a href="https://arxiv.org/abs/2606.10254">Paper</a>
      <a href="https://github.com/RicharMd/RealMath-Eval">Code</a>
      <a href="https://huggingface.co/datasets/RicharMd/RealMath-Eval">Data</a>
    </div>
    <ul class="paper-points">
      <li><strong>The Problem</strong>: SOTA LLM Judges are much more reliable on synthetic model-generated reasoning than on authentic human reasoning, revealing an "Evaluation Gap" in how current evaluators handle real student errors.</li>
      <li><strong>The Benchmark</strong>: Built <strong>RealMath-Eval</strong> from <strong>300+ authentic high-school math assessments</strong>, with <strong>224</strong> expert-annotated samples and fine-grained evaluation labels.</li>
      <li><strong>The Insight</strong>: This project pushed me to think more seriously about whether human reasoning errors are effectively OOD for current judge and reward-model pipelines.</li>
      <li><strong>Current Status</strong>: Submitted to <strong>COLM</strong>.</li>
    </ul>
  </div>
  <div class="paper-figure-wrap">
    <a href="https://arxiv.org/abs/2606.10254">
      <img class="paper-figure" src="./assets/realmath_eval_overview.png" alt="RealMath-Eval overview figure">
    </a>
    <p class="paper-figure-caption">Figure 1. Overview of RealMath-Eval and the Evaluation Gap between authentic student reasoning and synthetic LLM solutions.</p>
  </div>
</div>

</div>

<div class="project-block">

<h3>Lean4Eval: Formal Reasoning for LLM Evaluation</h3>

<p class="project-meta">Research Assistant | Advisor: Prof. Hongyuan Zha</p>

<ul class="compact-list">
  <li>Explored the role of <strong>Lean4-style formal reasoning</strong> in LLM evaluation pipelines.</li>
  <li>Built unified evaluation workflows across multiple datasets and used the project to develop a stronger interest in the boundary between symbolic rigor and empirical reliability.</li>
</ul>

</div>

## Selected Projects

<div class="project-block">

<h3><a href="https://github.com/RicharMd/Algo-Trading-RL-Transformer">Algorithmic Trading Agent: RL &amp; Transformer Integration</a></h3>

<p class="project-meta">Kaggle Competition |</p>

<ul class="compact-list">
  <li><strong>SFT-GRPO Pipeline</strong>: Finetuned <strong>N-HiTS</strong> (MLP) for signal generation, followed by <strong>GRPO</strong> for portfolio allocation.</li>
  <li><strong>"Rotten Apple" Mechanism</strong>: Implemented rolling OOS signal generation to prevent look-ahead bias in RL training.</li>
</ul>

</div>

<div class="project-block">

<h3><a href="https://github.com/RicharMd/High-Perf-Numerical-Image-Deblurring">High-Performance Numerical Image Deblurring</a></h3>

<p class="project-meta">Individual Project | Advisor: Prof. Andre Milzarek</p>

<ul class="compact-list">
  <li><strong>HPC Optimization</strong>: Implemented JIT-compiled (Numba) <strong>Givens Rotation QR</strong>, outperforming LAPACK by <strong>6x</strong> on banded matrices.</li>
  <li><strong>Math Foundation</strong>: Bridges the gap between Linear Algebra theory ($Ax=b$) and high-performance computing.</li>
</ul>

</div>

<div class="project-block">

<h3><a href="https://github.com/RicharMd/Smart-Cafeteria-System">Smart Cafeteria System (Full-Stack + AI)</a></h3>

<p class="project-meta">Group Leader | Tech: Python, MySQL (4NF), LLM-Agent</p>

<ul class="compact-list">
  <li>Designed a 4NF-compliant database schema and integrated an <strong>LLM-based Query Agent</strong> for natural language SQL generation.</li>
</ul>

</div>

## Education

<ul class="edu-list">
  <li><strong>University of Wisconsin-Madison</strong> (2026 Spring - Present)<br>B.S. in Computer Science</li>
  <li><strong>The Chinese University of Hong Kong, Shenzhen</strong> (2023 - 2025)<br>B.Eng. in Computer Science</li>
</ul>

<div class="page-footer">Last updated: December 2026</div>
