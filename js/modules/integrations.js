(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  let activeFilter = 'All';

  const ICONS = {
    email: { bg: '#EFF6FF', color: '#2563EB', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' },
    whatsapp: { bg: '#DCFCE7', color: '#16A34A', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' },
    voice: { bg: '#FFF7ED', color: '#F97316', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' },
    linkedin: { bg: '#EFF6FF', color: '#0A66C2', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>' },
    instagram: { bg: '#FFF1F2', color: '#E11D48', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>' },
    facebook: { bg: '#EFF6FF', color: '#1877F2', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>' },
    youtube: { bg: '#FEF2F2', color: '#DC2626', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>' },
    sms: { bg: '#F0FDFA', color: '#0D9488', svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/></svg>' }
  };

  function computeChecklist(integrations) {
    const byId = Object.fromEntries(integrations.map((i) => [i.id, i]));
    const emailDone = byId.email?.status === 'Connected';
    const waDone = byId.whatsapp?.status === 'Connected';
    const voiceDone = byId.voice?.status === 'Connected';
    const socialDone = ['linkedin', 'instagram', 'facebook', 'youtube'].some((id) => byId[id]?.status === 'Connected');
    const allDone = emailDone && waDone && voiceDone && socialDone;

    const steps = [
      { label: 'Configure email sender', done: emailDone, target: 'email' },
      { label: 'Connect WhatsApp', done: waDone, target: 'whatsapp' },
      { label: 'Configure calling', done: voiceDone, target: 'voice' },
      { label: 'Connect social channels', done: socialDone, target: 'linkedin' },
      { label: 'Complete marketing setup', done: allDone, target: null }
    ];
    const completedCount = steps.filter((s) => s.done).length;
    return { steps, completedCount, total: 5, pct: Math.round((completedCount / 5) * 100) };
  }

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils } = window.MMM;
    const state = Store.getState();
    const integrations = state.integrations || [];
    const checklist = computeChecklist(integrations);

    const filtered = integrations.filter((item) => {
      if (activeFilter === 'All') return true;
      return item.status === activeFilter;
    });

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Channel Connections</h1>
          <p class="page-subtitle">Connect and manage your marketing channels from one centralized workspace.</p>
        </div>
        <div class="setup-progress-pill">
          <div style="flex:1;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px;">
              <span>Marketing Setup</span>
              <span style="color:var(--primary);">${checklist.completedCount}/5 Completed</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${checklist.pct}%;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Hero Banner -->
      <section class="integrations-hero">
        <div>
          <div class="hero-badge">
            <span class="ws-dot" style="background:#34D399;"></span>
            Enterprise Integration Center · SSME
          </div>
          <h2>Connect Your Marketing Ecosystem</h2>
          <p>Bring email, messaging, social media and calling channels together to manage your marketing operations efficiently.</p>
          <div class="hero-actions">
            <button id="btn-setup-guide" class="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              Setup Guide
            </button>
            <button id="btn-test-all" class="btn" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);">
              Validate Active Channels
            </button>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <svg width="310" height="165" viewBox="0 0 310 165" fill="none">
            <line class="hero-network-line" x1="155" y1="82" x2="48" y2="34" stroke="rgba(147,197,253,0.65)" stroke-width="2"/>
            <line class="hero-network-line" x1="155" y1="82" x2="262" y2="34" stroke="rgba(52,211,153,0.65)" stroke-width="2"/>
            <line class="hero-network-line" x1="155" y1="82" x2="48" y2="132" stroke="rgba(251,146,60,0.65)" stroke-width="2"/>
            <line class="hero-network-line" x1="155" y1="82" x2="262" y2="132" stroke="rgba(251,113,133,0.65)" stroke-width="2"/>
            <circle cx="155" cy="82" r="32" fill="rgba(37,99,235,0.35)" stroke="#60A5FA" stroke-width="2"/>
            <text x="155" y="86" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">SSME HUB</text>
            <g class="hero-float-icon">
              <rect x="24" y="14" width="46" height="36" rx="10" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.28)"/>
              <text x="47" y="36" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Email</text>
            </g>
            <g class="hero-float-icon" style="animation-delay:0.8s;">
              <rect x="240" y="14" width="48" height="36" rx="10" fill="rgba(22,163,74,0.32)" stroke="rgba(74,222,128,0.45)"/>
              <text x="264" y="36" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">WA</text>
            </g>
            <g class="hero-float-icon" style="animation-delay:1.4s;">
              <rect x="24" y="114" width="46" height="36" rx="10" fill="rgba(249,115,22,0.28)" stroke="rgba(251,146,60,0.45)"/>
              <text x="47" y="136" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Voice</text>
            </g>
            <g class="hero-float-icon" style="animation-delay:0.4s;">
              <rect x="240" y="114" width="48" height="36" rx="10" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.28)"/>
              <text x="264" y="136" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Social</text>
            </g>
          </svg>
        </div>
      </section>

      <!-- Filter Toolbar -->
      <div class="toolbar">
        <div class="tabs-bar" role="tablist">
          ${['All', 'Connected', 'Not Connected', 'Attention Required'].map((f) => `
            <button class="tab-btn ${activeFilter === f ? 'active' : ''}" data-int-filter="${f}">
              ${f === 'All' ? 'All Connections' : f}
            </button>
          `).join('')}
        </div>
        <div style="font-size:12.5px;color:var(--text-secondary);">
          Showing <strong>${filtered.length}</strong> of ${integrations.length} enterprise channels
        </div>
      </div>

      <!-- Main Layout: Cards + Setup Checklist / Activity Log -->
      <div class="integrations-layout">
        <div class="integration-cards-grid stagger-grid">
          ${filtered.map((item) => renderCard(item)).join('')}
        </div>

        <aside class="setup-sidebar-stack">
          <!-- Setup Checklist -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Setup Checklist</h3>
                <p class="card-subtitle">${checklist.completedCount} of 5 milestones completed</p>
              </div>
              <span class="badge badge-info">${checklist.pct}%</span>
            </div>
            <div class="card-body" style="display:flex;flex-direction:column;gap:9px;">
              ${checklist.steps.map((st, idx) => `
                <div class="checklist-item ${st.done ? 'completed' : ''}" ${st.target ? `style="cursor:pointer;" data-open-channel="${st.target}"` : ''}>
                  <span class="checklist-check">${st.done ? '✓' : idx + 1}</span>
                  <span style="flex:1;font-weight:${st.done ? '600' : '500'};">${st.label}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Integration Activity Log -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Integration Activity Log</h3>
                <p class="card-subtitle">Recent channel events</p>
              </div>
            </div>
            <div class="card-body" style="max-height:360px;overflow-y:auto;">
              ${(state.activityLogs || []).slice(0, 8).map((log) => `
                <div class="activity-log-item">
                  <div style="font-weight:600;color:var(--text-primary);">${Utils.escapeHtml(log.action)} · ${Utils.escapeHtml(log.target)}</div>
                  <div style="color:var(--text-secondary);font-size:12px;margin-top:2px;">${Utils.escapeHtml(log.detail)}</div>
                  <div style="color:var(--text-muted);font-size:11px;margin-top:3px;">${Utils.formatDateTime(log.timestamp)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </aside>
      </div>
    `;

    bindEvents(main);
  }

  function renderCard(item) {
    const { Utils } = window.MMM;
    const icon = ICONS[item.id] || ICONS.email;
    const isConnected = item.status === 'Connected';
    const isAttention = item.status === 'Attention Required';
    const primaryLabel =
      item.id === 'email' ? (isConnected ? 'Manage' : 'Connect Email') :
      item.id === 'whatsapp' ? (isConnected ? 'Manage' : 'Connect WhatsApp') :
      item.id === 'voice' ? 'Configure' :
      (isConnected ? 'Manage' : `Connect ${item.name}`);

    const previewText = getPreviewSummary(item);

    return `
      <article class="card card-hover integration-card ${item.id === 'whatsapp' ? 'whatsapp-accent' : ''}">
        <div class="integration-card-head">
          <div class="integration-icon-box" style="background:${icon.bg};color:${icon.color};">
            ${icon.svg}
          </div>
          ${Utils.statusBadge(item.status)}
        </div>

        <div>
          <h3 class="integration-title">${Utils.escapeHtml(item.name)}</h3>
          <p class="integration-desc">${Utils.escapeHtml(item.description)}</p>
        </div>

        <div class="integration-tags">
          ${item.features.slice(0, 4).map((f) => `<span class="feature-tag">${Utils.escapeHtml(f)}</span>`).join('')}
        </div>

        <div class="integration-preview-box">
          <span>${Utils.escapeHtml(previewText)}</span>
          <button class="btn btn-ghost btn-sm" data-action="details" data-id="${item.id}" title="View Details">Details</button>
        </div>

        <div class="integration-actions">
          <button class="btn btn-sm ${item.id === 'whatsapp' ? 'btn-whatsapp' : 'btn-primary'}" data-action="configure" data-id="${item.id}">
            ${primaryLabel}
          </button>
          <button class="btn btn-sm btn-secondary" data-action="test" data-id="${item.id}" title="Test Configuration">Test</button>
          ${item.id === 'voice' ? `<button class="btn btn-sm btn-secondary" data-action="call-history" data-id="${item.id}">Call History</button>` : ''}
          ${(isConnected || isAttention) ? `<button class="btn btn-sm btn-danger" data-action="disconnect" data-id="${item.id}">Disconnect</button>` : ''}
        </div>
      </article>
    `;
  }

  function getPreviewSummary(item) {
    const c = item.config || {};
    if (item.status === 'Not Connected') return 'Not configured yet';
    if (item.id === 'email') return `${c.emailAddress || 'No email'} (${c.provider || 'SMTP'})`;
    if (item.id === 'whatsapp') return `${c.countryCode || '+91'} ${c.phoneNumber || ''} · ${c.businessName || ''}`;
    if (item.id === 'voice') return `${c.callingNumber || 'No number'} · ${c.language || 'English'}`;
    if (item.id === 'sms') return `Sender ID: ${c.senderId || '—'} · ${c.provider || ''}`;
    return c.pageName || c.handle || c.channelName || 'Configured';
  }

  function bindEvents(main) {
    main.querySelectorAll('[data-int-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.intFilter;
        render();
      });
    });

    main.querySelectorAll('[data-open-channel]').forEach((el) => {
      el.addEventListener('click', () => openConfigModal(el.dataset.openChannel));
    });

    main.querySelector('#btn-setup-guide')?.addEventListener('click', openSetupGuide);
    main.querySelector('#btn-test-all')?.addEventListener('click', () => {
      const connected = window.MMM.Store.getState().integrations.filter((i) => i.status === 'Connected');
      window.MMM.Toast.show('Channel Validation Complete', `${connected.length} active channel(s) passed local configuration checks.`, 'success');
    });

    main.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const { action, id } = btn.dataset;
        if (action === 'configure') openConfigModal(id);
        if (action === 'details') openDetailsModal(id);
        if (action === 'test') testConfiguration(id);
        if (action === 'disconnect') disconnectChannel(id);
        if (action === 'call-history') window.MMM.Router.navigate('calls');
      });
    });
  }

  function openSetupGuide() {
    window.MMM.Modals.open({
      title: 'Enterprise Channel Setup Guide',
      bodyHtml: `
        <div class="demo-notice">
          <strong>Frontend Demo Notice:</strong> Channel settings are saved locally in your browser (<code>ssme_marketing_demo_v1</code>). Live SMTP, WhatsApp Cloud API, and Telephony webhooks require Java REST API backend integration.
        </div>
        <ol style="padding-left:18px;display:flex;flex-direction:column;gap:10px;color:var(--text-primary);">
          <li><strong>Email Senders:</strong> Configure your Gmail, Outlook, or SMTP host and verify domain SPF/DKIM records.</li>
          <li><strong>WhatsApp Business:</strong> Link your official Business ID and phone number for template outreach.</li>
          <li><strong>Voice Call Configuration:</strong> Set your outbound calling number, business hours, and regional language.</li>
          <li><strong>Social & SMS:</strong> Connect LinkedIn, Instagram, Facebook, YouTube, and DLT SMS Gateway.</li>
        </ol>
      `,
      footerHtml: `<button class="btn btn-primary" data-modal-close>Got it</button>`
    });
  }

  function testConfiguration(id) {
    const item = window.MMM.Store.getState().integrations.find((i) => i.id === id);
    if (!item) return;
    if (item.status === 'Not Connected') {
      window.MMM.Toast.show('Test Failed', `${item.name} is not connected yet. Configure it first.`, 'warning');
      return;
    }
    window.MMM.Store.addActivityLog('Configuration tested', item.name, 'Local demo validation passed');
    window.MMM.Toast.show('Validation Passed', `${item.name} configuration is valid (local demo check).`, 'success');
    render();
  }

  function disconnectChannel(id) {
    const { Store, Toast } = window.MMM;
    const item = Store.getState().integrations.find((i) => i.id === id);
    if (!item) return;
    Store.update((s) => {
      const target = s.integrations.find((i) => i.id === id);
      if (target) {
        target.status = 'Not Connected';
        target.updatedAt = new Date().toISOString();
      }
    });
    Store.addActivityLog('Connection disconnected', item.name, 'Channel disconnected by user');
    Toast.show('Channel Disconnected', `${item.name} has been disconnected.`, 'warning');
    render();
  }

  function openDetailsModal(id) {
    const { Store, Utils, Modals } = window.MMM;
    const item = Store.getState().integrations.find((i) => i.id === id);
    if (!item) return;
    const entries = Object.entries(item.config || {});
    Modals.open({
      title: `${item.name} — Configuration Details`,
      bodyHtml: `
        <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;">
          <span style="color:var(--text-secondary);font-size:13px;">Last updated: ${Utils.formatDateTime(item.updatedAt)}</span>
          ${Utils.statusBadge(item.status)}
        </div>
        <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden;">
          ${entries.map(([k, v]) => `
            <div style="display:flex;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--border);font-size:13px;">
              <span style="color:var(--text-secondary);text-transform:capitalize;">${Utils.escapeHtml(k.replace(/([A-Z])/g, ' $1'))}</span>
              <strong>${Utils.escapeHtml(v || '—')}</strong>
            </div>
          `).join('')}
        </div>
      `,
      footerHtml: `
        <button class="btn btn-danger" id="btn-delete-cfg">Delete Configuration</button>
        <button class="btn btn-secondary" data-modal-close>Close</button>
        <button class="btn btn-primary" id="btn-edit-from-details">Edit Configuration</button>
      `,
      onMount(root) {
        root.querySelector('#btn-edit-from-details')?.addEventListener('click', () => {
          Modals.close();
          openConfigModal(id);
        });
        root.querySelector('#btn-delete-cfg')?.addEventListener('click', () => {
          Store.update((s) => {
            const t = s.integrations.find((i) => i.id === id);
            if (t) {
              Object.keys(t.config).forEach((k) => (t.config[k] = ''));
              t.status = 'Not Connected';
              t.updatedAt = new Date().toISOString();
            }
          });
          Store.addActivityLog('Configuration deleted', item.name, 'Cleared local channel configuration');
          Modals.close();
          window.MMM.Toast.show('Configuration Deleted', `${item.name} settings were cleared.`, 'info');
          render();
        });
      }
    });
  }

  function openConfigModal(id) {
    const { Store, Modals, Toast, Utils } = window.MMM;
    const item = Store.getState().integrations.find((i) => i.id === id);
    if (!item) return;
    const c = item.config || {};

    let fieldsHtml = '';
    if (id === 'email') {
      fieldsHtml = `
        <div class="demo-notice">
          <strong>Backend Integration Note:</strong> Configuration is saved locally for frontend demonstration. Actual email authentication (SMTP/OAuth) requires Java REST API backend integration.
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Sender Name</label>
            <input class="form-control" name="senderName" value="${Utils.escapeHtml(c.senderName || '')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input class="form-control" type="email" name="emailAddress" value="${Utils.escapeHtml(c.emailAddress || '')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Provider</label>
            <select class="form-select" name="provider">
              ${['Gmail', 'Outlook', 'SMTP'].map((p) => `<option ${c.provider === p ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">SMTP Host</label>
            <input class="form-control" name="smtpHost" value="${Utils.escapeHtml(c.smtpHost || 'smtp.gmail.com')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">SMTP Port</label>
            <input class="form-control" name="smtpPort" value="${Utils.escapeHtml(c.smtpPort || '587')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Username</label>
            <input class="form-control" name="username" value="${Utils.escapeHtml(c.username || '')}" required />
          </div>
        </div>
      `;
    } else if (id === 'whatsapp') {
      fieldsHtml = `
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label">Business Name</label>
            <input class="form-control" name="businessName" value="${Utils.escapeHtml(c.businessName || '')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Country Code</label>
            <input class="form-control" name="countryCode" value="${Utils.escapeHtml(c.countryCode || '+91')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input class="form-control" name="phoneNumber" value="${Utils.escapeHtml(c.phoneNumber || '')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Business ID</label>
            <input class="form-control" name="businessId" value="${Utils.escapeHtml(c.businessId || '')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Connection Status</label>
            <select class="form-select" name="connectionStatus">
              ${['Verified Business Account', 'Sandbox Mode', 'Pending Meta Review'].map((s) => `<option ${c.connectionStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    } else if (id === 'voice') {
      fieldsHtml = `
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Calling Number</label>
            <input class="form-control" name="callingNumber" value="${Utils.escapeHtml(c.callingNumber || '')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Calling Hours</label>
            <input class="form-control" name="callingHours" value="${Utils.escapeHtml(c.callingHours || '09:30 AM - 06:30 PM IST')}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Language Preference</label>
            <select class="form-select" name="language">
              ${['English', 'Hindi', 'Tamil', 'Hinglish'].map((l) => `<option ${c.language === l ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Telephony Provider</label>
            <input class="form-control" name="provider" value="${Utils.escapeHtml(c.provider || 'Exotel Enterprise')}" required />
          </div>
        </div>
      `;
    } else {
      const keys = Object.keys(c);
      fieldsHtml = `
        <div class="form-grid">
          ${keys.map((k) => `
            <div class="form-group">
              <label class="form-label" style="text-transform:capitalize;">${Utils.escapeHtml(k.replace(/([A-Z])/g, ' $1'))}</label>
              <input class="form-control" name="${k}" value="${Utils.escapeHtml(c[k] || '')}" required />
            </div>
          `).join('')}
        </div>
      `;
    }

    Modals.open({
      title: `Configure ${item.name}`,
      bodyHtml: `<form id="integration-cfg-form">${fieldsHtml}</form>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-modal-close>Cancel</button>
        <button type="submit" form="integration-cfg-form" class="btn btn-primary">Save & Connect</button>
      `,
      onMount(root) {
        const form = root.querySelector('#integration-cfg-form');
        form?.addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          const nextConfig = {};
          for (const [k, v] of fd.entries()) nextConfig[k] = String(v).trim();
          const wasConnected = item.status === 'Connected';

          Store.update((s) => {
            const target = s.integrations.find((i) => i.id === id);
            if (target) {
              target.config = { ...target.config, ...nextConfig };
              target.status = 'Connected';
              target.updatedAt = new Date().toISOString();
            }
          });
          Store.addActivityLog(wasConnected ? 'Configuration updated' : 'Connection created', item.name, 'Saved configuration locally');
          Modals.close();
          Toast.show('Channel Connected', `${item.name} configuration saved.`, 'success');
          render();
        });
      }
    });
  }

  window.MMM.Modules.Integrations = { render };
})();
