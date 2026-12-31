function createAbout(dialog) {
  const intro = dialog.querySelector(".about-intro");
  const story = dialog.querySelector("#about-story");
  const more = intro.querySelector(".about-more");

  function showStory(active) {
    intro.hidden = active;
    story.hidden = !active;
    if (dialog.open) {
      const target = active ? story.querySelector("h3") : more;
      target.focus({ preventScroll: true });
    }
  }

  more.addEventListener("click", () => showStory(true));
  story.querySelector(".about-back").addEventListener("click", () => showStory(false));
  return createEnvelopePopup(dialog, () => showStory(false));
}
