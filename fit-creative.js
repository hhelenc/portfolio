const layout = document.querySelector(".case-strategy-creative");

if (layout) {
  const strategy = layout.firstElementChild;
  const creative = layout.querySelector(".case-creative");
  const stacked = matchMedia("(max-width: 730px)");
  let frame;

  function fitCreative() {
    creative.style.removeProperty("--creative-scale");
    if (stacked.matches) return;

    const available = strategy.getBoundingClientRect().height;
    const creativeHeight = () => creative.getBoundingClientRect().height;
    if (creativeHeight() <= available) return;

    let low = 0;
    let high = 1;
    for (let i = 0; i < 12; i++) {
      const scale = (low + high) / 2;
      creative.style.setProperty("--creative-scale", scale);
      if (creativeHeight() > available) high = scale;
      else low = scale;
    }
    creative.style.setProperty("--creative-scale", low);
  }

  function scheduleFit() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fitCreative);
  }

  new ResizeObserver(scheduleFit).observe(strategy);
  window.addEventListener("resize", scheduleFit);
  creative.addEventListener("load", scheduleFit, true);
  document.fonts.ready.then(scheduleFit);
  scheduleFit();
}

const teaserPlayer = document.querySelector(".teaser-player");

if (teaserPlayer) {
  const iframe = teaserPlayer.querySelector("iframe");
  new ResizeObserver(([entry]) => {
    teaserPlayer.style.setProperty("--teaser-player-scale", entry.contentRect.width / iframe.offsetWidth);
  }).observe(teaserPlayer);
}
