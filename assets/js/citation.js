const citation = document.querySelector('#citation pre code');
const heading = document.querySelector('#citation h2');
if (citation && heading && navigator.clipboard) {
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'link-btn cursor-pointer font-sans';
  copy.textContent = 'Copy BibTeX';
  copy.setAttribute('aria-live', 'polite');
  heading.append(copy);
  let reset;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.innerText.trim());
      copy.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected for copying';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2200);
  });
}
