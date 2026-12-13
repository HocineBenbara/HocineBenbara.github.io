(() => {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'scrollTopBtn';
  button.className = 'scroll-top-btn';
  button.textContent = '↑';
  document.body.append(button);

  const root = document.documentElement;
  function updateLabel() {
    const lang = root.dataset.lang || root.lang;
    button.title = lang.startsWith('fr') ? 'Retour en haut' : 'Back to top';
    button.setAttribute('aria-label', button.title);
  }
  new MutationObserver(updateLabel).observe(root, { attributeFilter: ['data-lang', 'lang'] });
  updateLabel();

  function updateVisibility() {
    button.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();

  button.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  });
})();
