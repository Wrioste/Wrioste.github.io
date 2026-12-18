---
permalink: /
title: "Mu Huang, 黄沐"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<div id="about-me" class="home-anchor"></div>

I am a Ph.D. student in Computer Science at [Fudan University](https://www.fudan.edu.cn/), advised by [Bo Dai](https://daibo.info/). I received my bachelor's degree from [Beijing Institute of Technology](https://www.bit.edu.cn/).

<div class="research-interests" markdown="1">

My research focuses on building **physically grounded intelligence** for **robots**.

- **Agents and Policies for Robotics:** [ARISE](https://arxiv.org/abs/2612.24235), [InternW0-Δ](https://internrobotics.github.io/InternW0-Delta/)
- **Physics Simulation and Real-to-Sim:** [SoMA](https://city-super.github.io/SoMA/), [BiFlowGNN](https://arxiv.org/abs/2509.22207), [HermiteTwin](https://kangruiz.github.io/hermitetwin/), [GausSim](https://www.mmlab-ntu.com/project/gausim/index.html)

</div>

<h1 id="news" class="home-section-title">🔥 News</h1>

<div class="home-news" markdown="1">

+ *2026.12:* We released **ARISE**, a self-improving robot agent that rehearses and refines proposed actions before execution.
+ *2026.12:* **InternW0-Δ** was accepted to ICLR 2026. The model jointly learns to predict how a scene changes and how a robot should act.
+ *2026.12:* **BiFlowGNN** was accepted to AAAI 2027. We study bidirectional graph simulators for amortized inverse reasoning in dissipative fluids.
+ *2026.12:* **GeoVerse** was accepted to ICLR 2026. We generate new views from sparse images while keeping the scene geometry consistent.
+ *2026.11:* **HermiteTwin** was released on arXiv. We reconstruct digital twins of cloth and foam from multiview video of a robot manipulating them.
+ *2026.09:* We released **Real2Gym**, a framework that turns videos into interactive simulations for sim-to-real skill learning.
+ *2026.05:* **SoMA** was accepted to ICML 2026. We build a physically grounded world simulator for robotic soft-body manipulation.
+ *2025.06:* **GausSim** was accepted to ICCV 2025. We explore Gaussian-based simulation for forecasting elastic object dynamics.
+ *2023.10:* **PLSE** was accepted to EMNLP 2023 (*Oral*). We enhance discourse relation recognition with prompt-based logical semantics.

</div>

<script>
  (() => {
    const list = document.querySelector('.home-news ul');
    const visibleCount = 6;
    if (!list || list.children.length <= visibleCount) return;

    list.tabIndex = 0;
    list.setAttribute('aria-labelledby', 'news');
    const entries = Array.from(list.children).slice(0, visibleCount);
    const fitNews = () => {
      const top = entries[0].getBoundingClientRect().top;
      const bottom = entries[visibleCount - 1].getBoundingClientRect().bottom;
      list.style.setProperty('--news-height', Math.ceil(bottom - top) + 'px');
    };
    fitNews();
    const observer = new ResizeObserver(fitNews);
    entries.forEach(entry => observer.observe(entry));
  })();
</script>

<div id="publications" class="paper-heading">
  <h1>📝 Publications</h1>
  <div class="paper-filters" role="group" aria-label="Filter publications" hidden>
    <button type="button" data-filter="selected">Selected</button>
    <button type="button" data-filter="robotics">Robotics</button>
    <button type="button" data-filter="physics">Physics Simulation</button>
    <button type="button" data-filter="all">All</button>
  </div>
</div>

<!-- Card order sets the order in every view. All includes untagged papers. -->
<div class="paper-list">

<!-- ARISE -->

<div class="paper-box" data-tags="selected robotics" id="arise">
<div class='paper-box-image'>
  <div>
    <div class="badge">arXiv, 2026</div>
    <a href="./images/teaser_page/arise-full.png" aria-label="View the complete ARISE overview">
      <img src="./images/teaser_page/arise.png" alt="ARISE action rehearsal pipeline, a robot correcting its motion to hang a mug, and results on RoboTwin, RoboDojo and a physical robot." width="100%">
    </a>
  </div>
</div>
<div class='paper-box-text' markdown="1">
**ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree**

**Mu Huang**,
[Yubin Hu<sup>†</sup>](https://scholar.google.com/citations?user=swN2J1QAAAAJ&hl=en),
[Liangjun Xing](https://bb0928.github.io/),
[Kerui Ren](https://cskrren.github.io/),
[Tao Lu](https://inspirelt.github.io/),
[Bo Dai<sup>†</sup>](https://daibo.info/),
[Yinghao Xu](https://justimyhxu.github.io/)

\[[Paper](https://arxiv.org/abs/2612.24235)\]&nbsp;
\[[Project Page](https://robbyant-research.github.io/ARISE/)\]
\[[Code](https://github.com/Wrioste/ARISE)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ ARISE brings physical reasoning to robot manipulation. A vision-language model rehearses and refines proposed actions before execution, guided by a self-evolving skill tree that accumulates and shares physical knowledge across tasks, policies, and robot embodiments without retraining.
</div>

</div>
</div>

<!-- SoMA -->

<div class="paper-box" data-tags="selected physics"><div class='paper-box-image'><div><div class="badge">ICML, 2026</div><video autoplay loop muted playsinline preload="metadata" width="100%" aria-label="SoMA robotic soft-body manipulation simulation"><source src='./images/teaser_videos/SoMA_page_web.mp4' type='video/mp4'></video></div></div>
<div class='paper-box-text' markdown="1">
**SoMA: A Real-to-Sim Neural Simulator for Robotic Soft-body Manipulation**

**Mu Huang**,
[Hui Wang](https://hhuiwangg.github.io/),
[Kerui Ren](https://cskrren.github.io/),
[Linning Xu](https://eveneveno.github.io/lnxu/),
[Yunsong Zhou](https://zhouyunsong.github.io/),
[Mulin Yu](https://mulinyu.github.io/),
[Bo Dai<sup>†</sup>](https://daibo.info/),
[Jiangmiao Pang](https://oceanpang.github.io/)

\[[Paper](https://arxiv.org/abs/2602.02402)\]&nbsp;
\[[Project Page](https://city-super.github.io/SoMA/)\]
\[[Code](https://github.com/Wrioste/SoMA)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ SoMA is a Gaussian-splat world simulator for real-world robotic soft-body manipulation, enabling action-conditioned, stable long-horizon simulation with multi-view-consistent rendering.
</div>

</div>
</div>
<!-- SoMA -->

<!-- BiFlowGNN -->

<div class="paper-box" data-tags="selected physics">
<div class='paper-box-image'>
  <div>
    <div class="badge">AAAI, 2027</div>
    <a href="./images/teaser_page/biflowgnn.webp?v=6" aria-label="View the full-size BiFlowGNN figure">
      <img src="./images/teaser_page/biflowgnn.webp?v=6" alt="BiFlowGNN infers a plausible earlier fluid state from an N-shaped target and simulates it forward to recover the shape." width="100%">
    </a>
  </div>
</div>
<div class='paper-box-text' markdown="1">
**BiFlowGNN: Amortized Inverse Reasoning for Dissipative Fluid Dynamics**

**Mu Huang**,
[Linning Xu](https://eveneveno.github.io/lnxu/),
[Minyue Dai](https://jixiii.github.io/),
[Yidi Shao](https://ftbabi.github.io/),
[Bo Dai<sup>†</sup>](https://daibo.info/)

\[[Paper](https://arxiv.org/abs/2509.22207)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ BiFlowGNN uses a single graph network to predict how fluids evolve and infer plausible earlier states from a target shape. It speeds up inverse inference by over 100× compared with optimization-based solvers.
</div>

</div>
</div>
<!-- BiFlowGNN -->

<!-- InternW0-Δ -->

<div class="paper-box" id="technical-reports" data-tags="selected robotics">
  <div class="paper-box-image">
    <div>
      <div class="badge badge--report">ICLR 2026, Tech Report</div>
      <a href="https://internrobotics.github.io/InternW0-Delta/" aria-label="InternW0-Delta project page">
        <img src="./images/teaser_page/internw0_delta_teaser.png" alt="InternW0-Delta overview: multi-source data, world-action modeling, benchmark evaluations, and real-world manipulation" width="100%" loading="lazy">
      </a>
    </div>
  </div>
  <div class="paper-box-text" markdown="1">
**InternW0-Δ: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data**

InternW0-Δ Team · Contributed to post-training

\[[Blog](https://internrobotics.github.io/InternW0-Delta/)\]&nbsp;
\[[Paper](https://arxiv.org/abs/2609.31394)\]&nbsp;
\[[Code](https://github.com/InternRobotics/InternW0-Delta)\]&nbsp;
\[[Hugging Face](https://huggingface.co/collections/InternRobotics/internw0)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ A world-action model that jointly learns visual dynamics and robot actions, combining Causal Imprint with 4D-aware representation distillation for manipulation with grippers and dexterous hands.
</div>

  </div>
</div>

<!-- HermiteTwin -->

<div class="paper-box" data-tags="selected physics"><div class='paper-box-image'><div><div class="badge">arXiv, 2026</div><video autoplay loop muted playsinline preload="metadata" width="100%" aria-label="HermiteTwin reconstructs a deformable object from multiview video and simulates its response to a robot grasp"><source src='./images/teaser_videos/hermitetwin_demo.mp4' type='video/mp4'></video></div></div>
<div class='paper-box-text' markdown="1">
**HermiteTwin: Bicubic Hermite Shell Digital Twins for Contact-Rich Deformable Manipulation**

[Kangrui Zhang](https://www.researchgate.net/profile/Kangrui-Zhang-2),
**Mu Huang**,
[Xing Shen](https://xingbaji.github.io/),
[Tiantian Liu](https://tiantianliu.cn/),
[Bo Ren<sup>†</sup>](https://ren-bo.net/)

\[[Paper](https://arxiv.org/abs/2611.27282)\]&nbsp;
\[[Project Page](https://kangruiz.github.io/hermitetwin/)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ HermiteTwin builds digital twins of cloth and foam from multiview video, using a coarse bicubic Hermite shell to model deformation and dense material-space samples to resolve gripper contact.
</div>

</div>
</div>

<!-- GausSim -->

<div class="paper-box" data-tags="selected physics"><div class='paper-box-image'><div><div class="badge">ICCV, 2025</div><video autoplay loop muted playsinline preload="metadata" width="100%" aria-label="GausSim elastic object simulation"><source src='./images/teaser_videos/gaussim_page_web.mp4' type='video/mp4'></video></div></div>
<div class='paper-box-text' markdown="1">
**GausSim: Foreseeing Reality by Gaussian Simulator for Elastic Objects**

[Yidi Shao](https://ftbabi.github.io/),
**Mu Huang**,
[Chen Change Loy](https://www.mmlab-ntu.com/person/ccloy/index.html),
[Bo Dai<sup>†</sup>](https://daibo.info/)

\[[Paper](https://arxiv.org/pdf/2412.17804)\]&nbsp;
\[[Project Page](https://www.mmlab-ntu.com/project/gausim/index.html)\]&nbsp;
\[[Code](https://github.com/ftbabi/GausSim_ICCV2025)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ GausSim models real-world elastic-object dynamics with Gaussian Splats and continuum-mechanics constraints for physically plausible forecasting.
</div>

</div>
</div>
<!-- GausSim -->

<!-- Real2Gym -->

<div class="paper-box" data-tags="robotics" id="real2gym">
<div class='paper-box-image'>
  <div>
    <div class="badge">arXiv, 2026</div>
    <a href="./images/teaser_page/real2gym.png" aria-label="View the full-size Real2Gym figure">
      <img src="./images/teaser_page/real2gym.png" alt="A human demonstrates how to put away a mug. An agent practices in a reconstructed scene and transfers the skill to a real robot." width="100%">
    </a>
  </div>
</div>
<div class='paper-box-text' markdown="1">
**Real2Gym: Building Gyms from Videos, Bringing Skills to Robots**

[Kerui Ren<sup>\*</sup>](https://cskrren.github.io/),
[Yingxiang Xu<sup>\*</sup>](https://github.com/LeoX0808),
[Kaiwen Song](https://kevin2000a.github.io/),
[Linning Xu](https://eveneveno.github.io/lnxu/),
**Mu Huang**,
[Bo Dai](https://daibo.info/),
[Mulin Yu<sup>†</sup>](https://mulinyu.github.io/),
[Tao&nbsp;Lu<sup>†</sup>](https://inspirelt.github.io/)

\[[Paper](https://arxiv.org/abs/2609.37089)\]&nbsp;
\[[Project Page](https://real2gym.github.io/)\]&nbsp;
\[[Real2Sim](https://github.com/real2gym/Real2Gym)\]&nbsp;
\[[Agent](https://github.com/real2gym/R2G_Agent)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ Real2Gym turns videos of people and robots performing tasks into interactive simulations where agents can practice those tasks. Agents learn from successes and failures in simulation and reuse those skills on real robots.
</div>

</div>
</div>

<!-- GeoVerse -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2026</div><img src='./images/teaser_page/geoverse_teaser.png' alt="GeoVerse spatial memory expanding from two input views through successive rounds of novel view synthesis" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
**GeoVerse: World-Consistent Novel View Synthesis in Geometric Latent Space**

[Kerui Ren](https://cskrren.github.io/),
[Tao Lu](https://inspirelt.github.io/),
[Linning Xu](https://eveneveno.github.io/lnxu/),
[Changjian Jiang](https://scholar.google.com/citations?user=V4miywEAAAAJ&hl=zh-CN),
**Mu Huang**,
[Chunhua Shen](https://cshen.github.io/),
[Mulin Yu<sup>†</sup>](https://mulinyu.github.io/),
[Bo Dai<sup>†</sup>](https://daibo.info/)

\[[Paper](https://arxiv.org/abs/2609.35734)\]&nbsp;
\[[Project Page](https://geoverse-nvs.github.io/)\]&nbsp;
\[[Code](https://github.com/geoverse-nvs/GeoVerse)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ GeoVerse synthesizes world-consistent novel views from sparse images by combining geometric latent diffusion, video generative priors, and persistent spatial memory.
</div>

</div>
</div>
<!-- GeoVerse -->

<!-- PLSE -->

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">EMNLP, 2023, Oral</div><img src='./images/teaser_page/PLSE-001.jpeg' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
**Prompt-based Logical Semantics Enhancement for Implicit Discourse Relation Recognition**

[Chenxu Wang](https://scholar.google.com/citations?user=g-mCh_sAAAAJ&hl=en),
[Ping Jian<sup>†</sup>](https://pure.bit.edu.cn/zh/persons/ping-jian/),
**Mu Huang**

\[[Paper](https://aclanthology.org/2023.emnlp-main.45/)\]&nbsp;
\[[Github](https://github.com/lalalamdbf/PLSE_IDRR)\]
{: .paper-links}

<div class="paper-tldr" markdown="1">
+ PLSE injects discourse-relation knowledge into language models through prompt-based connective prediction and logical semantics enhancement.
</div>

</div>
</div>
<!-- PLSE -->

</div>

<script>
(() => {
  const filters = document.querySelector('.paper-filters');
  const buttons = filters.querySelectorAll('button');
  const papers = document.querySelectorAll('.paper-list > .paper-box');

  function showPapers(filter) {
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.filter === filter);
    });
    papers.forEach(paper => {
      const tags = (paper.dataset.tags || '').split(' ');
      paper.hidden = filter !== 'all' && !tags.includes(filter);
    });
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => showPapers(button.dataset.filter));
  });
  function revealLinkedPaper() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches('.paper-list > .paper-box[hidden]')) {
      showPapers('all');
      target.scrollIntoView();
    }
  }

  showPapers('selected');
  revealLinkedPaper();
  window.addEventListener('hashchange', revealLinkedPaper);
  filters.hidden = false;
})();
</script>

<!-- **Prompt-based Logical Semantics Enhancement for Implicit Discourse Relation Recognition** \\
_Chenxu Wang, [Ping Jian](https://scholar.google.com/citations?user=fpyIDJUAAAAJ),_ **Mu Huang** \\
EMNLP 2023 main conference paper
![Prompt-based Logical Semantics Enhancement for Implicit Discourse Relation Recognition](/images/PLSE.jpg)
[Paper](https://aclanthology.org/2023.emnlp-main.45/), [Github](https://github.com/lalalamdbf/PLSE_IDRR) -->

<h1 id="honors-and-awards" class="home-section-title">🏅 Honors and Awards</h1>

<div class="home-compact-list" markdown="1">

+ **Chinese Physics Olympiad**, First Prize in Hunan Province in 2018.
+ **National College Physics Competition in Some Regions of China**, First Prize in Beijing in 2020.
+ **Outstanding Undergraduate Thesis** at Beijing Institute of Technology in 2024.
+ **Outstanding Undergraduate** at Beijing Institute of Technology in 2024.
+ **Excellence Student Scholarship**, First Prize in Beijing Institute of Technology (Multiple).
+ **Ethnic Student Learning Award**, First Prize in Beijing Institute of Technology (Multiple).

</div>

<h1 id="community-services" class="home-section-title">💬 Community Services</h1>

<div class="home-compact-list" markdown="1">

+ **Reviewer:** ICML (golden reviewer), AAAI, ICLR, CVPR, RSS.

</div>

<h1 id="internships" class="home-section-title">💻 Internships</h1>

<div class="internship-timeline">
  <div class="internship-card">
    <div class="internship-logo internship-logo--robbyant">
      <img src="./images/robbyant_blue.jpeg" alt="RobbyAnt logo">
    </div>
    <div class="internship-content">
      <div class="internship-heading">
        <a href="https://www.robbyant.com/">RobbyAnt</a>
        <span>LingBot</span>
      </div>
      <div class="internship-meta">
        <span>2026 - Present</span>
        <span>Working with <a href="https://scholar.google.com/citations?user=swN2J1QAAAAJ&amp;hl=en&amp;oi=ao">Yubin Hu</a> and <a href="https://justimyhxu.github.io/">Yinghao Xu</a></span>
      </div>
    </div>
  </div>

  <div class="internship-card">
    <div class="internship-logo internship-logo--shlab">
      <img src="./images/shlab.jpeg" alt="Shanghai AI Laboratory logo">
    </div>
    <div class="internship-content">
      <div class="internship-heading">
        <a href="https://www.shlab.org.cn/">Shanghai AI Laboratory</a>
        <span>Embodied AI Department</span>
      </div>
      <div class="internship-meta">
        <span>2024 - 2025</span>
        <span>Worked with <a href="https://eveneveno.github.io/lnxu/">Linning Xu</a> and <a href="https://oceanpang.github.io/">Jiangmiao Pang</a></span>
      </div>
    </div>
  </div>
</div>
