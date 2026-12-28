const headerMenuToggle = document.querySelector('.header__menu-toggle');
const lastMenuLink = document.querySelector('.header__item:last-child .header__link');
const pageSections = document.querySelectorAll('main, footer');
const mobileViewport = window.matchMedia('(width < 704px)');

function isMenuOpen() {
  return headerMenuToggle.getAttribute('aria-expanded') === 'true';
}

function setMenuOpen(isOpen) {
  headerMenuToggle.setAttribute('aria-expanded', String(isOpen));

  // Пока меню открыто, содержимое под ним недоступно для фокуса и кликов.
  for (const section of pageSections) {
    section.inert = isOpen;
  }

  if (isOpen) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    headerMenuToggle.focus();
  }
}

headerMenuToggle.addEventListener('click', () => {
  setMenuOpen(!isMenuOpen());
});

document.addEventListener('keydown', (event) => {
  if (!isMenuOpen()) return;

  if (event.key === 'Escape') {
    setMenuOpen(false);
    headerMenuToggle.focus();
    return;
  }

  if (event.key !== 'Tab') return;

  if (event.shiftKey && document.activeElement === headerMenuToggle) {
    event.preventDefault();
    lastMenuLink.focus();
  } else if (!event.shiftKey && document.activeElement === lastMenuLink) {
    event.preventDefault();
    headerMenuToggle.focus();
  }
});

mobileViewport.addEventListener('change', () => {
  if (!mobileViewport.matches) setMenuOpen(false);
});
