(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  const NODE_TYPES = ['Trigger', 'Email', 'WhatsApp', 'Wait', 'Condition', 'Update Lead', 'Assign Manager', 'End'];

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Modals, Toast } = window.MMM;
    const journeys = Store.getState().journeys || [];

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Automation Journeys</h1>
          <p class="page-subtitle">Rule-based multi-step marketing workflows across Email, WhatsApp, and CRM.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-create-journey">+ Create Journey</button>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:18px;">
        ${journeys.map((j) => `
          <div class="card">
            <div class="card-header">
              <div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <h3 class="card-title">${Utils.escapeHtml(j.name)}</h3>
                  ${Utils.statusBadge(j.status)}
                </div>
                <p class="card-subtitle">Rule-based executions: ${j.runs || 0}</p>
              </div>
              <div style="display:flex;gap:7px;flex-wrap:wrap;">
                <button class="btn btn-sm btn-teal" data-sim-j="${j.id}">Simulate Run</button>
                <button class="btn btn-sm btn-secondary" data-add-step="${j.id}">+ Add Step</button>
                <button class="btn btn-sm btn-secondary" data-toggle-j="${j.id}">${j.status === 'Active' ? 'Pause' : 'Activate'}</button>
                <button class="btn btn-sm btn-secondary" data-hist-j="${j.id}">History</button>
                <button class="btn btn-sm btn-danger" data-del-j="${j.id}">Delete</button>
              </div>
            </div>
            <div class="card-body">
              <div class="journey-flow">
                ${j.nodes.map((n, idx) => `
                  ${idx > 0 ? '<span class="journey-arrow">→</span>' : ''}
                  <div class="journey-node">
                    <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--primary);margin-bottom:4px;">${Utils.escapeHtml(n.type)}</div>
                    <div style="font-size:13px;font-weight:600;">${Utils.escapeHtml(n.label)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    main.querySelector('#btn-create-journey')?.addEventListener('click', () => {
      Modals.open({
        title: 'Create Automation Journey',
        bodyHtml: `
          <form id="jrn-form" class="form-grid">
            <div class="form-group full"><label class="form-label">Journey Name</label><input class="form-control" name="name" required /></div>
            <div class="form-group full"><label class="form-label">Initial Trigger</label><input class="form-control" name="trigger" value="New Lead Added" required /></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="jrn-form" class="btn btn-primary">Create Journey</button>`,
        onMount(root) {
          root.querySelector('#jrn-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            Store.update((s) => {
              s.journeys.unshift({
                id: Utils.uid('jrn'),
                name: String(fd.get('name')),
                status: 'Paused',
                runs: 0,
                nodes: [
                  { id: Utils.uid('n'), type: 'Trigger', label: String(fd.get('trigger')) },
                  { id: Utils.uid('n'), type: 'End', label: 'End' }
                ],
                history: [{ timestamp: new Date().toISOString(), summary: 'Journey created' }]
              });
            });
            Modals.close();
            Toast.show('Journey Created', 'Add steps to build your rule-based workflow.', 'success');
            render();
          });
        }
      });
    });

    main.querySelectorAll('[data-add-step]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.addStep;
      Modals.open({
        title: 'Add Journey Step',
        bodyHtml: `
          <form id="jrn-step-form" class="form-grid">
            <div class="form-group"><label class="form-label">Node Type</label><select class="form-select" name="type">${NODE_TYPES.map((t) => `<option>${t}</option>`).join('')}</select></div>
            <div class="form-group"><label class="form-label">Step Label</label><input class="form-control" name="label" placeholder="e.g., Send Follow-up Email" required /></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="jrn-step-form" class="btn btn-primary">Add Step</button>`,
        onMount(root) {
          root.querySelector('#jrn-step-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            Store.update((s) => {
              const j = s.journeys.find((x) => x.id === id);
              if (j) j.nodes.push({ id: Utils.uid('n'), type: String(fd.get('type')), label: String(fd.get('label')) });
            });
            Modals.close();
            render();
          });
        }
      });
    }));

    main.querySelectorAll('[data-toggle-j]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const j = s.journeys.find((x) => x.id === b.dataset.toggleJ);
        if (j) {
          j.status = j.status === 'Active' ? 'Paused' : 'Active';
          j.history.unshift({ timestamp: new Date().toISOString(), summary: `Status changed to ${j.status}` });
        }
      });
      render();
    }));

    main.querySelectorAll('[data-sim-j]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const j = s.journeys.find((x) => x.id === b.dataset.simJ);
        if (j) {
          j.runs = (j.runs || 0) + 1;
          j.history.unshift({ timestamp: new Date().toISOString(), summary: 'Rule-based workflow simulation executed' });
        }
      });
      Toast.show('Workflow Simulated', 'Rule-based execution logged.', 'success');
      render();
    }));

    main.querySelectorAll('[data-hist-j]').forEach((b) => b.addEventListener('click', () => {
      const j = Store.getState().journeys.find((x) => x.id === b.dataset.histJ);
      if (!j) return;
      Modals.open({
        title: `${j.name} — Execution History`,
        bodyHtml: (j.history || []).map((h) => `<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:13px;"><strong>${Utils.formatDateTime(h.timestamp)}</strong> — ${Utils.escapeHtml(h.summary)}</div>`).join(''),
        footerHtml: `<button class="btn btn-primary" data-modal-close>Close</button>`
      });
    }));

    main.querySelectorAll('[data-del-j]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.journeys = s.journeys.filter((x) => x.id !== b.dataset.delJ); });
      render();
    }));
  }

  window.MMM.Modules.Journeys = { render };
})();
