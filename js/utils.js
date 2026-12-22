(function () {
  window.MMM = window.MMM || {};

  const Utils = {
    uid(prefix = 'id') {
      return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    },

    escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatCurrency(val, currency = 'INR') {
      const num = Number(val) || 0;
      try {
        return new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency,
          maximumFractionDigits: 0
        }).format(num);
      } catch {
        return `₹${num.toLocaleString()}`;
      }
    },

    formatNumber(val) {
      return (Number(val) || 0).toLocaleString('en-IN');
    },

    formatDate(iso) {
      if (!iso) return '—';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    },

    formatDateTime(iso) {
      if (!iso) return '—';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    },

    downloadFile(filename, content, mimeType = 'text/plain;charset=utf-8;') {
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    toCSV(rows, columns) {
      const header = columns.map((c) => `"${c.label}"`).join(',');
      const body = rows.map((row) =>
        columns
          .map((c) => {
            const v = row[c.key] ?? '';
            return `"${String(v).replace(/"/g, '""')}"`;
          })
          .join(',')
      );
      return [header, ...body].join('\n');
    },

    parseCSV(text) {
      const lines = text.trim().split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) return [];
      const headers = lines[0].split(',').map((h) => h.replace(/^"|"$/g, '').trim().toLowerCase());
      return lines.slice(1).map((line) => {
        const vals = line.split(',').map((v) => v.replace(/^"|"$/g, '').trim());
        const obj = {};
        headers.forEach((h, i) => {
          obj[h] = vals[i] || '';
        });
        return obj;
      });
    },

    copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return Promise.resolve();
    },

    animateCounter(el, target, formatter = (v) => v) {
      if (!el) return;
      const start = 0;
      const duration = 550;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (target - start) * eased);
        el.textContent = formatter(current);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    },

    statusBadge(status) {
      const s = String(status || '').toLowerCase();
      if (['connected', 'converted', 'completed', 'active', 'published', 'paid'].includes(s)) {
        return `<span class="badge badge-success"><span class="badge-dot"></span>${Utils.escapeHtml(status)}</span>`;
      }
      if (['connecting', 'queued', 'scheduled', 'in progress', 'negotiation', 'proposal'].includes(s)) {
        return `<span class="badge badge-info"><span class="badge-dot"></span>${Utils.escapeHtml(status)}</span>`;
      }
      if (['attention required', 'paused', 'pending', 'no answer', 'draft'].includes(s)) {
        return `<span class="badge badge-warning"><span class="badge-dot"></span>${Utils.escapeHtml(status)}</span>`;
      }
      if (['failed', 'lost', 'disconnected', 'not connected'].includes(s)) {
        return `<span class="badge badge-danger"><span class="badge-dot"></span>${Utils.escapeHtml(status)}</span>`;
      }
      return `<span class="badge badge-neutral">${Utils.escapeHtml(status)}</span>`;
    }
  };

  window.MMM.Utils = Utils;
})();
