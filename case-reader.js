const reader = document.querySelector("[data-case-reader]");

if (reader) {
  const sheets = [...reader.querySelectorAll(".case-sheet")];
  const chapters = [...reader.querySelectorAll("[data-chapter]")];
  const turns = [...reader.querySelectorAll("[data-turn]")];
  const status = reader.querySelector("[data-page-status]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let changing = false;

  function displayPage(next, fadeIn = false) {
    current = next;
    sheets.forEach((sheet, i) => {
      sheet.hidden = i !== current;
      sheet.classList.remove("fade-out", "fade-in");
    });
    if (fadeIn) sheets[current].classList.add("fade-in");
    chapters.forEach((chapter, i) => {
      if (i === current) chapter.setAttribute("aria-current", "step");
      else chapter.removeAttribute("aria-current");
    });
    turns.forEach(button => {
      const target = current + Number(button.dataset.turn);
      button.setAttribute("aria-disabled", String(target < 0 || target >= sheets.length));
    });
    status.textContent = `Page ${current + 1} of ${sheets.length}`;
  }

  function showPage(next, focusChapter = false) {
    if (changing || next < 0 || next >= sheets.length || next === current) return;
    if (focusChapter) chapters[next].focus();
    if (reducedMotion.matches) {
      displayPage(next);
      return;
    }
    changing = true;
    sheets[current].classList.remove("fade-in");
    sheets[current].classList.add("fade-out");
    setTimeout(() => {
      displayPage(next, true);
      changing = false;
    }, 140);
  }

  chapters.forEach(button => button.addEventListener("click", () => showPage(Number(button.dataset.chapter))));
  turns.forEach(button => button.addEventListener("click", () => showPage(current + Number(button.dataset.turn), true)));
  reader.querySelector(".case-chapters").addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showPage(current + (event.key === "ArrowRight" ? 1 : -1), true);
  });
  displayPage(0);
  reader.querySelectorAll("nav[hidden]").forEach(nav => { nav.hidden = false; });
}
