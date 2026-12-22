(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  let activeCallId = null;
  let timerSeconds = 0;
  let timerInterval = null;

  function formatDuration(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Modals, Toast } = window.MMM;
    const calls = Store.getState().calls || [];
    const activeCall = calls.find((c) => c.id === activeCallId);

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Call Queue</h1>
          <p class="page-subtitle">Manage scheduled outbound calls, regional language preferences, and manual call notes.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-add-call">+ Add Call</button>
        </div>
      </div>

      ${activeCall ? `
        <div class="card" style="margin-bottom:20px;border-color:var(--primary);background:linear-gradient(135deg,var(--primary-soft),var(--surface));">
          <div class="card-body" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
            <div>
              <div class="badge badge-info pulse" style="margin-bottom:6px;">Active Call Session</div>
              <h3 style="font-size:18px;">${Utils.escapeHtml(activeCall.contactName)} · ${Utils.escapeHtml(activeCall.phone)}</h3>
              <div style="font-size:12.5px;color:var(--text-secondary);">${Utils.escapeHtml(activeCall.purpose)} (${Utils.escapeHtml(activeCall.language)})</div>
            </div>
            <div style="display:flex;align-items:center;gap:14px;">
              <div id="call-timer-display" style="font-family:var(--font-heading);font-size:28px;font-weight:800;color:var(--primary);">${formatDuration(timerSeconds)}</div>
              <button class="btn btn-teal" id="btn-complete-call">Complete Call</button>
              <button class="btn btn-danger" id="btn-noanswer-call">No Answer</button>
            </div>
          </div>
        </div>
      ` : ''}

      <div class="card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Contact</th><th>Purpose</th><th>Language</th><th>Schedule</th><th>Priority</th><th>Status</th><th>Notes</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${calls.map((c) => `
                <tr>
                  <td><div style="font-weight:700;">${Utils.escapeHtml(c.contactName)}</div><div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(c.phone)}</div></td>
                  <td>${Utils.escapeHtml(c.purpose)}</td>
                  <td><span class="badge badge-neutral">${Utils.escapeHtml(c.language)}</span></td>
                  <td>${Utils.escapeHtml(c.schedule)}</td>
                  <td><span class="badge ${c.priority === 'High' ? 'badge-danger' : 'badge-neutral'}">${Utils.escapeHtml(c.priority)}</span></td>
                  <td>${Utils.statusBadge(c.status)}</td>
                  <td style="max-width:220px;font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(c.notes || '—')}</td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      ${c.status === 'Queued' ? `<button class="btn btn-sm btn-primary" data-start-call="${c.id}">Start Call</button>` : ''}
                      <button class="btn btn-sm btn-secondary" data-note-call="${c.id}">Notes</button>
                      <button class="btn btn-sm btn-danger" data-del-call="${c.id}">Delete</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-start-call]').forEach((b) => b.addEventListener('click', () => {
      activeCallId = b.dataset.startCall;
      timerSeconds = 0;
      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        timerSeconds++;
        const el = document.getElementById('call-timer-display');
        if (el) el.textContent = formatDuration(timerSeconds);
      }, 1000);
      render();
    }));

    function finishActiveCall(status) {
      clearInterval(timerInterval);
      Store.update((s) => {
        const c = s.calls.find((x) => x.id === activeCallId);
        if (c) {
          c.status = status;
          c.durationSec = timerSeconds;
        }
      });
      activeCallId = null;
      timerSeconds = 0;
      Toast.show('Call Logged', `Call marked as ${status}.`, 'success');
      render();
    }

    main.querySelector('#btn-complete-call')?.addEventListener('click', () => finishActiveCall('Completed'));
    main.querySelector('#btn-noanswer-call')?.addEventListener('click', () => finishActiveCall('No Answer'));

    main.querySelectorAll('[data-note-call]').forEach((b) => b.addEventListener('click', () => {
      const c = Store.getState().calls.find((x) => x.id === b.dataset.noteCall);
      if (!c) return;
      Modals.open({
        title: `Call Notes — ${c.contactName}`,
        bodyHtml: `
          <form id="call-note-form" class="form-grid">
            <div class="form-group full"><label class="form-label">Status</label>
              <select class="form-select" name="status">${['Queued', 'Completed', 'Failed', 'No Answer'].map((st) => `<option ${c.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select>
            </div>
            <div class="form-group full"><label class="form-label">Manual Call Notes</label><textarea class="form-control" name="notes">${Utils.escapeHtml(c.notes || '')}</textarea></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="call-note-form" class="btn btn-primary">Save Notes</button>`,
        onMount(root) {
          root.querySelector('#call-note-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            Store.update((s) => {
              const t = s.calls.find((x) => x.id === c.id);
              if (t) {
                t.status = String(fd.get('status'));
                t.notes = String(fd.get('notes'));
              }
            });
            Modals.close();
            Toast.show('Call Updated', 'Manual call notes saved.', 'success');
            render();
          });
        }
      });
    }));

    main.querySelectorAll('[data-del-call]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.calls = s.calls.filter((x) => x.id !== b.dataset.delCall); });
      render();
    }));

    main.querySelector('#btn-add-call')?.addEventListener('click', () => {
      const leads = Store.getState().leads || [];
      Modals.open({
        title: 'Schedule Outbound Call',
        bodyHtml: `
          <form id="add-call-form" class="form-grid">
            <div class="form-group"><label class="form-label">Contact Name</label>
              <input class="form-control" name="contactName" list="leads-datalist" required />
              <datalist id="leads-datalist">${leads.map((l) => `<option value="${Utils.escapeHtml(l.name)}">`).join('')}</datalist>
            </div>
            <div class="form-group"><label class="form-label">Phone Number</label><input class="form-control" name="phone" required /></div>
            <div class="form-group"><label class="form-label">Call Purpose</label>
              <select class="form-select" name="purpose" required>
                <option>Discovery &amp; Demo</option>
                <option>Onboarding Introduction Call</option>
                <option>Proposal Follow-up</option>
                <option>Contract Review</option>
                <option>Qualification Call</option>
                <option>Customer Retention Check-in</option>
                <option>Renewal Discussion</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Language</label>
              <select class="form-select" name="language"><option>English</option><option>Hindi</option><option>Tamil</option><option>Hinglish</option></select>
            </div>
            <div class="form-group"><label class="form-label">Schedule (Date &amp; Time)</label><input class="form-control" type="datetime-local" name="schedule" value="${new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)}" required /></div>
            <div class="form-group"><label class="form-label">Priority</label><select class="form-select" name="priority"><option>High</option><option>Medium</option><option>Low</option></select></div>
            <div class="form-group full"><label class="form-label">Notes</label><textarea class="form-control" name="notes"></textarea></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="add-call-form" class="btn btn-primary">Queue Call</button>`,
        onMount(root) {
          root.querySelector('#add-call-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const payload = Object.fromEntries(new FormData(e.target).entries());
            payload.schedule = String(payload.schedule || '').replace('T', ' ');
            Store.update((s) => { s.calls.unshift({ id: Utils.uid('call'), ...payload, status: 'Queued', durationSec: 0 }); });
            Modals.close();
            Toast.show('Call Queued', `Scheduled call with ${payload.contactName}.`, 'success');
            render();
          });
        }
      });
    });
  }

  window.MMM.Modules.Calls = { render };
})();
