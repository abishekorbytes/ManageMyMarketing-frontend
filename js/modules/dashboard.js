(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  let timeRange = '30D';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Charts } = window.MMM;
    const state = Store.getState();
    const widgets = state.settings.dashboardWidgets || {};

    const mult = timeRange === '7D' ? 0.32 : timeRange === '90D' ? 2.65 : 1;
    const activeLeads = state.leads.filter((l) => !['Converted', 'Lost'].includes(l.stage)).length;
    const pipelineVal = state.leads.filter((l) => l.stage !== 'Lost').reduce((a, b) => a + (Number(b.value) || 0), 0);
    const convertedRev = state.leads.filter((l) => l.stage === 'Converted').reduce((a, b) => a + (Number(b.value) || 0), 0) + Math.round(450000 * mult);
    const convRate = state.leads.length ? Math.round((state.leads.filter((l) => l.stage === 'Converted').length / state.leads.length) * 100) : 0;
    const runningCampaigns = state.campaigns.filter((c) => c.status === 'Active').length;
    const totalCustomers = state.customers.length;
    const pendingFollowups = state.calls.filter((c) => c.status === 'Queued').length + state.tasks.filter((t) => t.status !== 'Completed').length;
    const marketingSpend = Math.round(185000 * mult);

    const labels = timeRange === '7D' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] :
                   timeRange === '90D' ? ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] :
                   ['W1', 'W2', 'W3', 'W4'];
    const revSeries = labels.map((_, i) => Math.round((140000 + i * 42000 + (i % 2) * 18000) * (timeRange === '7D' ? 0.25 : 1)));
    const leadSeries = labels.map((_, i) => Math.round((18 + i * 6 + (i % 2) * 4) * (timeRange === '90D' ? 2.1 : 1)));

    const priorityCounts = ['High', 'Medium', 'Low'].map((p) => ({
      label: p,
      value: state.leads.filter((l) => l.priority === p).length,
      color: p === 'High' ? '#FB7185' : p === 'Medium' ? '#F97316' : '#0D9488'
    }));

    const sourceNames = ['LinkedIn', 'Email', 'WhatsApp', 'Referral', 'Instagram'];
    const sourceValues = sourceNames.map((src) => state.leads.filter((l) => l.source === src).length);

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Market Dashboard</h1>
          <p class="page-subtitle">Monitor marketing performance, lead acquisition and business growth.</p>
        </div>
        <div class="page-actions">
          <div class="tabs-bar">
            ${['7D', '30D', '90D'].map((r) => `
              <button class="tab-btn ${timeRange === r ? 'active' : ''}" data-range="${r}">${r}</button>
            `).join('')}
          </div>
          <button class="btn btn-secondary" id="btn-customize-dash">Customize Dashboard</button>
          <button class="btn btn-primary" id="btn-dash-add-lead">+ Add Lead</button>
          <button class="btn btn-teal" id="btn-dash-campaign">+ Create Campaign</button>
          <button class="btn btn-secondary" id="btn-dash-social">Schedule Post</button>
          <button class="btn btn-ghost" id="btn-dash-reports">View Reports</button>
        </div>
      </div>

      ${widgets.kpis !== false ? `
        <section class="kpi-grid stagger-grid">
          <a href="leads.html" class="card card-hover kpi-card" data-dash-nav="leads" title="Go to Leads">
            <div class="kpi-top">
              <span class="kpi-label">Active Leads</span>
              <span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">👥</span>
            </div>
            <div class="kpi-value" data-counter="${activeLeads}">${activeLeads}</div>
            <div class="kpi-foot"><span>Open pipeline</span><span class="badge badge-info">${timeRange}</span></div>
          </a>
          <a href="leads.html" class="card card-hover kpi-card" data-dash-nav="leads" title="Go to Leads">
            <div class="kpi-top">
              <span class="kpi-label">Pipeline Value</span>
              <span class="kpi-icon" style="background:var(--teal-soft);color:var(--teal);">💼</span>
            </div>
            <div class="kpi-value">${Utils.formatCurrency(pipelineVal)}</div>
            <div class="kpi-foot"><span>Qualified deals</span><span class="badge badge-success">+14.2%</span></div>
          </a>
          <a href="analytics.html" class="card card-hover kpi-card" data-dash-nav="analytics" title="Go to Analytics">
            <div class="kpi-top">
              <span class="kpi-label">Converted Revenue</span>
              <span class="kpi-icon" style="background:var(--orange-soft);color:var(--orange);">📈</span>
            </div>
            <div class="kpi-value">${Utils.formatCurrency(convertedRev)}</div>
            <div class="kpi-foot"><span>Closed won</span><span class="badge badge-success">+18.6%</span></div>
          </a>
          <a href="analytics.html" class="card card-hover kpi-card" data-dash-nav="analytics" title="Go to Analytics">
            <div class="kpi-top">
              <span class="kpi-label">Conversion Rate</span>
              <span class="kpi-icon" style="background:var(--coral-soft);color:var(--coral);">🎯</span>
            </div>
            <div class="kpi-value">${convRate}%</div>
            <div class="kpi-foot"><span>Lead-to-customer</span><span class="badge badge-neutral">Target 22%</span></div>
          </a>
          <a href="campaigns.html" class="card card-hover kpi-card" data-dash-nav="campaigns" title="Go to Campaigns">
            <div class="kpi-top"><span class="kpi-label">Campaigns Running</span></div>
            <div class="kpi-value">${runningCampaigns}</div>
            <div class="kpi-foot"><span>Multi-channel active</span></div>
          </a>
          <a href="customers.html" class="card card-hover kpi-card" data-dash-nav="customers" title="Go to Customers">
            <div class="kpi-top"><span class="kpi-label">Total Customers</span></div>
            <div class="kpi-value">${totalCustomers}</div>
            <div class="kpi-foot"><span>Enterprise & Growth</span></div>
          </a>
          <a href="calls.html" class="card card-hover kpi-card" data-dash-nav="calls" title="Go to Call Queue">
            <div class="kpi-top"><span class="kpi-label">Pending Follow-ups</span></div>
            <div class="kpi-value">${pendingFollowups}</div>
            <div class="kpi-foot"><span>Calls & tasks queued</span></div>
          </a>
          <a href="analytics.html" class="card card-hover kpi-card" data-dash-nav="analytics" title="Go to Analytics">
            <div class="kpi-top"><span class="kpi-label">Marketing Spend</span></div>
            <div class="kpi-value">${Utils.formatCurrency(marketingSpend)}</div>
            <div class="kpi-foot"><span>Period (${timeRange})</span></div>
          </a>
        </section>
      ` : ''}

      <section class="charts-grid">
        ${widgets.revenueChart !== false ? `
          <div class="card">
            <div class="card-header"><div><h3 class="card-title">Revenue Growth</h3><p class="card-subtitle">Period trend (${timeRange})</p></div></div>
            <div class="card-body chart-container">${Charts.lineChart(labels, revSeries, '#2563EB')}</div>
          </div>
        ` : ''}
        ${widgets.leadAcqChart !== false ? `
          <div class="card card-hover" data-dash-nav="leads" style="cursor:pointer;" title="Go to Leads">
            <div class="card-header"><div><h3 class="card-title">Lead Acquisition</h3><p class="card-subtitle">New leads captured</p></div></div>
            <div class="card-body chart-container">${Charts.barChart(labels, leadSeries, ['#0D9488', '#2563EB'])}</div>
          </div>
        ` : ''}
        ${widgets.pipelineChart !== false ? `
          <div class="card card-hover" data-dash-nav="leads" style="cursor:pointer;" title="Go to Leads">
            <div class="card-header"><div><h3 class="card-title">Pipeline by Priority</h3><p class="card-subtitle">Lead priority distribution</p></div></div>
            <div class="card-body chart-container">${Charts.donutChart(priorityCounts)}</div>
          </div>
        ` : ''}
        ${widgets.sourcesChart !== false ? `
          <div class="card card-hover" data-dash-nav="leads" style="cursor:pointer;" title="Go to Leads">
            <div class="card-header"><div><h3 class="card-title">Lead Sources</h3><p class="card-subtitle">Acquisition channels</p></div></div>
            <div class="card-body chart-container">${Charts.barChart(sourceNames, sourceValues, ['#2563EB', '#0D9488', '#16A34A', '#F97316', '#FB7185'])}</div>
          </div>
        ` : ''}
        ${widgets.campaignChart !== false ? `
          <div class="card card-hover" data-dash-nav="campaigns" style="cursor:pointer;" title="Go to Campaigns">
            <div class="card-header"><div><h3 class="card-title">Campaign Performance</h3><p class="card-subtitle">Simulated clicks by campaign</p></div></div>
            <div class="card-body chart-container">
              ${Charts.barChart(state.campaigns.map((c) => c.channel), state.campaigns.map((c) => c.clicked), ['#2563EB', '#16A34A', '#0A66C2', '#0D9488'])}
            </div>
          </div>
        ` : ''}
        ${widgets.channelChart !== false ? `
          <div class="card card-hover" data-dash-nav="integrations" style="cursor:pointer;" title="Go to Channel Connections">
            <div class="card-header"><div><h3 class="card-title">Channel Performance</h3><p class="card-subtitle">Connected vs pending ecosystem</p></div></div>
            <div class="card-body chart-container">
              ${Charts.donutChart([
                { label: 'Connected', value: state.integrations.filter((i) => i.status === 'Connected').length, color: '#0D9488' },
                { label: 'Attention', value: state.integrations.filter((i) => i.status === 'Attention Required').length, color: '#F97316' },
                { label: 'Not Connected', value: state.integrations.filter((i) => i.status === 'Not Connected').length, color: '#94A3B8' }
              ])}
            </div>
          </div>
        ` : ''}
      </section>
    `;

    main.querySelectorAll('[data-range]').forEach((b) => {
      b.addEventListener('click', () => {
        timeRange = b.dataset.range;
        render();
      });
    });

    main.querySelectorAll('[data-dash-nav]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (card.tagName === 'A') return;
        e.preventDefault();
        window.MMM.Router.navigate(card.dataset.dashNav);
      });
    });

    main.querySelector('#btn-dash-add-lead')?.addEventListener('click', () => window.MMM.Router.navigate('leads'));
    main.querySelector('#btn-dash-campaign')?.addEventListener('click', () => window.MMM.Router.navigate('campaigns'));
    main.querySelector('#btn-dash-social')?.addEventListener('click', () => window.MMM.Router.navigate('social'));
    main.querySelector('#btn-dash-reports')?.addEventListener('click', () => window.MMM.Router.navigate('analytics'));
    main.querySelector('#btn-customize-dash')?.addEventListener('click', openCustomizeModal);
  }

  function openCustomizeModal() {
    const { Store, Modals, Toast } = window.MMM;
    const widgets = Store.getState().settings.dashboardWidgets;
    const defs = [
      ['kpis', 'KPI Summary Cards'],
      ['revenueChart', 'Revenue Growth Chart'],
      ['leadAcqChart', 'Lead Acquisition Chart'],
      ['pipelineChart', 'Pipeline by Priority'],
      ['sourcesChart', 'Lead Sources Chart'],
      ['campaignChart', 'Campaign Performance'],
      ['channelChart', 'Channel Performance']
    ];

    Modals.open({
      title: 'Customize Dashboard Widgets',
      bodyHtml: `
        <form id="dash-widgets-form" style="display:flex;flex-direction:column;gap:10px;">
          ${defs.map(([k, label]) => `
            <label style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border:1px solid var(--border);border-radius:10px;">
              <span>${label}</span>
              <input type="checkbox" name="${k}" ${widgets[k] !== false ? 'checked' : ''} />
            </label>
          `).join('')}
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" data-modal-close>Cancel</button>
        <button type="submit" form="dash-widgets-form" class="btn btn-primary">Apply Layout</button>
      `,
      onMount(root) {
        root.querySelector('#dash-widgets-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const form = e.target;
          Store.update((s) => {
            defs.forEach(([k]) => {
              s.settings.dashboardWidgets[k] = Boolean(form.querySelector(`[name="${k}"]`)?.checked);
            });
          });
          Modals.close();
          Toast.show('Dashboard Updated', 'Widget visibility saved.', 'success');
          render();
        });
      }
    });
  }

  window.MMM.Modules.Dashboard = { render };
})();
