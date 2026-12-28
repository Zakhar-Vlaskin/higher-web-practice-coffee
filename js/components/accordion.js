const accordion = document.querySelector('.accordion');

function updatePanelHeight(panel) {
  panel.style.maxHeight = panel.inert ? '0px' : `${panel.scrollHeight}px`;
}

accordion.addEventListener('click', (event) => {
  const button = event.target.closest('.accordion__button');
  if (!button) return;

  const panel = document.getElementById(button.getAttribute('aria-controls'));
  const willExpand = button.getAttribute('aria-expanded') !== 'true';

  button.setAttribute('aria-expanded', String(willExpand));
  panel.inert = !willExpand;
  updatePanelHeight(panel);
});

window.addEventListener('resize', () => {
  const expandedPanels = accordion.querySelectorAll('.accordion__panel:not([inert])');
  expandedPanels.forEach(updatePanelHeight);
});
