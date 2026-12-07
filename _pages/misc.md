---
layout: page
title: Misc
permalink: /misc/
description: A few moments I captured that have great energy ☀️
nav: true
nav_order: 7
nav_preview: [h-3a-nav.webp, h-3b-nav.webp]
footer_updated: November 2026
_styles: |
  .misc-collage {
    width: 100%;
    max-width: 100%;
  }
  .misc-collage .misc-lead {
    font-size: 0.85rem;
    line-height: 1.5;
    opacity: 0.88;
    margin-bottom: 1.25rem;
    letter-spacing: 0.02em;
  }
  .misc-collage__grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 8px;
    align-items: start;
  }
  @media (min-width: 768px) {
    .misc-collage__grid {
      gap: 10px;
    }
  }
  .misc-collage__grid figure {
    margin: 0;
    min-width: 0;
    grid-column: span 6;
  }
  .misc-collage__grid figure.misc-tile--landscape {
    grid-column: span 3;
  }
  .misc-collage__grid figure.misc-tile--portrait {
    grid-column: span 2;
  }
  @media (max-width: 767px) {
    .misc-collage__grid figure.misc-tile--landscape,
    .misc-collage__grid figure.misc-tile--portrait {
      grid-column: span 6;
    }
  }
  .misc-collage__grid img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 0;
  }
  .misc-tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 14px;
    margin-bottom: 18px;
  }
  .misc-tools button {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--global-text-color-light);
    font-family: inherit;
    font-size: 0.95rem;
    line-height: 36px;
    cursor: pointer;
  }
  .misc-tools button:hover,
  .misc-tools .misc-tools__all[aria-pressed="true"] {
    color: var(--global-text-color);
  }
  .misc-tools button:focus {
    outline: none;
  }
  .misc-tools button:focus-visible {
    outline: 2px solid var(--global-theme-color);
    outline-offset: 2px;
    border-radius: 4px;
  }
  .misc-tools__tones {
    display: flex;
    align-items: center;
  }
  .misc-tools .misc-tone {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
  }
  .misc-tone i {
    width: 24px;
    height: 7px;
    border-radius: 4px;
    background: var(--tone);
    transition: height 0.3s ease, width 0.3s ease, opacity 0.3s ease;
  }
  .misc-tone:hover i {
    height: 11px;
  }
  .misc-tone[aria-pressed="true"] i {
    width: 30px;
    height: 14px;
    border-radius: 5px;
  }
  .misc-tools.is-filtered .misc-tone[aria-pressed="false"]:not(:hover) i {
    opacity: 0.45;
  }
  .misc-tools__label {
    color: var(--global-text-color-light);
    font-size: 0.95rem;
  }
  .misc-tools .misc-tools__focus {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    margin-left: auto;
  }
  .misc-tools__focus svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.4;
    stroke-linecap: round;
    transition: transform 0.3s ease;
  }
  .misc-tools__focus:hover svg {
    transform: scale(1.15);
  }
  .misc-filtered {
    display: none;
    position: relative;
  }
  .misc-filtered figure {
    position: absolute;
    margin: 0;
  }
  .misc-filtered img {
    display: block;
    width: 100%;
    height: auto;
  }
  .misc-collage.is-filtered .misc-filtered {
    display: block;
  }
  .misc-collage.is-filtered .misc-collage__pairs,
  .misc-collage.is-filtered .misc-collage__triples {
    display: none;
  }
  @media (max-width: 599px) {
    .misc-tools {
      flex-wrap: nowrap;
      gap: 8px;
    }
    .misc-tools .misc-tone {
      width: 34px;
    }
    .misc-tools__label,
    .misc-tools__focus span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    .misc-tools .misc-tools__focus {
      justify-content: center;
      min-width: 36px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .misc-tone i,
    .misc-tools__focus svg {
      transition: none;
    }
  }
  .misc-collage__pairs {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 8px 10px;
    align-items: start;
    margin-bottom: 0.5rem;
  }
  .misc-collage__pairs-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }
  .misc-collage__pairs-col figure {
    margin: 0;
  }
  .misc-collage__pairs-col img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 0;
  }
  .misc-collage__triples {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
    gap: 8px 10px;
    align-items: start;
    margin-bottom: 0.5rem;
  }
  .misc-collage__triples-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }
  .misc-collage__triples-col figure {
    margin: 0;
  }
  .misc-collage__triples-col img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 0;
  }
