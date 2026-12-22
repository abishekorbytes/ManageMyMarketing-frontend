(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  const STAGES = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Converted', 'Lost'];
  let viewMode = 'table';
  let searchQuery = '';
  let stageFilter = 'All';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils } = window.MMM;
    const leads = Store.getState().leads || [];

    const filtered = leads.filter((l) => {
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || [l.name, l.company, l.email, l.source].some((v) => String(v || '').toLowerCase().includes(q));
      const matchStage = stageFilter === 'All' || l.stage === stageFilter;
      return matchSearch && matchStage;
    });

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Leads Management</h1>
          <p class="page-subtitle">Manage enterprise pipeline, manual lead scoring, and approval workflows.</p>
        </div>
        <div class="page-actions">
          <div class="tabs-bar">
            <button class="tab-btn ${viewMode === 'table' ? 'active' : ''}" data-view="table">Table View</button>
            <button class="tab-btn ${viewMode === 'kanban' ? 'active' : ''}" data-view="kanban">Kanban View</button>
          </div>
          <label class="btn btn-secondary" style="cursor:pointer;">
            CSV Import
            <input type="file" id="leads-csv-import" accept=".csv" hidden />
          </label>
          <button class="btn btn-secondary" id="btn-leads-export">CSV Export</button>
          <button class="btn btn-primary" id="btn-add-lead">+ Add Lead</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="toolbar-left">
          <div class="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="form-control" id="leads-search" placeholder="Search leads, company, email..." value="${Utils.escapeHtml(searchQuery)}" />
          </div>
          <select class="form-select" id="leads-stage-filter">
            <option value="All">All Stages</option>
            ${STAGES.map((s) => `<option value="${s}" ${stageFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div style="font-size:12.5px;color:var(--text-secondary);">Showing <strong>${filtered.length}</strong> leads</div>
      </div>

      ${viewMode === 'table' ? renderTable(filtered) : renderKanban(filtered)}
    `;

    bindEvents(main, filtered);
  }

  function renderTable(leads) {
    const { Utils } = window.MMM;
    if (!leads.length) {
      return `<div class="card"><div class="empty-state"><div class="empty-state-icon">👥</div><h4>No matching leads</h4><p>Add a new lead or adjust your search/stage filter.</p></div></div>`;
    }
    return `
      <div class="card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Lead & Company</th>
                <th>Stage</th>
                <th>Priority</th>
                <th>Score</th>
                <th>Deal Value</th>
                <th>Source</th>
                <th>Owner</th>
                <th>Last Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${leads.map((l) => `
                <tr>
                  <td>
                    <div style="font-weight:700;">${Utils.escapeHtml(l.name)}</div>
                    <div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(l.company)} · ${Utils.escapeHtml(l.email)}</div>
                  </td>
                  <td>${Utils.statusBadge(l.stage)}</td>
                  <td><span class="badge ${l.priority === 'High' ? 'badge-danger' : l.priority === 'Medium' ? 'badge-orange' : 'badge-neutral'}">${Utils.escapeHtml(l.priority)}</span></td>
                  <td><strong>${l.score}</strong>/100</td>
                  <td><strong>${Utils.formatCurrency(l.value)}</strong></td>
                  <td>${Utils.escapeHtml(l.source)}</td>
                  <td>${Utils.escapeHtml(l.owner || 'Unassigned')}</td>
                  <td>${Utils.formatDate(l.lastContact)}</td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button class="btn btn-sm btn-teal" data-approve="${l.id}">Approve</button>
                      <button class="btn btn-sm btn-secondary" data-details="${l.id}">View</button>
                      <button class="btn btn-sm btn-secondary" data-edit="${l.id}">Edit</button>
                      <button class="btn btn-sm btn-danger" data-del="${l.id}">Delete</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderKanban(leads) {
    const { Utils } = window.MMM;
    return `
      <div class="kanban-board">
        ${STAGES.map((stage) => {
          const items = leads.filter((l) => l.stage === stage);
          return `
            <div class="kanban-col">
              <div class="kanban-col-header">
                <span>${stage}</span>
                <span class="badge badge-neutral">${items.length}</span>
              </div>
              ${items.map((l) => `
                <div class="kanban-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong style="font-size:13.5px;">${Utils.escapeHtml(l.name)}</strong>
                    <span class="badge ${l.priority === 'High' ? 'badge-danger' : 'badge-neutral'}">${l.priority}</span>
                  </div>
                  <div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(l.company)}</div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;">
                    <span>${Utils.formatCurrency(l.value)}</span>
                    <span>Score: <strong>${l.score}</strong></span>
                  </div>
                  <div style="display:flex;gap:6px;margin-top:4px;">
                    <button class="btn btn-sm btn-teal" data-approve="${l.id}">Approve</button>
                    <button class="btn btn-sm btn-secondary" data-edit="${l.id}">Edit</button>
                  </div>
                </div>
              `).join('') || `<div style="font-size:12px;color:var(--text-muted);padding:12px;text-align:center;">No leads</div>`}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function bindEvents(main, filtered) {
    const { Store, Utils, Toast } = window.MMM;

    main.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { viewMode = b.dataset.view; render(); }));
    main.querySelector('#leads-search')?.addEventListener('input', (e) => { searchQuery = e.target.value; render(); });
    main.querySelector('#leads-stage-filter')?.addEventListener('change', (e) => { stageFilter = e.target.value; render(); });
    main.querySelector('#btn-add-lead')?.addEventListener('click', () => openLeadModal());

    main.querySelector('#btn-leads-export')?.addEventListener('click', () => {
      const csv = Utils.toCSV(filtered, [
        { key: 'name', label: 'Name' },
        { key: 'company', label: 'Company' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'stage', label: 'Stage' },
        { key: 'priority', label: 'Priority' },
        { key: 'score', label: 'Score' },
        { key: 'value', label: 'Value' },
        { key: 'source', label: 'Source' },
        { key: 'owner', label: 'Owner' }
      ]);
      Utils.downloadFile('ssme-leads.csv', csv, 'text/csv;charset=utf-8;');
      Toast.show('CSV Exported', `${filtered.length} leads exported.`, 'success');
    });

    main.querySelector('#leads-csv-import')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const rows = Utils.parseCSV(String(reader.result || ''));
        if (!rows.length) {
          Toast.show('Import Empty', 'No valid rows found in CSV.', 'warning');
          return;
        }
        Store.update((s) => {
          rows.forEach((r) => {
            s.leads.unshift({
              id: Utils.uid('lead'),
              name: r.name || 'Imported Lead',
              company: r.company || 'Enterprise Account',
              email: r.email || 'contact@example.com',
              phone: r.phone || '+91 98000 00000',
              stage: STAGES.includes(r.stage) ? r.stage : 'New',
              priority: ['High', 'Medium', 'Low'].includes(r.priority) ? r.priority : 'Medium',
              score: Number(r.score) || 60,
              value: Number(r.value) || 150000,
              source: r.source || 'CSV Import',
              owner: r.owner || 'Aarav Kapoor',
              lastContact: new Date().toISOString(),
              notes: 'Imported via CSV'
            });
          });
        });
        Toast.show('CSV Imported', `${rows.length} leads added to pipeline.`, 'success');
        render();
      };
      reader.readAsText(file);
    });

    main.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => {
      const lead = Store.getState().leads.find((l) => l.id === b.dataset.edit);
      if (lead) openLeadModal(lead);
    }));

    main.querySelectorAll('[data-details]').forEach((b) => b.addEventListener('click', () => {
      const lead = Store.getState().leads.find((l) => l.id === b.dataset.details);
      if (lead) openDetailsModal(lead);
    }));

    main.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.leads = s.leads.filter((l) => l.id !== b.dataset.del); });
      Toast.show('Lead Deleted', 'Lead removed from pipeline.', 'info');
      render();
    }));

    main.querySelectorAll('[data-approve]').forEach((b) => b.addEventListener('click', () => {
      approveLead(b.dataset.approve);
    }));
  }

  function approveLead(leadId) {
    const { Store, Utils, Toast, Router } = window.MMM;
    const state = Store.getState();
    const lead = state.leads.find((l) => l.id === leadId);
    if (!lead) return;

    let existing = state.approvals.find((a) => a.leadId === leadId);
    if (!existing) {
      const now = new Date().toISOString();
      const apprId = Utils.uid('appr');
      const convId = Utils.uid('conv');
      Store.update((s) => {
        // 1. Approval workflow record
        s.approvals.unshift({
          id: apprId,
          leadId: lead.id,
          leadName: lead.name,
          status: 'In Progress',
          createdAt: now,
          steps: [
            { id: Utils.uid('st'), title: 'Lead Approved', done: true, completedAt: now },
            { id: Utils.uid('st'), title: 'Welcome Message', done: false, completedAt: null },
            { id: Utils.uid('st'), title: 'Introduction Call', done: false, completedAt: null },
            { id: Utils.uid('st'), title: 'Qualification', done: false, completedAt: null },
            { id: Utils.uid('st'), title: 'Conversion', done: false, completedAt: null }
          ]
        });
        // 2. Welcome message in Inbox
        s.conversations.unshift({
          id: convId,
          contactName: lead.name,
          company: lead.company,
          channel: 'WhatsApp',
          stage: lead.stage,
          unread: 0,
          archived: false,
          notes: `Auto-created on lead approval (${lead.email})`,
          lastMessageAt: now
        });
        s.messages.push({
          id: Utils.uid('msg'),
          conversationId: convId,
          sender: 'outbound',
          text: `Welcome ${lead.name}! Thank you for connecting with Orbytes Global Solutions (SSME). Our onboarding team will reach out shortly.`,
          timestamp: now
        });
        // 3. Onboarding entry in Call Queue
        s.calls.unshift({
          id: Utils.uid('call'),
          contactName: lead.name,
          phone: lead.phone,
          purpose: 'Onboarding Introduction Call',
          language: 'English',
          schedule: new Date(Date.now() + 86400000).toISOString().slice(0, 16).replace('T', ' '),
          priority: lead.priority || 'High',
          status: 'Queued',
          durationSec: 0,
          notes: `Lead approved from ${lead.company}.`
        });
      });
      Store.addNotification('Lead Approved', `${lead.name} entered onboarding approval workflow.`, `approval/${lead.id}`);
      Toast.show('Lead Approved', 'Welcome message sent to Inbox, Call queued, and Approval Workflow created.', 'success');
    }
    Router.navigate('approval', leadId);
  }

  function openLeadModal(lead = null) {
    const { Store, Utils, Modals, Toast } = window.MMM;
    const isEdit = Boolean(lead);
    const l = lead || { name: '', company: '', email: '', phone: '', stage: 'New', priority: 'Medium', score: 70, value: 250000, source: 'LinkedIn', owner: 'Aarav Kapoor', notes: '' };

    Modals.open({
      title: isEdit ? `Edit Lead: ${l.name}` : 'Add New Lead',
      bodyHtml: `
        <form id="lead-form" class="form-grid">
          <div class="form-group"><label class="form-label">Full Name</label><input class="form-control" name="name" value="${Utils.escapeHtml(l.name)}" required /></div>
          <div class="form-group"><label class="form-label">Company</label><input class="form-control" name="company" value="${Utils.escapeHtml(l.company)}" required /></div>
          <div class="form-group"><label class="form-label">Email</label><input class="form-control" type="email" name="email" value="${Utils.escapeHtml(l.email)}" required /></div>
          <div class="form-group"><label class="form-label">Phone</label><input class="form-control" name="phone" value="${Utils.escapeHtml(l.phone)}" required /></div>
          <div class="form-group">
            <label class="form-label">Stage</label>
            <select class="form-select" name="stage">${STAGES.map((s) => `<option ${l.stage === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Priority</label>
            <select class="form-select" name="priority">${['High', 'Medium', 'Low'].map((p) => `<option ${l.priority === p ? 'selected' : ''}>${p}</option>`).join('')}</select>
          </div>
          <div class="form-group"><label class="form-label">Manual Lead Score (0-100)</label><input class="form-control" type="number" min="0" max="100" name="score" value="${l.score}" /></div>
          <div class="form-group"><label class="form-label">Deal Value (INR)</label><input class="form-control" type="number" min="0" name="value" value="${l.value}" /></div>
          <div class="form-group"><label class="form-label">Source</label><input class="form-control" name="source" value="${Utils.escapeHtml(l.source)}" /></div>
          <div class="form-group"><label class="form-label">Assigned Owner</label><input class="form-control" name="owner" value="${Utils.escapeHtml(l.owner)}" /></div>
          <div class="form-group full"><label class="form-label">Notes</label><textarea class="form-control" name="notes">${Utils.escapeHtml(l.notes || '')}</textarea></div>
        </form>
      `,
      footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="lead-form" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Create Lead'}</button>`,
      onMount(root) {
        root.querySelector('#lead-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const payload = Object.fromEntries(fd.entries());
          payload.score = Math.min(100, Math.max(0, Number(payload.score) || 0));
          payload.value = Number(payload.value) || 0;
          payload.lastContact = new Date().toISOString();

          Store.update((s) => {
            if (isEdit) {
              const idx = s.leads.findIndex((x) => x.id === l.id);
              if (idx >= 0) s.leads[idx] = { ...s.leads[idx], ...payload };
            } else {
              s.leads.unshift({ id: Utils.uid('lead'), ...payload });
            }
          });
          Modals.close();
          Toast.show(isEdit ? 'Lead Updated' : 'Lead Added', `${payload.name} saved.`, 'success');
          render();
        });
      }
    });
  }

  function openDetailsModal(lead) {
    const { Utils, Modals } = window.MMM;
    Modals.open({
      title: `${lead.name} — ${lead.company}`,
      bodyHtml: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;">
          <div><strong>Email:</strong> ${Utils.escapeHtml(lead.email)}</div>
          <div><strong>Phone:</strong> ${Utils.escapeHtml(lead.phone)}</div>
          <div><strong>Stage:</strong> ${Utils.escapeHtml(lead.stage)}</div>
          <div><strong>Priority:</strong> ${Utils.escapeHtml(lead.priority)}</div>
          <div><strong>Score:</strong> ${lead.score}/100</div>
          <div><strong>Deal Value:</strong> ${Utils.formatCurrency(lead.value)}</div>
          <div><strong>Source:</strong> ${Utils.escapeHtml(lead.source)}</div>
          <div><strong>Owner:</strong> ${Utils.escapeHtml(lead.owner)}</div>
        </div>
        <div style="margin-top:14px;padding:12px;border-radius:10px;background:var(--surface-muted);border:1px solid var(--border);font-size:13px;">
          <strong>Notes:</strong><br/>${Utils.escapeHtml(lead.notes || 'No notes recorded.')}
        </div>
      `,
      footerHtml: `<button class="btn btn-secondary" data-modal-close>Close</button><button class="btn btn-teal" id="btn-modal-approve">Open Approval Workflow</button>`,
      onMount(root) {
        root.querySelector('#btn-modal-approve')?.addEventListener('click', () => {
          Modals.close();
          approveLead(lead.id);
        });
      }
    });
  }

  window.MMM.Modules.Leads = { render, openLeadModal };
})();
