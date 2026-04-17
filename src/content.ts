function removeStickers() {
  document.querySelectorAll("yt-overlay-sticker").forEach((el) => el.remove());
}

removeStickers();

const observer = new MutationObserver(() => {
  removeStickers();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