---

<div class="misc-collage" markdown="0">

<div class="misc-collage__pairs" aria-label="Matched h pairs">

<div class="misc-collage__pairs-col misc-collage__pairs-col--a">
<figure><img data-tones="gold clay" src="{{ '/assets/img/misc/web/h-3a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-3a-2048.webp' | relative_url }}" width="1024" height="576" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/h-4a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-4a-2048.webp' | relative_url }}" width="1024" height="576" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/h-5a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-5a-2048.webp' | relative_url }}" width="1024" height="683" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/h-6a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-6a-2048.webp' | relative_url }}" width="1024" height="623" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="clay" src="{{ '/assets/img/misc/web/h-7a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-7a-2048.webp' | relative_url }}" width="1024" height="672" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/h-8a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-8a-2048.webp' | relative_url }}" width="1024" height="683" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/h-9a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-9a-2048.webp' | relative_url }}" width="1024" height="576" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/h-1a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-1a-2048.webp' | relative_url }}" width="1024" height="576" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold" src="{{ '/assets/img/misc/web/h-2a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-2a-2048.webp' | relative_url }}" width="1024" height="768" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="violet" src="{{ '/assets/img/misc/web/h-10a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-10a-2048.webp' | relative_url }}" width="1024" height="683" alt="" loading="lazy" decoding="async"></figure>
</div>

<div class="misc-collage__pairs-col misc-collage__pairs-col--b">
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/h-3b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-3b-2048.webp' | relative_url }}" width="1024" height="768" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/h-4b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-4b-2048.webp' | relative_url }}" width="1024" height="576" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold" src="{{ '/assets/img/misc/web/h-5b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-5b-2048.webp' | relative_url }}" width="1024" height="608" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="violet" src="{{ '/assets/img/misc/web/h-6b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-6b-2048.webp' | relative_url }}" width="1024" height="557" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold" src="{{ '/assets/img/misc/web/h-7b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-7b-2048.webp' | relative_url }}" width="1024" height="596" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/h-8b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-8b-2048.webp' | relative_url }}" width="1024" height="673" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="cream" src="{{ '/assets/img/misc/web/h-9b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-9b-2048.webp' | relative_url }}" width="1024" height="645" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold green" src="{{ '/assets/img/misc/web/h-1b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-1b-2048.webp' | relative_url }}" width="1024" height="530" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/h-2b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-2b-2048.webp' | relative_url }}" width="1024" height="768" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="violet" src="{{ '/assets/img/misc/web/h-10b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/h-10b-2048.webp' | relative_url }}" width="1024" height="723" alt="" loading="lazy" decoding="async"></figure>
</div>

</div>

<div class="misc-collage__triples" aria-label="Matched v triplets">

<div class="misc-collage__triples-col misc-collage__triples-col--a">
<figure><img data-tones="clay" src="{{ '/assets/img/misc/web/v-1a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-1a-2048.webp' | relative_url }}" width="1024" height="1390" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/v-2a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-2a-2048.webp' | relative_url }}" width="1024" height="1764" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="cream" src="{{ '/assets/img/misc/web/v-3a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-3a-2048.webp' | relative_url }}" width="1024" height="1295" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/v-4a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-4a-2048.webp' | relative_url }}" width="1024" height="1365" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/v-5a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-5a-2048.webp' | relative_url }}" width="766" height="843" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold clay" src="{{ '/assets/img/misc/web/v-6a-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-6a-2048.webp' | relative_url }}" width="1024" height="1226" alt="" loading="lazy" decoding="async"></figure>
</div>

