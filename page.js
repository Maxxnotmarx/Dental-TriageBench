const copyButton = document.querySelector('#copy');
const citation = document.querySelector('#bib');
const status = document.querySelector('#copy-status');
let reset;

if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyButton.textContent = 'Copied';
      status.textContent = 'Citation copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Citation selected. Use the copy command to copy it.';
      copyButton.textContent = 'Text selected';
    }
    reset = setTimeout(() => {
      copyButton.textContent = 'Copy BibTeX';
      status.textContent = '';
    }, 2400);
  });
}
