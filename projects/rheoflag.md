---
layout: default
title: RheoFlag Lab
description: Browser-only viscoelastic filament simulation built with Python physics and Pyodide.
---

<section class="rf-section rf-grid-bg">
  <div class="rf-shell">
    <p class="rf-eyebrow">INTERACTIVE SIMULATION · LIVE</p>
    <h1 style="font-size: clamp(2rem, 5vw, 3.2rem); margin-block: .7rem 1rem;">RheoFlag Lab</h1>
    <p class="rf-soft" style="max-width: 44rem; font-size: 1.05rem; margin-bottom: 1.7rem;">
      Viscoelastic filament dynamics solved entirely in the visitor's browser.
      The Python physics core runs in a Pyodide Web Worker; a TypeScript interface
      handles presets, playback, plotting, CSV/PNG export, and shareable URL state.
    </p>
    <div class="rf-row" style="margin-bottom: 2rem;">
      <a class="rf-btn rf-btn--primary" href="https://luc-zorrilla.github.io/RheoFlag/" target="_blank" rel="noopener">Launch interactive lab ↗</a>
      <a class="rf-btn" href="https://github.com/luc-zorrilla/RheoFlag" target="_blank" rel="noopener">Source code ↗</a>
      <a class="rf-btn" href="{{ '/projects/' | relative_url }}">← All projects</a>
    </div>

    <div class="card-grid">
      <div class="rf-card">
        <p class="rf-eyebrow">PHYSICS</p>
        <h3 class="card-title">Validated solver</h3>
        <p class="card-desc">Fixed-parameter viscoelastic model with deterministic presets and conformance tests against the desktop reference implementation.</p>
      </div>
      <div class="rf-card">
        <p class="rf-eyebrow">ARCHITECTURE</p>
        <h3 class="card-title">Server-free compute</h3>
        <p class="card-desc">NumPy/SciPy in a Pyodide Web Worker, flat typed-array results, cancellable runs, and a PWA cache for offline reuse after first load.</p>
      </div>
      <div class="rf-card">
        <p class="rf-eyebrow">INTERFACE</p>
        <h3 class="card-title">Interactive exploration</h3>
        <p class="card-desc">Schema-driven controls, live filament playback and scrubbing, time-series charts, custom JavaScript transforms, and shareable links.</p>
      </div>
    </div>
  </div>
</section>