<div class="misc-collage__triples-col misc-collage__triples-col--b">
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/v-1b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-1b-2048.webp' | relative_url }}" width="1024" height="1365" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/v-2b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-2b-2048.webp' | relative_url }}" width="1024" height="1820" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="cream clay" src="{{ '/assets/img/misc/web/v-3b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-3b-2048.webp' | relative_url }}" width="1024" height="1024" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="cream green" src="{{ '/assets/img/misc/web/v-4b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-4b-2048.webp' | relative_url }}" width="1024" height="1416" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/v-5b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-5b-2048.webp' | relative_url }}" width="675" height="1125" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold" src="{{ '/assets/img/misc/web/v-6b-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-6b-2048.webp' | relative_url }}" width="1024" height="685" alt="" loading="lazy" decoding="async"></figure>
</div>

<div class="misc-collage__triples-col misc-collage__triples-col--c">
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/v-1c-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-1c-2048.webp' | relative_url }}" width="1024" height="1365" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold clay" src="{{ '/assets/img/misc/web/v-2c-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-2c-2048.webp' | relative_url }}" width="1024" height="1730" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="violet" src="{{ '/assets/img/misc/web/v-3c-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-3c-2048.webp' | relative_url }}" width="1024" height="1024" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="green" src="{{ '/assets/img/misc/web/v-4c-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-4c-2048.webp' | relative_url }}" width="632" height="843" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="gold clay" src="{{ '/assets/img/misc/web/v-5c-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-5c-2048.webp' | relative_url }}" width="905" height="1125" alt="" loading="lazy" decoding="async"></figure>
<figure><img data-tones="blue" src="{{ '/assets/img/misc/web/v-6c-1024.webp' | relative_url }}" data-zoom-src="{{ '/assets/img/misc/web/v-6c-2048.webp' | relative_url }}" width="1024" height="1365" alt="" loading="lazy" decoding="async"></figure>
</div>

</div>

</div>

