// Click a video thumbnail (preview_video in papers.bib, rendered by bib.liquid)
// to open its larger copy, the way medium-zoom opens images (see zoom.js).
// The overlay look lives in _sass/_base.scss (.video-zoom-overlay / .video-zoom-video).
(function () {
  const DURATION_MS = 200; // matches the transitions in _base.scss
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const background = () => getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color").trim() + "ee";
  const margin = () => (typeof zoomMargin === "function" ? zoomMargin() : 24);
  let current = null;

  function close() {
    if (!current) return;
    const { overlay, video, thumb, from } = current;
    current = null;
    video.style.transform = from;
    overlay.style.opacity = "0";
    const done = () => {
      overlay.remove();
      video.remove();
      thumb.style.visibility = "";
    };
    if (reduceMotion) done();
    else setTimeout(done, DURATION_MS);
  }

  function open(thumb) {
    const r = thumb.getBoundingClientRect();
    const m = margin();
    // Fill up to the margin; data-zoom-w / data-zoom-h, when set, cap it at the file's size.
    const capW = Number(thumb.dataset.zoomW) || Infinity;
    const capH = Number(thumb.dataset.zoomH) || Infinity;
    const scale = Math.min(
      Math.min(Math.max(r.width, capW), window.innerWidth - 2 * m) / r.width,
      Math.min(Math.max(r.height, capH), window.innerHeight - 2 * m) / r.height
    );
    const w = r.width * scale;
    const h = r.height * scale;
    const x = (window.innerWidth - w) / 2;
    const y = (window.innerHeight - h) / 2;

    const overlay = document.createElement("div");
    overlay.className = "video-zoom-overlay";
    overlay.style.background = background();

    const video = document.createElement("video");
    video.className = "video-zoom-video";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    video.poster = thumb.dataset.zoomPoster || thumb.poster;
    video.src = thumb.dataset.zoomSrc;
    video.setAttribute("aria-label", thumb.getAttribute("aria-label") || "");
    Object.assign(video.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
    const from = "translate(" + (r.left - x) + "px," + (r.top - y) + "px) scale(" + r.width / w + ")";
    video.style.transform = from;
    // Continue from where the thumbnail is, so the zoom reads as the same clip.
    video.addEventListener(
      "loadedmetadata",
      () => {
        try {
          video.currentTime = thumb.currentTime % video.duration;
        } catch (e) {}
        video.play().catch(() => {});
      },
      { once: true }
    );

    document.body.append(overlay, video);
    thumb.style.visibility = "hidden";
    current = { overlay, video, thumb, from, scrollY: window.scrollY };
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        overlay.style.opacity = "1";
        video.style.transform = "none";
      })
    );
    overlay.addEventListener("click", close);
    video.addEventListener("click", close);
  }

  document.addEventListener("click", (e) => {
    const thumb = e.target.closest && e.target.closest("video[data-zoom-src]");
    if (thumb && !current) open(thumb);
  });
  document.addEventListener("keyup", (e) => {
    if (e.key === "Escape") close();
  });
  window.addEventListener(
    "scroll",
    () => {
      if (current && Math.abs(window.scrollY - current.scrollY) > 40) close();
    },
    { passive: true }
  );
  window.addEventListener("resize", close);
})();
