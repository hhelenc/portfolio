const reader = document.querySelector("[data-case-reader]");

if (reader) {
  const sheets = [...reader.querySelectorAll(".case-sheet")];
  const chapters = [...reader.querySelectorAll("[data-chapter]")];
  const turns = [...reader.querySelectorAll("[data-turn]")];
  const status = reader.querySelector("[data-page-status]");
  let current = 0;

  function showPage(next, animate = true) {
    if (next < 0 || next >= sheets.length || (animate && next === current)) return;
    const direction = next > current ? "turn-forward" : "turn-back";
    current = next;
    sheets.forEach((sheet, i) => {
      sheet.hidden = i !== current;
      sheet.classList.remove("turn-forward", "turn-back");
      if (i === current && animate) sheet.classList.add(direction);
    });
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

  chapters.forEach(button => button.addEventListener("click", () => showPage(Number(button.dataset.chapter))));
  turns.forEach(button => button.addEventListener("click", () => {
    const next = current + Number(button.dataset.turn);
    if (next < 0 || next >= sheets.length) return;
    showPage(next);
    chapters[current].focus();
  }));
  reader.querySelector(".case-chapters").addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const next = current + (event.key === "ArrowRight" ? 1 : -1);
    if (next < 0 || next >= sheets.length) return;
    event.preventDefault();
    showPage(next);
    chapters[current].focus();
  });
  showPage(0, false);
  reader.querySelectorAll("nav[hidden]").forEach(nav => { nav.hidden = false; });
}
