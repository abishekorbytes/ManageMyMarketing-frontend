(function () {
  window.MMM = window.MMM || {};

  const Toast = {
    show(title, message = '', type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const el = document.createElement('div');
      el.className = `toast ${type}`;
      el.innerHTML = `
        <div class="toast-body">
          <div class="toast-title">${window.MMM.Utils.escapeHtml(title)}</div>
          ${message ? `<div>${window.MMM.Utils.escapeHtml(message)}</div>` : ''}
        </div>
      `;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(20px)';
        el.style.transition = 'all 0.2s ease';
        setTimeout(() => el.remove(), 220);
      }, 3400);
    }
  };

  window.MMM.Toast = Toast;
})();
