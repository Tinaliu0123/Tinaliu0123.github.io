// Initialize medium zoom.
// Up to ~80% of the viewport width on wider screens; near full width on phones,
// where a larger margin would make the zoomed image smaller than its thumbnail.
// video-zoom.js uses the same rule.
const zoomMargin = () => (window.innerWidth < 576 ? 8 : Math.round(Math.max(24, window.innerWidth * 0.1)));

$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee", // + 'ee' for trasparency.
    margin: zoomMargin(),
  });
  window.addEventListener("resize", () => medium_zoom.update({ margin: zoomMargin() }));
});
