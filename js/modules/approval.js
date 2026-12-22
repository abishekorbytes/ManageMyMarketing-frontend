(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  function render(leadId) {
    const main = document.getElementById('main-content');
    const { Store, Utils, Toast, Router } = window.MMM;
    const state = Store.getState();

    const approval = state.approvals.find((a) => a.leadId === leadId) || state.approvals[0];
    if (!approval) {
      main.innerHTML = `
        <div class="card"><div class="empty-state">
          <h4>No Approval Workflow Selected</h4>
          <p>Click "Approve" on any lead in the Leads module to start an onboarding approval workflow.</p>
          <button class="btn btn-primary" onclick="window.MMM.Router.navigate('leads')">Go to Leads</button>
        </div></div>
      `;
      return;
    }

    const lead = state.leads.find((l) => l.id === approval.leadId);
    const doneCount = approval.steps.filter((s) => s.done).length;
    const pct = Math.round((doneCount / approval.steps.length) * 100);

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Lead Approval Workflow — ${Utils.escapeHtml(approval.leadName)}</h1>
          <p class="page-subtitle">Structured 5-stage onboarding and conversion pipeline (${doneCount}/${approval.steps.length} steps completed).</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" id="btn-back-leads">← Back to Leads</button>
          <button class="btn btn-primary" id="btn-add-custom-step">+ Add Custom Step</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-body" style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;">
          <div>
            <div style="font-size:12px;color:var(--text-secondary);">Workflow Status</div>
            <div style="margin-top:4px;display:flex;align-items:center;gap:10px;">
              ${Utils.statusBadge(approval.status)}
              ${lead ? `<span class="badge badge-neutral">Lead Stage: ${Utils.escapeHtml(lead.stage)}</span>` : ''}
            </div>
          </div>
          <div style="min-width:260px;flex:1;max-width:420px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px;">
              <span>Completion Progress</span>
              <span>${pct}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          </div>
        </div>
      </div>

      <div class="stepper-list">
        ${approval.steps.map((step, idx) => `
          <div class="step-card ${step.done ? 'done' : ''}">
            <div style="display:flex;align-items:center;gap:14px;">
              <div class="checklist-check" style="width:28px;height:28px;${step.done ? 'background:var(--teal);border-color:var(--teal);color:#fff;' : ''}">
                ${step.done ? '✓' : idx + 1}
              </div>
              <div>
                <div style="font-weight:700;font-size:14.5px;">${Utils.escapeHtml(step.title)}</div>
                <div style="font-size:12px;color:var(--text-secondary);">
                  ${step.done ? `Completed ${Utils.formatDateTime(step.completedAt)}` : 'Pending execution'}
                </div>
              </div>
            </div>
            <div>
              ${step.done
                ? `<span class="badge badge-success">Completed</span>`
                : `<button class="btn btn-sm btn-primary" data-run-step="${step.id}">Run Step</button>`}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    main.querySelector('#btn-back-leads')?.addEventListener('click', () => Router.navigate('leads'));

    main.querySelector('#btn-add-custom-step')?.addEventListener('click', () => {
      window.MMM.Modals.open({
        title: 'Add Custom Workflow Step',
        bodyHtml: `
          <form id="custom-step-form" class="form-group">
            <label class="form-label">Step Title</label>
            <input class="form-control" name="title" placeholder="e.g., Security Compliance Review" required />
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="custom-step-form" class="btn btn-primary">Add Step</button>`,
        onMount(root) {
          root.querySelector('#custom-step-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = new FormData(e.target).get('title');
            Store.update((s) => {
              const target = s.approvals.find((a) => a.id === approval.id);
              if (target) {
                target.steps.push({ id: Utils.uid('st'), title: String(title).trim(), done: false, completedAt: null });
                target.status = 'In Progress';
              }
            });
            window.MMM.Modals.close();
            Toast.show('Step Added', `"${title}" added to workflow.`, 'success');
            render(approval.leadId);
          });
        }
      });
    });

    main.querySelectorAll('[data-run-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stepId = btn.dataset.runStep;
        let allDone = false;
        Store.update((s) => {
          const target = s.approvals.find((a) => a.id === approval.id);
          if (!target) return;
          const st = target.steps.find((x) => x.id === stepId);
          if (st) {
            st.done = true;
            st.completedAt = new Date().toISOString();
          }
          allDone = target.steps.every((x) => x.done);
          if (allDone) {
            target.status = 'Completed';
            const ld = s.leads.find((l) => l.id === target.leadId);
            if (ld) {
              ld.stage = 'Converted';
              if (!s.customers.some((c) => c.email === ld.email)) {
                s.customers.unshift({
                  id: Utils.uid('cust'),
                  name: ld.name,
                  company: ld.company,
                  email: ld.email,
                  phone: ld.phone,
                  tier: ld.value >= 500000 ? 'Enterprise' : 'Growth',
                  status: 'Active',
                  ltv: ld.value,
                  joinedAt: new Date().toISOString()
                });
              }
            }
          }
        });
        if (allDone) {
          Toast.show('Workflow Completed!', `${approval.leadName} is now Converted and added to Customers.`, 'success');
        } else {
          Toast.show('Step Executed', 'Workflow step marked as completed.', 'success');
        }
        render(approval.leadId);
      });
    });
  }

  window.MMM.Modules.Approval = { render };
})();
