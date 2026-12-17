const dialog = document.querySelector('#figure-dialog');
const enlargedFigure = document.querySelector('#enlarged-figure');
let lastTrigger;

document.querySelectorAll('[data-zoom]').forEach(button => {
  button.addEventListener('click', () => {
    lastTrigger = button;
    enlargedFigure.src = button.dataset.zoom;
    enlargedFigure.alt = button.querySelector('img').alt;
    dialog.showModal();
    document.body.classList.add('dialog-open');
    document.querySelector('.dialog-body').scrollTo(0, 0);
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  lastTrigger?.focus({ preventScroll: true });
});

const bibtex = document.querySelector('#bibtex');
const copyButton = document.querySelector('#copy-bibtex');
const copyStatus = document.querySelector('#copy-status');
let statusTimer;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(statusTimer);
  try {
    await navigator.clipboard.writeText(bibtex.textContent);
    copyStatus.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bibtex);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Text selected. Use your device’s Copy command.';
  }
  statusTimer = setTimeout(() => { copyStatus.textContent = ''; }, 5000);
});