<style>
  .misc-collage img[data-zoom-src] { cursor: zoom-in; }
  .mv { position: fixed; inset: 0; z-index: 1100; background: var(--mv-bg, var(--global-bg-color)); color: var(--mv-ink, var(--global-text-color));
    opacity: 0; visibility: hidden; transition: opacity 0.4s ease, visibility 0s linear 0.4s, background-color 0.9s cubic-bezier(0.4, 0, 0.2, 1), color 0.9s ease;
    overscroll-behavior: contain; touch-action: none; -webkit-user-select: none; user-select: none; }
  .mv.is-open { opacity: 1; visibility: visible; transition: opacity 0.4s ease, visibility 0s, background-color 0.9s cubic-bezier(0.4, 0, 0.2, 1), color 0.9s ease; }
  .mv__img { position: absolute; left: 50%; top: 50%; display: block; max-width: none; margin: 0; box-shadow: 0 28px 70px -30px rgba(0, 0, 0, 0.5);
    transform: translate(-50%, -50%); transition: transform 0.55s cubic-bezier(0.22, 0.7, 0.2, 1), opacity 0.45s ease; will-change: transform, opacity; }
  .mv__count { position: absolute; left: max(20px, 3vw); bottom: max(18px, 3.5vh); font-size: 0.95rem; letter-spacing: 0.06em; font-variant-numeric: tabular-nums; opacity: 0.7; color: inherit; }
  .mv > .mv__count, .mv > .mv__close { color: var(--mv-ink, var(--global-text-color)); }
  .mv__close { position: absolute; top: max(14px, 2.5vh); right: max(14px, 2.5vw); width: 44px; height: 44px; border: 0; padding: 0; background: none; color: inherit;
    font-size: 30px; line-height: 44px; text-align: center; cursor: pointer; opacity: 0.6; transition: opacity 0.2s; }
  .mv__close:hover, .mv__close:focus-visible { opacity: 1; }
  .mv__strip { position: absolute; right: max(16px, 2vw); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; gap: 2px; color: var(--mv-ink, var(--global-text-color)); }
  .mv__bar { display: block; position: relative; width: 24px; height: 9px; margin: 0; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
  .mv__bar i { position: absolute; right: 0; top: 2.5px; width: 10px; height: 4px; border-radius: 2px; background: var(--c, currentColor); opacity: var(--mv-dim, 0.5);
    box-shadow: 0 0 0 1px var(--mv-edge, rgba(127, 127, 127, 0.25)); transition: width 0.35s ease, height 0.35s ease, top 0.35s ease, left 0.35s ease, opacity 0.35s ease; }
  .mv__bar.is-cur i { top: 1.5px; width: 22px; height: 6px; border-radius: 3px; opacity: 1; }
  .mv__bar[hidden] { display: none; }
  .mv__bar:focus { outline: none; }
  .mv__bar:focus-visible i { outline: 2px solid currentColor; outline-offset: 2px; }
  @media (max-width: 599px) {
    .mv__count { bottom: max(18px, 3.5vh, env(safe-area-inset-bottom, 18px)); }
    .mv__strip { top: auto; left: 16px; right: 16px; bottom: max(18px, 3.5vh, env(safe-area-inset-bottom, 18px)); margin-bottom: 34px; transform: none; flex-direction: row; justify-content: center; }
    .mv__bar { width: 10px; height: 20px; }
    .mv__bar i { top: auto; right: auto; bottom: 0; left: 2px; width: 6px; height: 7px; }
    .mv__bar.is-cur i { top: auto; left: 1px; width: 8px; height: 16px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .misc-collage img[data-zoom-src] { transition: transform 0.45s cubic-bezier(0.22, 0.7, 0.2, 1), box-shadow 0.45s ease; }
    .misc-collage img[data-zoom-src]:hover { transform: scale(1.015); box-shadow: 0 16px 32px -20px rgba(0, 0, 0, 0.45); }
    html.misc-tinting body, html.misc-tinting .navbar { transition: background-color 0.7s ease; }
  }
  html.mv-lock, html.mv-lock body { overflow: hidden; }
  @media (prefers-reduced-motion: reduce) {
    .mv, .mv.is-open, .mv__img, .mv__bar i, .misc-collage img[data-zoom-src], html.misc-tinting body, html.misc-tinting .navbar { transition: none; }
    .misc-collage img[data-zoom-src]:hover { transform: none; }
  }
</style>
<script>
  (function () {
    var imgs = Array.prototype.slice.call(document.querySelectorAll(".misc-collage img[data-zoom-src]"));
    if (!imgs.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var SLIDE_MS = reduce ? 0 : 560, WHEEL_LOCK_MS = 650, WHEEL_GAP_MS = 200, WHEEL_MIN = 28, SWIPE_MIN = 40;
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var mv = document.createElement("div");
    mv.className = "mv"; mv.setAttribute("role", "dialog"); mv.setAttribute("aria-modal", "true"); mv.setAttribute("aria-label", "Photo viewer");
    mv.innerHTML = '<div class="mv__count" aria-live="polite"></div><button type="button" class="mv__close" aria-label="Close">&times;</button>';
    var strip = document.createElement("div");
    strip.className = "mv__strip"; strip.setAttribute("role", "group"); strip.setAttribute("aria-label", "Photos");
    var bars = imgs.map(function (g, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "mv__bar"; b.setAttribute("aria-label", "Photo " + (i + 1));
      b.appendChild(document.createElement("i"));
      b.addEventListener("click", function (e) { e.stopPropagation(); jump(i); });
      strip.appendChild(b); return b;
    });
    mv.appendChild(strip);
    document.body.appendChild(mv);
    var countEl = mv.querySelector(".mv__count"), closeBtn = mv.querySelector(".mv__close");
    var opener = null, cur = -1, shown = null, savedY = 0, busyUntil = 0, colours = {};
    var active = imgs.map(function (g, i) { return i; });
    function avg(img) {
      try {
        var c = document.createElement("canvas"); c.width = c.height = 16;
        var x = c.getContext("2d"); x.drawImage(img, 0, 0, 16, 16);
        var d = x.getImageData(0, 0, 16, 16).data, r = 0, g = 0, b = 0;
        for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
        var n = d.length / 4; return [r / n / 255, g / n / 255, b / n / 255];
      } catch (e) { return null; }
    }
    function tone(rgb) {
      var r = rgb[0], g = rgb[1], b = rgb[2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0;
      if (mx !== mn) {
        var dd = mx - mn; s = l > 0.5 ? dd / (2 - mx - mn) : dd / (mx + mn);
        h = (mx === r ? (g - b) / dd + (g < b ? 6 : 0) : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4) * 60;
      }
      var dark = l < 0.36, sat = Math.min(0.52, s * 1.8 + 0.06), hh = h.toFixed(0);
      var pct = function (v) { return (v * 100).toFixed(0) + "%"; };
      return {
        dark: dark, ink: dark ? "#f3f0ea" : "#1d1d1f",
        bg: "hsl(" + hh + " " + pct(sat) + " " + (dark ? 19 : 82) + "%)",
        raw: "rgb(" + Math.round(r * 255) + ", " + Math.round(g * 255) + ", " + Math.round(b * 255) + ")",
        tint: ["hsl(" + hh + " " + pct(Math.min(0.4, s * 1.4 + 0.06)) + " 93%)", "hsl(" + hh + " " + pct(Math.min(0.3, s + 0.05)) + " 11%)"]
      };
    }
    function store(i, el) {
      if (colours[i] === undefined) {
        var a = avg(el); colours[i] = a ? tone(a) : null;
        if (colours[i]) bars[i].style.setProperty("--c", colours[i].raw);
      }
      return colours[i];
    }
    function colourFor(i, then) {
      if (colours[i] !== undefined) return then(colours[i]);
      var g = imgs[i];
      if (g.complete && g.naturalWidth) return then(store(i, g));
      var probe = new Image(); probe.onload = function () { then(store(i, probe)); }; probe.onerror = function () { then(null); }; probe.src = g.currentSrc || g.src;
    }
    imgs.forEach(function (g, i) {
      if (g.complete && g.naturalWidth) store(i, g); else g.addEventListener("load", function () { store(i, g); }, { once: true });
    });
    var filling = false;
    function fillMissing() {
      if (filling) return; filling = true;
      var todo = imgs.map(function (g, i) { return i; }).filter(function (i) { return colours[i] === undefined; });
      var next = function () { var i = todo.shift(); if (i === undefined) { filling = false; return; } colourFor(i, next); };
      next(); next();
    }
    function applyColour(i) {
      colourFor(i, function (t) {
        if (i !== cur || !t) return;
        mv.style.setProperty("--mv-bg", t.bg); mv.style.setProperty("--mv-ink", t.ink);
        mv.style.setProperty("--mv-edge", t.dark ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.1)");
        mv.style.setProperty("--mv-dim", t.dark ? "0.75" : "0.55");
      });
    }
    function box(img) {
      var vw = window.innerWidth, vh = window.innerHeight, phone = vw < 600;
      var ar = (img.naturalWidth || 3) / (img.naturalHeight || 2);
      var maxW = phone ? vw - 32 : vw * 0.7, maxH = phone ? vh * 0.7 : vh * 0.72;
      var w = maxW, h = w / ar; if (h > maxH) { h = maxH; w = h * ar; }
      return { w: Math.round(w), h: Math.round(h) };
    }
    function makeImg(i) {
      var g = imgs[i], el = document.createElement("img");
      el.className = "mv__img"; el.alt = ""; el.draggable = false;
      var b = box(g); el.style.width = b.w + "px"; el.style.height = b.h + "px";
      el.src = g.currentSrc || g.src;
      var hi = new Image(); hi.onload = function () { el.src = hi.src; }; hi.src = g.getAttribute("data-zoom-src");
      return el;
    }
    function preload(i) {
      var at = active.indexOf(i), n = active.length;
      [at - 1, at + 1].forEach(function (k) { var g = imgs[active[(k + n) % n]]; new Image().src = g.getAttribute("data-zoom-src"); });
    }
    function setCount(i) {
      countEl.textContent = pad(active.indexOf(i) + 1) + " / " + pad(active.length);
      bars.forEach(function (b, k) { b.hidden = active.indexOf(k) < 0; b.classList.toggle("is-cur", k === i); if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    }
    function shift(axis, k) { return axis === "y" ? "translate(-50%, calc(-50% + " + (k * 12) + "vh))" : "translate(calc(-50% + " + (k * 12) + "vw), -50%)"; }
    function step(delta, axis) {
      var n = active.length;
      if (cur < 0 || n < 2 || Date.now() < busyUntil) return;
      var next = active[(active.indexOf(cur) + delta + n) % n], off = delta > 0 ? 1 : -1;
      busyUntil = Date.now() + SLIDE_MS;
      var incoming = makeImg(next), outgoing = shown;
      incoming.style.opacity = "0"; incoming.style.transform = shift(axis, off);
      mv.insertBefore(incoming, countEl);
      cur = next; shown = incoming; setCount(cur); applyColour(cur); preload(cur);
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        incoming.style.opacity = "1"; incoming.style.transform = "translate(-50%, -50%)";
        if (outgoing) { outgoing.style.opacity = "0"; outgoing.style.transform = shift(axis, -off); }
      }); });
      setTimeout(function () { if (outgoing && outgoing.parentNode) outgoing.parentNode.removeChild(outgoing); }, SLIDE_MS + 60);
    }
    function jump(j) { if (cur < 0 || j === cur) return; step(active.indexOf(j) - active.indexOf(cur), window.innerWidth < 600 ? "x" : "y"); }
    function open(i) {
      cur = i; savedY = window.pageYOffset;
      ["--mv-bg", "--mv-ink", "--mv-edge", "--mv-dim"].forEach(function (p) { mv.style.removeProperty(p); });
      Array.prototype.forEach.call(mv.querySelectorAll(".mv__img"), function (el) { el.parentNode.removeChild(el); });
      shown = makeImg(i); shown.style.transform = reduce ? "translate(-50%, -50%)" : "translate(-50%, -50%) scale(0.96)";
      mv.insertBefore(shown, countEl);
      setCount(i); applyColour(i); preload(i);
      document.documentElement.classList.add("mv-lock");
      mv.classList.add("is-open");
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (shown) shown.style.transform = "translate(-50%, -50%)"; }); });
      closeBtn.focus({ preventScroll: true });
      setTimeout(fillMissing, 400);
    }
    function close() {
      if (cur < 0) return;
      cur = -1; mv.classList.remove("is-open");
      document.documentElement.classList.remove("mv-lock");
      window.scrollTo(0, savedY);
      if (opener) { opener.focus({ preventScroll: true }); opener = null; }
    }
    imgs.forEach(function (g, i) {
      g.addEventListener("click", function () { open(i); });
      g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", "Open photo " + (i + 1));
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
    });
    closeBtn.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    var swiped = false;
    mv.addEventListener("click", function (e) {
      if (swiped) { swiped = false; return; }
      if (e.target === mv) close();
    });
    document.addEventListener("keydown", function (e) {
      if (cur < 0) return;
      var k = e.key;
      if (k === "Escape") { e.preventDefault(); close(); }
      else if (k === "ArrowRight") { e.preventDefault(); step(1, "x"); }
      else if (k === "ArrowLeft") { e.preventDefault(); step(-1, "x"); }
      else if (k === "ArrowDown" || k === "PageDown") { e.preventDefault(); step(1, "y"); }
      else if (k === "ArrowUp" || k === "PageUp") { e.preventDefault(); step(-1, "y"); }
    });
    var acc = 0, lastEvt = 0, lastStep = 0, inGesture = false;
    mv.addEventListener("wheel", function (e) {
      e.preventDefault();
      var now = Date.now(), gap = now - lastEvt; lastEvt = now;
      if (inGesture && gap < WHEEL_GAP_MS) return;
      inGesture = false;
      if (gap >= WHEEL_GAP_MS) acc = 0;
      if (now - lastStep < WHEEL_LOCK_MS) { acc = 0; inGesture = true; return; }
      var unit = e.deltaMode === 1 ? 16 : 1, horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      acc += (horiz ? e.deltaX : e.deltaY) * unit;
      if (Math.abs(acc) < WHEEL_MIN) return;
      step(acc > 0 ? 1 : -1, horiz ? "x" : "y");
      acc = 0; lastStep = now; inGesture = true;
    }, { passive: false });
    var tx = 0, ty = 0;
    mv.addEventListener("touchstart", function (e) { var t = e.touches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
    mv.addEventListener("touchend", function (e) {
      var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_MIN) return;
      swiped = true; setTimeout(function () { swiped = false; }, 400);
      if (Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1, "x"); else step(dy < 0 ? 1 : -1, "y");
    }, { passive: true });
    var root = document.documentElement, collage = document.querySelector(".misc-collage"), hoverI = -1, pageTint = null;
    function setTint(pair) {
      pageTint = pair; root.classList.add("misc-tinting");
      if (pair) document.body.style.setProperty("--global-bg-color", pair[root.getAttribute("data-theme") === "dark" ? 1 : 0]);
      else document.body.style.removeProperty("--global-bg-color");
    }
    new MutationObserver(function () { if (pageTint) setTint(pageTint); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    // Browse by tone. Each photo carries hand-picked tones in data-tones. The
    // original figures move into a justified, uncropped layout and back, so the
    // viewer, hover tint and keyboard access keep working on the same elements.
    var TONES = [
      { id: "cream", name: "Cream", rgb: [0.83, 0.75, 0.61] }, { id: "gold", name: "Gold", rgb: [0.80, 0.62, 0.22] }, { id: "clay", name: "Clay", rgb: [0.74, 0.39, 0.27] },
      { id: "green", name: "Green", rgb: [0.42, 0.53, 0.36] }, { id: "blue", name: "Blue", rgb: [0.31, 0.50, 0.71] },
      { id: "violet", name: "Violet", rgb: [0.53, 0.46, 0.68] }
    ];
    var everything = active, toneNow = null, homes = imgs.map(function (g) { return g.closest("figure").parentNode; });
    var tools = document.createElement("div"), tones = document.createElement("div"), label = document.createElement("span"), filtered = document.createElement("div");
    tools.className = "misc-tools"; tools.setAttribute("role", "group"); tools.setAttribute("aria-label", "Browse photos by color");
    tones.className = "misc-tools__tones"; label.className = "misc-tools__label"; label.setAttribute("role", "status"); filtered.className = "misc-filtered";
    function toolButton(cls, text, then) {
      var b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = text; b.addEventListener("click", then); return b;
    }
    var allBtn = toolButton("misc-tools__all", "All", function () { pick(null); });
    var toneBtns = TONES.map(function (t) {
      var b = toolButton("misc-tone", "", function () { pick(toneNow === t ? null : t); });
      b.title = t.name; b.setAttribute("aria-label", t.name);
      b.style.setProperty("--tone", "rgb(" + t.rgb.map(function (v) { return Math.round(v * 255); }).join(", ") + ")");
      b.appendChild(document.createElement("i")); tones.appendChild(b); return b;
    });
    var focusBtn = toolButton("misc-tools__focus", "", function () { open(active[0]); opener = focusBtn; });
    // Viewfinder corners around a focus point.
    focusBtn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4"/><circle cx="8" cy="8" r="1.6"/></svg><span>Focus view</span>';
    // Uncropped layout in which every photo gets about the same area, whether it
    // is landscape or portrait. A block of up to five photos is split into rows
    // and columns, each cut has a height of k * width + c, so it fills exactly.
    var GAP = 10, BLOCK_MAX = 5, TRIES = 120;
    function ratio(i) { return imgs[i].getAttribute("width") / imgs[i].getAttribute("height"); }
    function cuts(ids) {
      if (ids.length === 1) return [{ id: ids[0], k: 1 / ratio(ids[0]), c: 0 }];
      var out = [];
      for (var m = 1; m < ids.length; m++) {
        cuts(ids.slice(0, m)).forEach(function (a) { cuts(ids.slice(m)).forEach(function (b) {
          var inv = 1 / a.k + 1 / b.k;
          out.push({ a: a, b: b, down: true, k: a.k + b.k, c: a.c + b.c + GAP });
          out.push({ a: a, b: b, down: false, k: 1 / inv, c: (a.c / a.k + b.c / b.k - GAP) / inv });
        }); });
      }
      return out;
    }
    function place(node, x, y, w, out) {
      var h = node.k * w + node.c;
      if (node.id !== undefined) { out.push({ id: node.id, x: x, y: y, w: w, h: h }); return out; }
      var wa = node.down ? w : (h - node.a.c) / node.a.k;
      place(node.a, x, y, wa, out);
      return node.down ? place(node.b, x, y + node.a.k * w + node.a.c + GAP, w, out) : place(node.b, x + wa + GAP, y, w - wa - GAP, out);
    }
    function bestBlock(ids, W, target, memo) {
      var key = ids.join();
      if (memo[key]) return memo[key];
      var best = { cost: Infinity };
      cuts(ids).forEach(function (n) {
        var boxes = place(n, 0, 0, W, []), cost = 0;
        boxes.forEach(function (p) { cost += p.w < 40 || p.h < 40 ? 1e3 : Math.pow(Math.log(p.w * p.h / target), 2); });
        if (cost < best.cost) best = { cost: cost, boxes: boxes, h: n.k * W + n.c };
      });
      return (memo[key] = best);
    }
    function arrange(ids, W, target, memo) {
      var best = [{ cost: 0 }];
      for (var e = 1; e <= ids.length; e++) {
        best[e] = { cost: Infinity };
        for (var s = Math.max(0, e - BLOCK_MAX); s < e; s++) {
          var b = bestBlock(ids.slice(s, e), W, target, memo);
          if (best[s].cost + b.cost < best[e].cost) best[e] = { cost: best[s].cost + b.cost, from: s, block: b };
        }
      }
      return best;
    }
    function shuffled(ids, seed) {
      var a = ids.slice();
      for (var i = a.length - 1; i > 0; i--) { seed = (seed * 1103515245 + 12345) % 2147483648; var j = seed % (i + 1), x = a[i]; a[i] = a[j]; a[j] = x; }
      return a;
    }
    function layout(reorder) {
      if (!toneNow) return;
      var W = filtered.clientWidth, count = active.length, order, best = null, memo = {};
      var target = W * W * (W < 600 ? 0.18 : 0.2);
      for (var n = 0; n <= (reorder === true ? TRIES : 0); n++) {
        var ids = n ? shuffled(active, n) : active, b = arrange(ids, W, target, memo);
        if (!best || b[count].cost < best[count].cost) { best = b; order = ids; }
      }
      active = order;
      var blocks = [], y = 0;
      for (var end = order.length; end > 0; end = best[end].from) blocks.unshift(best[end].block);
      blocks.forEach(function (b) {
        b.boxes.forEach(function (p) {
          var style = imgs[p.id].closest("figure").style;
          style.left = p.x + "px"; style.top = y + p.y + "px"; style.width = p.w + "px";
        });
        y += b.h + GAP;
      });
      filtered.style.height = y - GAP + "px";
    }
    window.addEventListener("resize", function () { layout(false); });
    function pick(t) {
      toneNow = t;
      active = t ? everything.filter(function (i) { return (imgs[i].getAttribute("data-tones") || "").split(" ").indexOf(t.id) >= 0; }) : everything;
      imgs.forEach(function (g, i) { var fig = g.closest("figure"); fig.removeAttribute("style"); homes[i].appendChild(fig); });
      collage.classList.toggle("is-filtered", !!t); tools.classList.toggle("is-filtered", !!t);
      layout(true);
      if (t) active.forEach(function (i) { filtered.appendChild(imgs[i].closest("figure")); });
      active.forEach(function (i) { strip.appendChild(bars[i]); });
      allBtn.setAttribute("aria-pressed", String(!t));
      toneBtns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(TONES[k] === t)); });
      label.textContent = t ? t.name : "";
      setTint(t ? tone(t.rgb).tint : null);
      if (t && !reduce && filtered.animate) filtered.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
    }
    tools.appendChild(allBtn); tools.appendChild(tones); tools.appendChild(label); tools.appendChild(focusBtn);
    collage.insertBefore(filtered, collage.firstChild); collage.insertBefore(tools, filtered);
    pick(null);

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      imgs.forEach(function (g, i) {
        g.addEventListener("mouseenter", function () {
          hoverI = i;
          colourFor(i, function (t) {
            if (!t || hoverI !== i) return;
            setTint(t.tint);
          });
        });
      });
      collage.addEventListener("mouseleave", function () { hoverI = -1; setTint(toneNow ? tone(toneNow.rgb).tint : null); });
    }
    window.addEventListener("resize", function () {
      if (cur < 0 || !shown) return; var b = box(imgs[cur]); shown.style.width = b.w + "px"; shown.style.height = b.h + "px";
    });
  })();
</script>
