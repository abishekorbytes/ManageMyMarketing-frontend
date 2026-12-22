(function () {
  window.MMM = window.MMM || {};

  const Charts = {
    lineChart(labels, values, color = '#2563EB', height = 210) {
      const w = 520;
      const h = height;
      const pad = 32;
      const max = Math.max(...values, 1) * 1.15;
      const stepX = (w - pad * 2) / Math.max(values.length - 1, 1);

      const pts = values.map((v, i) => {
        const x = pad + i * stepX;
        const y = h - pad - ((v / max) * (h - pad * 2));
        return [x, y];
      });

      const polyline = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const area = `${pad},${h - pad} ${polyline} ${pts[pts.length - 1][0].toFixed(1)},${h - pad}`;
      const gradId = `lg_${Math.random().toString(36).slice(2, 7)}`;

      return `
        <svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Line Chart">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="${color}" stop-opacity="0.01"/>
            </linearGradient>
          </defs>
          ${[0.25, 0.5, 0.75, 1].map((r) => {
            const gy = h - pad - r * (h - pad * 2);
            return `<line x1="${pad}" y1="${gy}" x2="${w - pad}" y2="${gy}" stroke="var(--border)" stroke-dasharray="4 4"/>`;
          }).join('')}
          <polygon points="${area}" fill="url(#${gradId})"/>
          <polyline class="chart-line-anim" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polyline}"/>
          ${pts.map((p, i) => `
            <circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--surface)" stroke="${color}" stroke-width="2.5">
              <title>${labels[i]}: ${values[i].toLocaleString()}</title>
            </circle>
            <text x="${p[0]}" y="${h - 10}" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${labels[i]}</text>
          `).join('')}
        </svg>
      `;
    },

    barChart(labels, values, colors = ['#2563EB'], height = 210) {
      const w = 520;
      const h = height;
      const pad = 32;
      const max = Math.max(...values, 1) * 1.15;
      const slot = (w - pad * 2) / Math.max(values.length, 1);
      const barW = Math.min(38, slot * 0.56);

      return `
        <svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar Chart">
          ${[0.25, 0.5, 0.75, 1].map((r) => {
            const gy = h - pad - r * (h - pad * 2);
            return `<line x1="${pad}" y1="${gy}" x2="${w - pad}" y2="${gy}" stroke="var(--border)" stroke-dasharray="4 4"/>`;
          }).join('')}
          ${values.map((v, i) => {
            const bh = (v / max) * (h - pad * 2);
            const x = pad + i * slot + (slot - barW) / 2;
            const y = h - pad - bh;
            const col = colors[i % colors.length];
            return `
              <rect class="chart-bar-anim" style="animation-delay:${i * 0.06}s" x="${x}" y="${y}" width="${barW}" height="${bh}" rx="6" fill="${col}">
                <title>${labels[i]}: ${v.toLocaleString()}</title>
              </rect>
              <text x="${x + barW / 2}" y="${h - 10}" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${labels[i]}</text>
            `;
          }).join('')}
        </svg>
      `;
    },

    donutChart(segments, size = 190) {
      const total = segments.reduce((a, b) => a + b.value, 0) || 1;
      const r = 64;
      const cx = size / 2;
      const cy = size / 2;
      const circ = 2 * Math.PI * r;
      let offset = 0;

      const circles = segments.map((seg) => {
        const len = (seg.value / total) * circ;
        const dash = `${len} ${circ - len}`;
        const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="${seg.color}" stroke-width="20" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"><title>${seg.label}: ${seg.value}</title></circle>`;
        offset += len;
        return el;
      });

      return `
        <div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap;justify-content:center;width:100%;">
          <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="var(--surface-muted)" stroke-width="20"/>
            ${circles.join('')}
            <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="20" font-weight="800" fill="var(--text-primary)">${total}</text>
            <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Total</text>
          </svg>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:140px;">
            ${segments.map((s) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12.5px;">
                <span style="display:inline-flex;align-items:center;gap:7px;color:var(--text-secondary);">
                  <span style="width:10px;height:10px;border-radius:3px;background:${s.color};"></span>
                  ${s.label}
                </span>
                <strong style="color:var(--text-primary);">${s.value}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  };

  window.MMM.Charts = Charts;
})();
