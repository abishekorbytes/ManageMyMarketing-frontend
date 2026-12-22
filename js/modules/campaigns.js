(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  const CHANNELS = ['Email', 'WhatsApp', 'LinkedIn', 'Instagram', 'Facebook', 'SMS'];
  let channelFilter = 'All';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Toast } = window.MMM;
    const campaigns = Store.getState().campaigns || [];
    const filtered = campaigns.filter((c) => channelFilter === 'All' || c.channel === channelFilter);

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Campaign Management</h1>
          <p class="page-subtitle">Orchestrate multi-channel campaigns. <span class="badge badge-info">Demo Delivery Metrics Simulated</span></p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-create-campaign">+ Create Campaign</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="tabs-bar">
          <button class="tab-btn ${channelFilter === 'All' ? 'active' : ''}" data-ch="All">All Channels</button>
          ${CHANNELS.map((c) => `<button class="tab-btn ${channelFilter === c ? 'active' : ''}" data-ch="${c}">${c}</button>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Campaign</th><th>Channel</th><th>Status</th><th>Recipients</th><th>Sent</th><th>Delivered</th><th>Opened</th><th>Clicked</th><th>Conversions</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((c) => `
                <tr>
                  <td><div style="font-weight:700;">${Utils.escapeHtml(c.name)}</div><div style="font-size:11.5px;color:var(--text-secondary);">Schedule: ${Utils.escapeHtml(c.scheduleDate || 'Immediate')}</div></td>
                  <td><span class="badge badge-neutral">${Utils.escapeHtml(c.channel)}</span></td>
                  <td>${Utils.statusBadge(c.status)}</td>
                  <td>${Utils.formatNumber(c.recipients)}</td>
                  <td>${Utils.formatNumber(c.sent)}</td>
                  <td>${Utils.formatNumber(c.delivered)}</td>
                  <td>${Utils.formatNumber(c.opened)}</td>
                  <td>${Utils.formatNumber(c.clicked)}</td>
                  <td><strong>${Utils.formatNumber(c.conversions)}</strong></td>
                  <td>
                    <div style="display:flex;gap:5px;flex-wrap:wrap;">
                      <button class="btn btn-sm btn-teal" data-sim="${c.id}">Simulate Send</button>
                      <button class="btn btn-sm btn-secondary" data-toggle="${c.id}">${c.status === 'Paused' ? 'Resume' : 'Pause'}</button>
                      <button class="btn btn-sm btn-secondary" data-edit="${c.id}">Edit</button>
                      <button class="btn btn-sm btn-secondary" data-dup="${c.id}">Duplicate</button>
                      <button class="btn btn-sm btn-danger" data-del="${c.id}">Delete</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-ch]').forEach((b) => b.addEventListener('click', () => { channelFilter = b.dataset.ch; render(); }));
    main.querySelector('#btn-create-campaign')?.addEventListener('click', () => openCampaignModal());

    main.querySelectorAll('[data-sim]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const c = s.campaigns.find((x) => x.id === b.dataset.sim);
        if (c) {
          const batch = Math.max(50, Math.round((c.recipients || 500) * 0.25));
          c.sent += batch;
          c.delivered += Math.round(batch * 0.97);
          c.opened += Math.round(batch * 0.58);
          c.clicked += Math.round(batch * 0.19);
          c.conversions += Math.round(batch * 0.04);
          c.status = 'Active';
        }
      });
      Toast.show('Simulated Sending Complete', 'Demo delivery metrics updated.', 'success');
      render();
    }));

    main.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const c = s.campaigns.find((x) => x.id === b.dataset.toggle);
        if (c) c.status = c.status === 'Paused' ? 'Active' : 'Paused';
      });
      render();
    }));

    main.querySelectorAll('[data-dup]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const c = s.campaigns.find((x) => x.id === b.dataset.dup);
        if (c) s.campaigns.unshift({ ...c, id: Utils.uid('camp'), name: `${c.name} (Copy)`, status: 'Scheduled', sent: 0, delivered: 0, opened: 0, clicked: 0, conversions: 0 });
      });
      Toast.show('Campaign Duplicated', 'Created a copy of the campaign.', 'info');
      render();
    }));

    main.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => {
      const c = Store.getState().campaigns.find((x) => x.id === b.dataset.edit);
      if (c) openCampaignModal(c);
    }));

    main.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.campaigns = s.campaigns.filter((x) => x.id !== b.dataset.del); });
      Toast.show('Campaign Deleted', 'Campaign removed.', 'info');
      render();
    }));
  }

  function openCampaignModal(camp = null) {
    const { Store, Utils, Modals, Toast } = window.MMM;
    const isEdit = Boolean(camp);
    const c = camp || { name: '', channel: 'Email', status: 'Scheduled', scheduleDate: new Date().toISOString().slice(0, 10), recipients: 1000 };

    Modals.open({
      title: isEdit ? 'Edit Campaign' : 'Create Campaign',
      bodyHtml: `
        <form id="camp-form" class="form-grid">
          <div class="form-group full"><label class="form-label">Campaign Name</label><input class="form-control" name="name" value="${Utils.escapeHtml(c.name)}" required /></div>
          <div class="form-group"><label class="form-label">Channel</label><select class="form-select" name="channel">${CHANNELS.map((ch) => `<option ${c.channel === ch ? 'selected' : ''}>${ch}</option>`).join('')}</select></div>
          <div class="form-group"><label class="form-label">Status</label><select class="form-select" name="status">${['Active', 'Scheduled', 'Paused', 'Completed'].map((st) => `<option ${c.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></div>
          <div class="form-group"><label class="form-label">Schedule Date</label><input class="form-control" type="date" name="scheduleDate" value="${Utils.escapeHtml(c.scheduleDate)}" /></div>
          <div class="form-group"><label class="form-label">Target Recipients</label><input class="form-control" type="number" min="1" name="recipients" value="${c.recipients}" /></div>
        </form>
      `,
      footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="camp-form" class="btn btn-primary">${isEdit ? 'Save' : 'Create'}</button>`,
      onMount(root) {
        root.querySelector('#camp-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const payload = Object.fromEntries(new FormData(e.target).entries());
          payload.recipients = Number(payload.recipients) || 0;
          Store.update((s) => {
            if (isEdit) {
              const idx = s.campaigns.findIndex((x) => x.id === c.id);
              if (idx >= 0) s.campaigns[idx] = { ...s.campaigns[idx], ...payload };
            } else {
              s.campaigns.unshift({ id: Utils.uid('camp'), ...payload, sent: 0, delivered: 0, opened: 0, clicked: 0, conversions: 0 });
            }
          });
          Modals.close();
          Toast.show(isEdit ? 'Campaign Updated' : 'Campaign Created', payload.name, 'success');
          render();
        });
      }
    });
  }

  window.MMM.Modules.Campaigns = { render, openCampaignModal };
})();
