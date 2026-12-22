(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  let query = '';
  let tierFilter = 'All';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Modals, Toast } = window.MMM;
    const customers = Store.getState().customers || [];
    const filtered = customers.filter((c) => {
      const q = query.toLowerCase();
      const matchQ = !q || [c.name, c.company, c.email].some((v) => String(v || '').toLowerCase().includes(q));
      const matchT = tierFilter === 'All' || c.tier === tierFilter;
      return matchQ && matchT;
    });

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Customers</h1>
          <p class="page-subtitle">Enterprise customer accounts, lifetime value, and retention status.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-add-customer">+ Add Customer</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="toolbar-left">
          <div class="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="form-control" id="cust-search" placeholder="Search customers..." value="${Utils.escapeHtml(query)}" />
          </div>
          <select class="form-select" id="cust-tier">
            <option value="All">All Tiers</option>
            <option ${tierFilter === 'Enterprise' ? 'selected' : ''}>Enterprise</option>
            <option ${tierFilter === 'Growth' ? 'selected' : ''}>Growth</option>
          </select>
        </div>
        <div style="font-size:12.5px;color:var(--text-secondary);">Total LTV: <strong>${Utils.formatCurrency(filtered.reduce((a, b) => a + (Number(b.ltv) || 0), 0))}</strong></div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Customer</th><th>Contact</th><th>Tier</th><th>Status</th><th>LTV</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${filtered.map((c) => `
                <tr>
                  <td><div style="font-weight:700;">${Utils.escapeHtml(c.name)}</div><div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(c.company)}</div></td>
                  <td><div>${Utils.escapeHtml(c.email)}</div><div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(c.phone)}</div></td>
                  <td><span class="badge badge-info">${Utils.escapeHtml(c.tier)}</span></td>
                  <td>${Utils.statusBadge(c.status)}</td>
                  <td><strong>${Utils.formatCurrency(c.ltv)}</strong></td>
                  <td>${Utils.formatDate(c.joinedAt)}</td>
                  <td>
                    <button class="btn btn-sm btn-danger" data-del-cust="${c.id}">Remove</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelector('#cust-search')?.addEventListener('input', (e) => { query = e.target.value; render(); });
    main.querySelector('#cust-tier')?.addEventListener('change', (e) => { tierFilter = e.target.value; render(); });
    main.querySelectorAll('[data-del-cust]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.customers = s.customers.filter((x) => x.id !== b.dataset.delCust); });
      Toast.show('Customer Removed', 'Customer record deleted.', 'info');
      render();
    }));

    main.querySelector('#btn-add-customer')?.addEventListener('click', () => {
      Modals.open({
        title: 'Add Customer',
        bodyHtml: `
          <form id="cust-form" class="form-grid">
            <div class="form-group"><label class="form-label">Name</label><input class="form-control" name="name" required /></div>
            <div class="form-group"><label class="form-label">Company</label><input class="form-control" name="company" required /></div>
            <div class="form-group"><label class="form-label">Email</label><input class="form-control" type="email" name="email" required /></div>
            <div class="form-group"><label class="form-label">Phone</label><input class="form-control" name="phone" required /></div>
            <div class="form-group"><label class="form-label">Tier</label><select class="form-select" name="tier"><option>Enterprise</option><option>Growth</option></select></div>
            <div class="form-group"><label class="form-label">LTV (INR)</label><input class="form-control" type="number" name="ltv" value="350000" /></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="cust-form" class="btn btn-primary">Save Customer</button>`,
        onMount(root) {
          root.querySelector('#cust-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const payload = Object.fromEntries(new FormData(e.target).entries());
            Store.update((s) => {
              s.customers.unshift({ id: Utils.uid('cust'), ...payload, ltv: Number(payload.ltv) || 0, status: 'Active', joinedAt: new Date().toISOString() });
            });
            Modals.close();
            Toast.show('Customer Added', `${payload.name} added to directory.`, 'success');
            render();
          });
        }
      });
    });
  }

  window.MMM.Modules.Customers = { render };
})();
