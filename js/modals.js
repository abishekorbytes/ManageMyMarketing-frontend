(function () {
  window.MMM = window.MMM || {};

  const Modals = {
    open({ title, bodyHtml, footerHtml = '', size = 'md', onMount }) {
      const root = document.getElementById('modal-root');
      if (!root) return;
      root.innerHTML = `
        <div class="modal-backdrop" data-modal-close></div>
        <div class="modal-dialog ${size === 'lg' ? 'modal-lg' : ''}" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h3 class="modal-title">${window.MMM.Utils.escapeHtml(title)}</h3>
            <button class="icon-btn" data-modal-close aria-label="Close modal">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
        </div>
      `;
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');

      root.querySelectorAll('[data-modal-close]').forEach((el) => {
        el.addEventListener('click', () => Modals.close());
      });

      if (typeof onMount === 'function') {
        onMount(root);
      }
    },

    close() {
      const root = document.getElementById('modal-root');
      if (!root) return;
      root.classList.remove('open');
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML = '';
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') Modals.close();
  });

  window.MMM.Modals = Modals;
})();
