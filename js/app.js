(function () {
  window.MMM = window.MMM || {};

  const NAV_GROUPS = [
    {
      label: 'Overview',
      items: [
        { route: 'dashboard', label: 'Dashboard', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>' }
      ]
    },
    {
      label: 'Customer Management',
      items: [
        { route: 'leads', label: 'Leads', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
        { route: 'customers', label: 'Customers', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
        { route: 'inbox', label: 'Inbox', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' }
      ]
    },
    {
      label: 'Marketing',
      items: [
        { route: 'campaigns', label: 'Campaigns', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>' },
        { route: 'journeys', label: 'Journeys', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.59 7.41 15.42 16.59"/></svg>' },
        { route: 'social', label: 'Social Scheduler', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' },
        { route: 'calls', label: 'Call Queue', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' },
        { route: 'referrers', label: 'Referrers', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>' }
      ]
    },
    {
      label: 'Management',
      items: [
        { route: 'tasks', label: 'Marketing Tasks', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' },
        { route: 'outreach-templates', label: 'Outreach Templates', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' },
        { route: 'email-templates', label: 'Email Templates', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' }
      ]
    },
    {
      label: 'Configuration',
      items: [
        { route: 'integrations', label: 'Channel Connections', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>' },
        { route: 'settings', label: 'Settings', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>' }
      ]
    },
    {
      label: 'Reports',
      items: [
        { route: 'analytics', label: 'Analytics', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>' },
        { route: 'attribution', label: 'Attribution', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>' }
      ]
    }
  ];

  function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;
    nav.innerHTML = NAV_GROUPS.map((g) => `
      <div class="nav-group">
        <div class="nav-group-label">${g.label}</div>
        ${g.items.map((item) => `
          <a href="${window.MMM.Router.getFile(item.route)}" class="nav-item" data-route="${item.route}" data-tooltip="${item.label}">
            <span class="nav-icon">${item.icon}</span>
            <span class="nav-label">${item.label}</span>
          </a>
        `).join('')}
      </div>
    `).join('');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (sun && moon) {
      sun.style.display = theme === 'dark' ? 'none' : 'block';
      moon.style.display = theme === 'dark' ? 'block' : 'none';
    }
  }

  function updateHeaderBadges() {
    const state = window.MMM.Store.getState();
    const unreadNotifs = (state.notifications || []).filter((n) => !n.read).length;
    const notifBadge = document.getElementById('header-notif-badge');
    if (notifBadge) {
      notifBadge.textContent = unreadNotifs;
      notifBadge.hidden = unreadNotifs === 0;
    }

    const unreadMsgs = (state.conversations || []).reduce((a, b) => a + (b.unread || 0), 0);
    const msgBadge = document.getElementById('header-unread-msg-badge');
    if (msgBadge) {
      msgBadge.textContent = unreadMsgs;
      msgBadge.hidden = unreadMsgs === 0;
    }
  }

  function setupHeader() {
    const { Store, Router, Toast, Utils } = window.MMM;

    const dtEl = document.getElementById('header-datetime');
    const updateClock = () => {
      if (dtEl) {
        dtEl.textContent = new Date().toLocaleString('en-IN', {
          day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
      }
    };
    updateClock();
    setInterval(updateClock, 30000);

    document.getElementById('btn-header-messages')?.addEventListener('click', () => Router.navigate('inbox'));
    document.getElementById('btn-header-calendar')?.addEventListener('click', () => Router.navigate('social'));

    document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
      const next = Store.getState().settings.theme === 'dark' ? 'light' : 'dark';
      Store.update((s) => { s.settings.theme = next; });
      applyTheme(next);
    });

    function closeAllDropdowns() {
      document.querySelectorAll('.header-dropdown-menu').forEach((m) => (m.hidden = true));
    }

    function bindDropdown(btnId, menuId, renderMenu) {
      const btn = document.getElementById(btnId);
      const menu = document.getElementById(menuId);
      if (!btn || !menu) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasHidden = menu.hidden;
        closeAllDropdowns();
        if (wasHidden) {
          renderMenu(menu);
          menu.hidden = false;
        }
      });
    }

    bindDropdown('btn-quick-actions', 'quick-actions-menu', (menu) => {
      menu.innerHTML = `
        <button class="dropdown-item" data-qa="lead">+ Add New Lead</button>
        <button class="dropdown-item" data-qa="campaign">+ Create Campaign</button>
        <button class="dropdown-item" data-qa="social">+ Schedule Social Post</button>
        <button class="dropdown-item" data-qa="integrations">⚡ Channel Connections</button>
        <div class="dropdown-divider"></div>
        <button class="dropdown-item" data-qa="reset" style="color:var(--danger);">↺ Reset Demo Data</button>
      `;
      menu.querySelectorAll('[data-qa]').forEach((b) => b.addEventListener('click', () => {
        closeAllDropdowns();
        const qa = b.dataset.qa;
        if (qa === 'lead') { Router.navigate('leads'); setTimeout(() => window.MMM.Modules.Leads.openLeadModal(), 50); }
        if (qa === 'campaign') { Router.navigate('campaigns'); setTimeout(() => window.MMM.Modules.Campaigns.openCampaignModal(), 50); }
        if (qa === 'social') { Router.navigate('social'); setTimeout(() => window.MMM.Modules.Social.openSocialModal(), 50); }
        if (qa === 'integrations') Router.navigate('integrations');
        if (qa === 'reset') {
          Store.resetDemoData();
          Toast.show('Demo Data Reset', 'All local workspace data restored to defaults.', 'info');
          Router.resolve();
        }
      }));
    });

    bindDropdown('btn-notifications', 'notifications-menu', (menu) => {
      const notifs = Store.getState().notifications || [];
      menu.innerHTML = `
        <div class="dropdown-header">
          <span>Notifications</span>
          <button class="btn btn-ghost btn-sm" id="btn-mark-all-read">Mark all read</button>
        </div>
        <div class="notif-list">
          ${notifs.map((n) => `
            <div class="notif-item ${n.read ? '' : 'unread'}" data-notif-route="${n.route || 'dashboard'}" data-notif-id="${n.id}">
              <div class="notif-title">${Utils.escapeHtml(n.title)}</div>
              <div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(n.message)}</div>
              <div class="notif-time">${Utils.formatDateTime(n.time)}</div>
            </div>
          `).join('')}
        </div>
      `;
      menu.querySelector('#btn-mark-all-read')?.addEventListener('click', () => {
        Store.update((s) => s.notifications.forEach((n) => (n.read = true)));
        updateHeaderBadges();
        closeAllDropdowns();
      });
      menu.querySelectorAll('[data-notif-id]').forEach((el) => el.addEventListener('click', () => {
        Store.update((s) => {
          const n = s.notifications.find((x) => x.id === el.dataset.notifId);
          if (n) n.read = true;
        });
        updateHeaderBadges();
        closeAllDropdowns();
        Router.navigate(el.dataset.notifRoute);
      }));
    });

    bindDropdown('btn-app-launcher', 'app-launcher-menu', (menu) => {
      const tiles = [
        ['dashboard', 'Dashboard', '📊'],
        ['integrations', 'Channels', '🔌'],
        ['leads', 'Leads', '👥'],
        ['campaigns', 'Campaigns', '📣'],
        ['inbox', 'Inbox', '💬'],
        ['analytics', 'Analytics', '📈']
      ];
      menu.innerHTML = `
        <div class="launcher-grid">
          ${tiles.map(([r, label, icon]) => `
            <button class="launcher-tile" data-launch="${r}">
              <span style="font-size:20px;">${icon}</span>
              <span>${label}</span>
            </button>
          `).join('')}
        </div>
      `;
      menu.querySelectorAll('[data-launch]').forEach((b) => b.addEventListener('click', () => {
        closeAllDropdowns();
        Router.navigate(b.dataset.launch);
      }));
    });

    bindDropdown('btn-user-profile', 'user-profile-menu', (menu) => {
      menu.innerHTML = `
        <div style="padding:8px 11px;">
          <div style="font-weight:700;">Aarav Kapoor</div>
          <div style="font-size:12px;color:var(--text-secondary);">aarav.kapoor@orbytesglobal.com</div>
        </div>
        <div class="dropdown-divider"></div>
        <button class="dropdown-item" data-prof="settings">⚙ Workspace Settings</button>
        <button class="dropdown-item" data-prof="integrations">🔌 Channel Connections</button>
        <button class="dropdown-item" data-prof="reset" style="color:var(--danger);">↺ Reset Demo Data</button>
      `;
      menu.querySelectorAll('[data-prof]').forEach((b) => b.addEventListener('click', () => {
        closeAllDropdowns();
        const act = b.dataset.prof;
        if (act === 'reset') {
          Store.resetDemoData();
          Toast.show('Demo Data Reset', 'Workspace restored.', 'info');
          Router.resolve();
        } else {
          Router.navigate(act);
        }
      }));
    });

    document.addEventListener('click', closeAllDropdowns);
  }

  function renderSettings() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Toast } = window.MMM;
    const s = Store.getState().settings;

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Workspace Settings</h1>
          <p class="page-subtitle">Configure SSME enterprise preferences, theme, and REST API integration readiness.</p>
        </div>
      </div>

      <div class="charts-grid">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Organization & API Readiness</h3></div>
          <div class="card-body">
            <form id="settings-form" class="form-grid">
              <div class="form-group full"><label class="form-label">Organization</label><input class="form-control" name="organization" value="${Utils.escapeHtml(s.organization)}" /></div>
              <div class="form-group"><label class="form-label">Workspace</label><input class="form-control" name="workspace" value="${Utils.escapeHtml(s.workspace)}" /></div>
              <div class="form-group"><label class="form-label">Currency</label><select class="form-select" name="currency"><option ${s.currency === 'INR' ? 'selected' : ''}>INR</option><option ${s.currency === 'USD' ? 'selected' : ''}>USD</option></select></div>
              <div class="form-group full"><label class="form-label">Future Java REST API Base URL</label><input class="form-control" name="apiBaseUrl" value="${Utils.escapeHtml(s.apiBaseUrl)}" /></div>
              <div class="form-group full"><button type="submit" class="btn btn-primary">Save Settings</button></div>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Local Data & Theme</h3></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
            <p style="font-size:13px;color:var(--text-secondary);">All demo records are stored under LocalStorage key <code>${Store.STORAGE_KEY}</code>.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-secondary" id="btn-settings-theme">Toggle Dark / Light Mode</button>
              <button class="btn btn-secondary" id="btn-settings-export">Export Full JSON Backup</button>
              <button class="btn btn-danger" id="btn-settings-reset">Reset Demo Data</button>
            </div>
          </div>
        </div>
      </div>
    `;

    main.querySelector('#settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      Store.update((st) => {
        st.settings.organization = String(fd.get('organization'));
        st.settings.workspace = String(fd.get('workspace'));
        st.settings.currency = String(fd.get('currency'));
        st.settings.apiBaseUrl = String(fd.get('apiBaseUrl'));
      });
      Toast.show('Settings Saved', 'Workspace configuration updated.', 'success');
    });

    main.querySelector('#btn-settings-theme')?.addEventListener('click', () => {
      document.getElementById('btn-theme-toggle')?.click();
    });

    main.querySelector('#btn-settings-export')?.addEventListener('click', () => {
      Utils.downloadFile('ssme-workspace-backup.json', JSON.stringify(Store.getState(), null, 2), 'application/json');
      Toast.show('Backup Exported', 'Full JSON backup downloaded.', 'success');
    });

    main.querySelector('#btn-settings-reset')?.addEventListener('click', () => {
      Store.resetDemoData();
      Toast.show('Demo Data Reset', 'Restored initial SSME dataset.', 'info');
      renderSettings();
    });
  }

  function init() {
    renderSidebar();
    setupHeader();
    applyTheme(window.MMM.Store.getState().settings.theme || 'light');
    updateHeaderBadges();

    window.MMM.Store.subscribe(() => updateHeaderBadges());

    const shell = document.getElementById('app-shell');
    document.getElementById('sidebar-collapse-btn')?.addEventListener('click', () => {
      shell?.classList.toggle('sidebar-collapsed');
    });
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      shell?.classList.toggle('mobile-nav-open');
    });
    document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
      shell?.classList.remove('mobile-nav-open');
    });

    window.MMM.Router.init();
  }

  window.MMM.App = { init, renderSettings };
  document.addEventListener('DOMContentLoaded', init);
})();
