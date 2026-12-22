(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  let search = '';
  let catFilter = 'All';

  const SAMPLE_DATA = {
    first_name: 'Rohan',
    company: 'FinEdge Technologies',
    email: 'rohan@finedge.in',
    phone: '+91 98201 44120'
  };

  function interpolate(text) {
    return String(text || '')
      .replace(/\{\{first_name\}\}/g, SAMPLE_DATA.first_name)
      .replace(/\{\{company\}\}/g, SAMPLE_DATA.company)
      .replace(/\{\{email\}\}/g, SAMPLE_DATA.email)
      .replace(/\{\{phone\}\}/g, SAMPLE_DATA.phone);
  }

  function render(kind = 'email') {
    const main = document.getElementById('main-content');
    const { Store, Utils, Modals, Toast } = window.MMM;
    const all = (Store.getState().templates || []).filter((t) => t.kind === kind);
    const categories = [...new Set(all.map((t) => t.category))];
    const filtered = all.filter((t) => {
      const matchQ = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.body.toLowerCase().includes(search.toLowerCase());
      const matchC = catFilter === 'All' || t.category === catFilter;
      return matchQ && matchC;
    });

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">${kind === 'email' ? 'Email Templates' : 'Outreach Templates'}</h1>
          <p class="page-subtitle">Reusable messaging templates with live variable preview: <code>{{first_name}}</code>, <code>{{company}}</code>, <code>{{email}}</code>, <code>{{phone}}</code>.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-add-tpl">+ New Template</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="toolbar-left">
          <div class="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="form-control" id="tpl-search" placeholder="Search templates..." value="${Utils.escapeHtml(search)}" />
          </div>
          <select class="form-select" id="tpl-cat">
            <option value="All">All Categories</option>
            ${categories.map((c) => `<option ${catFilter === c ? 'selected' : ''}>${Utils.escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="integration-cards-grid">
        ${filtered.map((t) => `
          <div class="card card-hover" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-info">${Utils.escapeHtml(t.category)}</span>
            </div>
            <h3 style="font-size:15.5px;">${Utils.escapeHtml(t.name)}</h3>
            <div style="font-size:12px;color:var(--text-secondary);"><strong>Subject:</strong> ${Utils.escapeHtml(t.subject)}</div>
            <div style="font-size:12.5px;color:var(--text-secondary);background:var(--surface-muted);padding:10px;border-radius:8px;white-space:pre-line;max-height:110px;overflow:hidden;">${Utils.escapeHtml(t.body)}</div>
            <div style="display:flex;gap:6px;margin-top:auto;padding-top:8px;border-top:1px solid var(--border);flex-wrap:wrap;">
              <button class="btn btn-sm btn-teal" data-preview-tpl="${t.id}">Preview</button>
              <button class="btn btn-sm btn-secondary" data-edit-tpl="${t.id}">Edit</button>
              <button class="btn btn-sm btn-secondary" data-dup-tpl="${t.id}">Duplicate</button>
              <button class="btn btn-sm btn-danger" data-del-tpl="${t.id}">Delete</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    main.querySelector('#tpl-search')?.addEventListener('input', (e) => { search = e.target.value; render(kind); });
    main.querySelector('#tpl-cat')?.addEventListener('change', (e) => { catFilter = e.target.value; render(kind); });
    main.querySelector('#btn-add-tpl')?.addEventListener('click', () => openTemplateModal(kind));

    main.querySelectorAll('[data-preview-tpl]').forEach((b) => b.addEventListener('click', () => {
      const t = Store.getState().templates.find((x) => x.id === b.dataset.previewTpl);
      if (!t) return;
      Modals.open({
        title: `Live Preview — ${t.name}`,
        bodyHtml: `
          <div style="font-size:12px;color:var(--text-secondary);margin-bottom:10px;">Sample Data: ${SAMPLE_DATA.first_name} (${SAMPLE_DATA.company})</div>
          <div style="padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--surface-muted);">
            <div style="font-weight:700;margin-bottom:8px;">Subject: ${Utils.escapeHtml(interpolate(t.subject))}</div>
            <div style="white-space:pre-line;font-size:13.5px;">${Utils.escapeHtml(interpolate(t.body))}</div>
          </div>
        `,
        footerHtml: `<button class="btn btn-primary" data-modal-close>Close</button>`
      });
    }));

    main.querySelectorAll('[data-edit-tpl]').forEach((b) => b.addEventListener('click', () => {
      const t = Store.getState().templates.find((x) => x.id === b.dataset.editTpl);
      if (t) openTemplateModal(kind, t);
    }));

    main.querySelectorAll('[data-dup-tpl]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const t = s.templates.find((x) => x.id === b.dataset.dupTpl);
        if (t) s.templates.unshift({ ...t, id: Utils.uid('tpl'), name: `${t.name} (Copy)` });
      });
      Toast.show('Template Duplicated', 'Copy created.', 'info');
      render(kind);
    }));

    main.querySelectorAll('[data-del-tpl]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.templates = s.templates.filter((x) => x.id !== b.dataset.delTpl); });
      render(kind);
    }));
  }

  function openTemplateModal(kind, tpl = null) {
    const { Store, Utils, Modals, Toast } = window.MMM;
    const isEdit = Boolean(tpl);
    const t = tpl || { name: '', category: kind === 'email' ? 'Onboarding' : 'WhatsApp', subject: '', body: '' };

    Modals.open({
      title: isEdit ? 'Edit Template' : 'Create Template',
      bodyHtml: `
        <form id="tpl-form" class="form-grid">
          <div class="form-group"><label class="form-label">Template Name</label><input class="form-control" name="name" value="${Utils.escapeHtml(t.name)}" required /></div>
          <div class="form-group"><label class="form-label">Category</label><input class="form-control" name="category" value="${Utils.escapeHtml(t.category)}" required /></div>
          <div class="form-group full"><label class="form-label">Subject / Header</label><input class="form-control" name="subject" value="${Utils.escapeHtml(t.subject)}" required /></div>
          <div class="form-group full"><label class="form-label">Body (supports {{first_name}}, {{company}}, {{email}}, {{phone}})</label><textarea class="form-control" name="body" rows="6" required>${Utils.escapeHtml(t.body)}</textarea></div>
        </form>
      `,
      footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="tpl-form" class="btn btn-primary">Save Template</button>`,
      onMount(root) {
        root.querySelector('#tpl-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const payload = Object.fromEntries(new FormData(e.target).entries());
          Store.update((s) => {
            if (isEdit) {
              const idx = s.templates.findIndex((x) => x.id === t.id);
              if (idx >= 0) s.templates[idx] = { ...s.templates[idx], ...payload };
            } else {
              s.templates.unshift({ id: Utils.uid('tpl'), kind, ...payload });
            }
          });
          Modals.close();
          Toast.show('Template Saved', payload.name, 'success');
          render(kind);
        });
      }
    });
  }

  window.MMM.Modules.Templates = { render };
})();
