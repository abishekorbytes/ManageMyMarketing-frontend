(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Charts, Modals, Toast } = window.MMM;
    const refs = Store.getState().referrers || [];

    const activePartners = refs.length;
    const referredLeads = refs.reduce((a, b) => a + (b.signups || 0), 0);
    const totalPaid = refs.reduce((a, b) => a + (b.paidAmount || 0), 0);
    const pendingPayouts = refs.reduce((a, b) => a + (b.pendingPayout || 0), 0);

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Partner Referrals</h1>
          <p class="page-subtitle">Manage partner referral codes, conversion tracking, and reward payouts.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-add-referrer">+ Add Referrer</button>
        </div>
      </div>

      <section class="kpi-grid">
        <div class="card kpi-card"><span class="kpi-label">Active Partners</span><div class="kpi-value">${activePartners}</div></div>
        <div class="card kpi-card"><span class="kpi-label">Referred Leads</span><div class="kpi-value">${referredLeads}</div></div>
        <div class="card kpi-card"><span class="kpi-label">Total Rewards Paid</span><div class="kpi-value">${Utils.formatCurrency(totalPaid)}</div></div>
        <div class="card kpi-card"><span class="kpi-label">Pending Payouts</span><div class="kpi-value" style="color:var(--orange);">${Utils.formatCurrency(pendingPayouts)}</div></div>
      </section>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-header"><h3 class="card-title">Monthly Referral Conversions</h3></div>
        <div class="card-body chart-container">
          ${Charts.barChart(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [6, 9, 12, 14, 18, 22], ['#0D9488', '#2563EB'])}
        </div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Partner</th><th>Referral Code</th><th>Clicks</th><th>Signups</th><th>Conversions</th><th>Paid</th><th>Pending</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${refs.map((r) => `
                <tr>
                  <td><div style="font-weight:700;">${Utils.escapeHtml(r.name)}</div><div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(r.company)}</div></td>
                  <td><code style="font-weight:700;color:var(--primary);">${Utils.escapeHtml(r.code)}</code></td>
                  <td>${r.clicks}</td>
                  <td>${r.signups}</td>
                  <td><strong>${r.conversions}</strong></td>
                  <td>${Utils.formatCurrency(r.paidAmount)}</td>
                  <td><strong>${Utils.formatCurrency(r.pendingPayout)}</strong></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button class="btn btn-sm btn-secondary" data-copy-ref="${r.code}">Copy Link</button>
                      ${r.pendingPayout > 0 ? `<button class="btn btn-sm btn-teal" data-pay-ref="${r.id}">Mark Paid</button>` : `<span class="badge badge-success">Settled</span>`}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-copy-ref]').forEach((b) => b.addEventListener('click', () => {
      const link = `https://ssme.orbytesglobal.com/r/${b.dataset.copyRef}`;
      Utils.copyText(link).then(() => Toast.show('Referral Link Copied', link, 'success'));
    }));

    main.querySelectorAll('[data-pay-ref]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const r = s.referrers.find((x) => x.id === b.dataset.payRef);
        if (r) {
          r.paidAmount += r.pendingPayout;
          r.pendingPayout = 0;
          r.status = 'Paid';
        }
      });
      Toast.show('Payout Marked Paid', 'Partner reward balance settled.', 'success');
      render();
    }));

    main.querySelector('#btn-add-referrer')?.addEventListener('click', () => {
      Modals.open({
        title: 'Add Referral Partner',
        bodyHtml: `
          <form id="ref-form" class="form-grid">
            <div class="form-group"><label class="form-label">Partner Name</label><input class="form-control" name="name" required /></div>
            <div class="form-group"><label class="form-label">Company</label><input class="form-control" name="company" required /></div>
            <div class="form-group"><label class="form-label">Email</label><input class="form-control" type="email" name="email" required /></div>
            <div class="form-group"><label class="form-label">Referral Code</label><input class="form-control" name="code" value="ORBYTES-${Math.random().toString(36).slice(2, 6).toUpperCase()}" required /></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="ref-form" class="btn btn-primary">Add Partner</button>`,
        onMount(root) {
          root.querySelector('#ref-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const payload = Object.fromEntries(new FormData(e.target).entries());
            Store.update((s) => {
              s.referrers.unshift({ id: Utils.uid('ref'), ...payload, clicks: 0, signups: 0, conversions: 0, rewardPerConv: 15000, paidAmount: 0, pendingPayout: 0, status: 'Active' });
            });
            Modals.close();
            Toast.show('Partner Added', `Referral code ${payload.code} generated.`, 'success');
            render();
          });
        }
      });
    });
  }

  window.MMM.Modules.Referrers = { render };
})();
