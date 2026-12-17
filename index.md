---
layout: frame
tab: about
---
<div class="home">
  <section class="intro" id="about" aria-labelledby="greeting">
    <div class="bio">
      <div class="hello">
        <h1 id="greeting">Hi, I’m <span class="ink">Eton.<svg aria-hidden="true" viewBox="0 0 186 19" fill="none"><path d="M4 13Q76 0 181 7M35 15Q89 7 145 10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg></span></h1>
        <a class="tagline" href="#research-vision">Methodology-Driven AI Researcher <span aria-hidden="true">↓</span></a>
      </div>
      <p>I’m <strong>Yiteng Mao</strong>, a computer science undergraduate at the <a href="https://www.cs.wisc.edu/">University of Wisconsin–Madison</a>. I’m currently collaborating with <a href="https://pages.cs.wisc.edu/~sharonli/">Prof. Sharon Li</a>.</p>
      <p>Which learning signals help language models internalize reliable reasoning and recognize their own hallucinations? My work on how models judge real human reasoning drew me to post-training. I’m especially interested in continual learning, reinforcement learning for LLMs and agents, and recursive self-improvement.</p>
      <div class="contact" aria-label="Contact and profiles">
        <a href="./assets/CV_Yiteng_Mao.pdf?v=20261217"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h9l5 5v13H5zM14 3v6h5M8.5 13h7m-7 4h5"/></svg>CV</a>
        <a href="mailto:mao85@wisc.edu"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>Email</a>
        <a href="https://github.com/RicharMd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 22v-3c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.5c3.2-.4 6.5-1.6 6.5-6.5 0-1.4-.5-2.7-1.5-3.7.2-1 .1-2.2-.4-3.3-1.5.1-2.7.6-4 1.4a13 13 0 0 0-6.2 0A8.3 8.3 0 0 0 4.5 2a5.2 5.2 0 0 0-.3 3.4A5.4 5.4 0 0 0 3 9c0 4.9 3.2 6.1 6.5 6.5A3 3 0 0 0 9 18v4"/></svg>GitHub</a>
        <a href="https://scholar.google.com/citations?user=xqWzuW0AAAAJ&amp;hl=en"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/></svg>Google Scholar</a>
      </div>
    </div>
    <div class="snapshot">
      <svg class="rays" aria-hidden="true" viewBox="0 0 48 56"><path d="M2 32 21 5M12 39 41 25M15 48 35 51"/></svg>
      <button class="polaroid" type="button" aria-label="Switch between two portraits of Yiteng" aria-pressed="false">
        <span class="portrait">
          <img src="./assets/profile.jpg?v=20261113" alt="Yiteng in a knit hat and glasses" fetchpriority="high">
          <img src="./assets/59bf851f809eb18ee558901baed077e6.jpg" alt="Yiteng wearing sunglasses and making a face">
        </span>
        <span class="photo-note" aria-hidden="true"><span>me, usually</span><span>also me :)</span>
          <svg viewBox="0 0 32 27"><path d="M3 8c7-11 24-6 24 5 0 9-12 13-18 8-6-5 3-12 9-6 4 4 0 8-3 10M21 6l6 8 4-8"/></svg>
        </span>
      </button>
    </div>
  </section>
  <section id="news" class="section" aria-labelledby="news-title">
    <h2 class="section-title" id="news-title">News</h2>
    <ul class="dispatches">
      <li><time datetime="2026-12-17">Dec 2026</time><span>Our paper on <a href="./trsd.html">continual self-distillation</a> was accepted at <strong class="highlight">ICLR 2027</strong>!</span></li>
      <li><time datetime="2026-06">Jun 2026</time><span>We released <a href="./realmath-eval.html">RealMath-Eval</a>, a benchmark for LLM judges built from real student work.</span></li>
    </ul>
  </section>
  <section id="publications" class="section" aria-labelledby="publications-title">
    <h2 class="section-title" id="publications-title">Publications</h2>
    <div class="papers">
      {% for paper in site.data.papers %}
      <article class="paper">
        <div class="paper-thumb"><img src="./assets/{{ paper.image }}" alt="" loading="lazy"></div>
        <div class="paper-body">
          <div class="paper-top">
            <strong class="venue {{ paper.slug }}">{{ paper.venue }}</strong>
            <div class="paper-links">{% include paper-links.html %}</div>
          </div>
          <h3><a class="paper-link" href="./{{ paper.slug }}.html">{{ paper.title }}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a></h3>
          <p class="authors">{{ paper.authors }}</p>
        </div>
        <aside class="preview" hidden aria-label="{{ paper.short }} preview">
          <div class="preview-copy">
            <div class="preview-top"><strong>{{ paper.short }}</strong> <span>{{ paper.status }}</span></div>
            {% for point in paper.points %}<p><b>{{ point.heading }}.</b> {{ point.preview | default: point.text }}</p>{% endfor %}
          </div>
          <figure><img loading="lazy" src="./assets/{{ paper.image }}" alt="{{ paper.alt }}"><figcaption>{{ paper.caption }}</figcaption></figure>
        </aside>
      </article>
      {% endfor %}
    </div>
  </section>
  <section id="research-vision" class="section vision" aria-labelledby="vision-heading">
    <h2 class="section-title" id="vision-heading">Research Vision</h2>
    <p>I am interested in reliable learning signals for large language models, currently focusing on <strong>continual / lifelong learning</strong>, <strong>agentic RL</strong>, <strong>LLM RL</strong>, and <strong>RSI (recursive self-improvement)</strong>.</p>
    <p>My recent work started from a question about <strong>hallucination</strong> and evaluation failure, and has gradually pushed me toward post-training as a practical entry point: how <strong>RLHF/RLVF</strong> pipelines handle real, high-variance human reasoning rather than only cleaner model-generated distributions.</p>
    <p>At the same time, I remain deeply interested in <strong>hallucination awareness</strong>, <strong>internalized awareness</strong>, and the deeper question of how models come to internalize reliable reasoning rather than merely imitate it.</p>
    <details class="interests">
      <summary>Lean4Eval · Formal Reasoning for LLM Evaluation</summary>
      <p>As a research assistant advised by Prof. Hongyuan Zha, I explored how to use Lean 4 for formal reasoning in LLM evaluation. I built a unified evaluation workflow across multiple datasets. That work drew me to the boundary between symbolic rigor and empirical reliability.</p>
    </details>
  </section>
  <section id="education" class="section" aria-labelledby="education-title">
    <h2 class="section-title" id="education-title">Education</h2>
    <ul class="schools">
      <li><span><strong>University of Wisconsin–Madison</strong><br>B.S. in Computer Science</span><span>Spring 2026 – Present</span></li>
      <li><span><strong>The Chinese University of Hong Kong, Shenzhen</strong><br>B.Eng. in Computer Science</span><span>2023 – 2025</span></li>
    </ul>
  </section>
</div>
