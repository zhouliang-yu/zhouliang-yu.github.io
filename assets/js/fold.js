const fold = document.querySelector(".fold");

document.addEventListener("click", (event) => {
  const openNote = fold.querySelector("details[open]");
  if (openNote && !event.composedPath().includes(openNote)) {
    openNote.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openNote = fold.querySelector("details[open]");
  if (!openNote) return;

  openNote.open = false;
  if (fold.contains(document.activeElement)) {
    openNote.querySelector("summary").focus();
  }
});
