(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  let selectedConvId = null;
  let channelFilter = 'All';
  let search = '';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Toast } = window.MMM;
    const state = Store.getState();
    const convs = (state.conversations || []).filter((c) => !c.archived).filter((c) => {
      const matchCh = channelFilter === 'All' || c.channel === channelFilter;
      const matchQ = !search || c.contactName.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase());
      return matchCh && matchQ;
    });

    if (!selectedConvId || !convs.some((c) => c.id === selectedConvId)) {
      selectedConvId = convs[0]?.id || null;
    }
    const activeConv = convs.find((c) => c.id === selectedConvId);
    const msgs = activeConv ? (state.messages || []).filter((m) => m.conversationId === activeConv.id) : [];

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Unified Inbox</h1>
          <p class="page-subtitle">Centralized customer conversations across WhatsApp, Email, LinkedIn, Instagram & SMS.</p>
        </div>
      </div>

      <div class="inbox-layout">
        <!-- Left Pane -->
        <div class="inbox-pane-left">
          <div style="padding:12px;border-bottom:1px solid var(--border);display:flex;flex-direction:column;gap:8px;">
            <input class="form-control" id="inbox-search" placeholder="Search conversations..." value="${Utils.escapeHtml(search)}" />
            <select class="form-select" id="inbox-ch-filter">
              <option value="All">All Channels</option>
              ${['WhatsApp', 'Email', 'LinkedIn', 'Instagram', 'SMS'].map((ch) => `<option ${channelFilter === ch ? 'selected' : ''}>${ch}</option>`).join('')}
            </select>
          </div>
          <div class="inbox-conv-list">
            ${convs.map((c) => `
              <div class="inbox-conv-item ${c.id === selectedConvId ? 'active' : ''}" data-conv="${c.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:13.5px;">${Utils.escapeHtml(c.contactName)}</strong>
                  ${c.unread ? `<span class="badge badge-info">${c.unread}</span>` : ''}
                </div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${Utils.escapeHtml(c.company)} · ${Utils.escapeHtml(c.channel)}</div>
              </div>
            `).join('') || `<div class="empty-state"><p>No active conversations.</p></div>`}
          </div>
        </div>

        <!-- Center Pane -->
        <div class="inbox-pane-center">
          ${activeConv ? `
            <div style="padding:14px 18px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <strong>${Utils.escapeHtml(activeConv.contactName)}</strong>
                <span class="badge badge-neutral" style="margin-left:8px;">${Utils.escapeHtml(activeConv.channel)}</span>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-sm btn-teal" id="btn-mark-qualified">Mark Qualified</button>
                <button class="btn btn-sm btn-secondary" id="btn-archive-conv">Archive</button>
              </div>
            </div>
            <div class="inbox-messages" id="inbox-msg-scroll">
              ${msgs.map((m) => `
                <div class="msg-bubble ${m.sender}">
                  <div>${Utils.escapeHtml(m.text)}</div>
                  <div class="msg-time">${Utils.formatDateTime(m.timestamp)}</div>
                </div>
              `).join('')}
            </div>
            <form class="inbox-composer" id="inbox-send-form">
              <input class="form-control" id="inbox-msg-input" placeholder="Type a reply via ${Utils.escapeHtml(activeConv.channel)}..." style="flex:1;" required />
              <button class="btn btn-primary" type="submit">Send</button>
            </form>
          ` : `<div class="empty-state"><h4>Select a conversation</h4><p>Choose a thread from the left panel to view messages.</p></div>`}
        </div>

        <!-- Right Pane -->
        <div class="inbox-pane-right">
          ${activeConv ? `
            <h3 style="font-size:15px;">Customer Profile</h3>
            <div style="font-size:13px;display:flex;flex-direction:column;gap:8px;">
              <div><span style="color:var(--text-secondary);">Name:</span> <strong>${Utils.escapeHtml(activeConv.contactName)}</strong></div>
              <div><span style="color:var(--text-secondary);">Company:</span> <strong>${Utils.escapeHtml(activeConv.company)}</strong></div>
              <div><span style="color:var(--text-secondary);">Channel:</span> ${Utils.escapeHtml(activeConv.channel)}</div>
              <div><span style="color:var(--text-secondary);">Lead Stage:</span> ${Utils.statusBadge(activeConv.stage)}</div>
            </div>
            <div class="form-group" style="margin-top:8px;">
              <label class="form-label">Conversation Notes</label>
              <textarea class="form-control" id="inbox-notes">${Utils.escapeHtml(activeConv.notes || '')}</textarea>
              <button class="btn btn-sm btn-secondary" id="btn-save-conv-notes" style="margin-top:6px;">Save Notes</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    main.querySelector('#inbox-search')?.addEventListener('input', (e) => { search = e.target.value; render(); });
    main.querySelector('#inbox-ch-filter')?.addEventListener('change', (e) => { channelFilter = e.target.value; render(); });

    main.querySelectorAll('[data-conv]').forEach((el) => el.addEventListener('click', () => {
      selectedConvId = el.dataset.conv;
      Store.update((s) => {
        const c = s.conversations.find((x) => x.id === selectedConvId);
        if (c) c.unread = 0;
      });
      render();
    }));

    main.querySelector('#inbox-send-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = main.querySelector('#inbox-msg-input');
      const text = input?.value.trim();
      if (!text || !activeConv) return;
      const now = new Date().toISOString();
      Store.update((s) => {
        s.messages.push({ id: Utils.uid('msg'), conversationId: activeConv.id, sender: 'outbound', text, timestamp: now });
        const c = s.conversations.find((x) => x.id === activeConv.id);
        if (c) c.lastMessageAt = now;
      });
      render();
    });

    main.querySelector('#btn-mark-qualified')?.addEventListener('click', () => {
      if (!activeConv) return;
      Store.update((s) => {
        const c = s.conversations.find((x) => x.id === activeConv.id);
        if (c) c.stage = 'Qualified';
      });
      Toast.show('Lead Qualified', `${activeConv.contactName} marked as Qualified.`, 'success');
      render();
    });

    main.querySelector('#btn-archive-conv')?.addEventListener('click', () => {
      if (!activeConv) return;
      Store.update((s) => {
        const c = s.conversations.find((x) => x.id === activeConv.id);
        if (c) c.archived = true;
      });
      Toast.show('Conversation Archived', 'Moved out of active inbox.', 'info');
      render();
    });

    main.querySelector('#btn-save-conv-notes')?.addEventListener('click', () => {
      if (!activeConv) return;
      const notes = main.querySelector('#inbox-notes')?.value || '';
      Store.update((s) => {
        const c = s.conversations.find((x) => x.id === activeConv.id);
        if (c) c.notes = notes;
      });
      Toast.show('Notes Saved', 'Conversation notes updated.', 'success');
    });
  }

  window.MMM.Modules.Inbox = { render };
})();
