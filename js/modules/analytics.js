(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  function render(mode = 'analytics') {
    const main = document.getElementById('main-content');
    const { Store, Utils, Charts, Toast } = window.MMM;
    const state = Store.getState();

    const totalRev = state.customers.reduce((a, b) => a + (Number(b.ltv) || 0), 0);
    const leadsTotal = state.leads.length;
    const converted = state.leads.filter((l) => l.stage === 'Converted').length;
    const convRate = leadsTotal ? Math.round((converted / leadsTotal) * 100) : 0;
    const totalClicks = state.campaigns.reduce((a, b) => a + (b.clicked || 0), 0);
    const totalConvCamp = state.campaigns.reduce((a, b) => a + (b.conversions || 0), 0);

    const isAttr = mode === 'attribution';

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">${isAttr ? 'Marketing Attribution' : 'Enterprise Analytics'}</h1>
          <p class="page-subtitle">${isAttr ? 'Multi-touch channel attribution, pipeline influence, and ROI breakdown.' : 'Comprehensive performance across leads, campaigns, revenue, and marketing spend.'}</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" id="btn-export-csv">Export CSV</button>
          <button class="btn btn-primary" id="btn-export-json">Export JSON</button>
        </div>
      </div>

      <section class="kpi-grid">
        <div class="card kpi-card"><span class="kpi-label">Attributed Revenue</span><div class="kpi-value">${Utils.formatCurrency(totalRev)}</div></div>
        <div class="card kpi-card"><span class="kpi-label">Lead Conversion</span><div class="kpi-value">${convRate}%</div></div>
        <div class="card kpi-card"><span class="kpi-label">Campaign Clicks</span><div class="kpi-value">${Utils.formatNumber(totalClicks)}</div></div>
        <div class="card kpi-card"><span class="kpi-label">Campaign Conversions</span><div class="kpi-value">${Utils.formatNumber(totalConvCamp)}</div></div>
      </section>

      <section class="charts-grid">
        <div class="card">
          <div class="card-header"><h3 class="card-title">${isAttr ? 'Channel Attribution Share' : 'Revenue Trajectory'}</h3></div>
          <div class="card-body chart-container">
            ${isAttr
              ? Charts.donutChart([
                  { label: 'LinkedIn', value: 38, color: '#2563EB' },
                  { label: 'Email', value: 29, color: '#0D9488' },
                  { label: 'WhatsApp', value: 21, color: '#16A34A' },
                  { label: 'Referral', value: 12, color: '#F97316' }
                ])
              : Charts.lineChart(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [320000, 410000, 485000, 560000, 690000, totalRev], '#2563EB')}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><h3 class="card-title">Conversion Funnel</h3></div>
          <div class="card-body chart-container">
            ${Charts.barChart(
              ['New', 'Qualified', 'Proposal', 'Negotiation', 'Converted'],
              ['New', 'Qualified', 'Proposal', 'Negotiation', 'Converted'].map((st) => state.leads.filter((l) => l.stage === st).length),
              ['#2563EB', '#0D9488', '#F97316', '#FB7185', '#16A34A']
            )}
          </div>
        </div>
      </section>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Channel & Campaign Performance Report</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Campaign</th><th>Channel</th><th>Delivered</th><th>Opened</th><th>Clicked</th><th>Conversions</th><th>CTR</th></tr></thead>
            <tbody>
              ${state.campaigns.map((c) => {
                const ctr = c.delivered ? ((c.clicked / c.delivered) * 100).toFixed(1) : '0.0';
                return `
                  <tr>
                    <td><strong>${Utils.escapeHtml(c.name)}</strong></td>
                    <td>${Utils.escapeHtml(c.channel)}</td>
                    <td>${Utils.formatNumber(c.delivered)}</td>
                    <td>${Utils.formatNumber(c.opened)}</td>
                    <td>${Utils.formatNumber(c.clicked)}</td>
                    <td><strong>${Utils.formatNumber(c.conversions)}</strong></td>
                    <td><span class="badge badge-info">${ctr}%</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelector('#btn-export-json')?.addEventListener('click', () => {
      Utils.downloadFile('ssme-analytics-report.json', JSON.stringify({
        exportedAt: new Date().toISOString(),
        workspace: state.settings.workspace,
        organization: state.settings.organization,
        summary: { totalRev, leadsTotal, converted, convRate, totalClicks, totalConvCamp },
        campaigns: state.campaigns
      }, null, 2), 'application/json');
      Toast.show('JSON Exported', 'Analytics report downloaded.', 'success');
    });

    main.querySelector('#btn-export-csv')?.addEventListener('click', () => {
      const csv = Utils.toCSV(state.campaigns, [
        { key: 'name', label: 'Campaign' },
        { key: 'channel', label: 'Channel' },
        { key: 'status', label: 'Status' },
        { key: 'delivered', label: 'Delivered' },
        { key: 'opened', label: 'Opened' },
        { key: 'clicked', label: 'Clicked' },
        { key: 'conversions', label: 'Conversions' }
      ]);
      Utils.downloadFile('ssme-campaign-analytics.csv', csv, 'text/csv;charset=utf-8;');
      Toast.show('CSV Exported', 'Campaign report downloaded.', 'success');
    });
  }

  window.MMM.Modules.Analytics = { render };
})();
