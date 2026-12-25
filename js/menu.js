(() => {
  const button = document.querySelector('.menu-toggle');
  const menu = document.getElementById('site-menu');
  if (!button || !menu) return;
  const mobile = matchMedia('(max-width: 1150px)');
  function toggle(open) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '×' : '☰';
  }
  button.closest('nav').classList.add('menu-ready');
  button.addEventListener('click', () => toggle(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) toggle(false);
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && event.target !== button) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      toggle(false);
      button.focus();
    }
  });
  mobile.addEventListener('change', () => toggle(false));
})();
