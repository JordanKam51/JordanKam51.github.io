// Hover previews a summary. Clicking keeps it open when the pointer leaves.
document.querySelectorAll('.selected-paper').forEach(paper => {
  const button = paper.querySelector('.paper-toggle');
  const summary = paper.querySelector('.paper-summary');
  let pinned = false;
  let timer;

  function expand(open) {
    button.setAttribute('aria-expanded', String(open));
    summary.inert = !open;
  }

  paper.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !pinned) {
      timer = setTimeout(() => expand(true), 200);
    }
  });
  paper.addEventListener('pointerleave', () => {
    clearTimeout(timer);
    if (!pinned && !summary.contains(document.activeElement)) expand(false);
  });
  paper.addEventListener('click', event => {
    if (event.target.closest('a, .paper-summary') || window.getSelection()?.toString()) return;
    clearTimeout(timer);
    pinned = !pinned;
    expand(pinned);
  });
  paper.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    clearTimeout(timer);
    pinned = false;
    button.focus();
    expand(false);
  });
});
