(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  const CATEGORIES = ['Campaign', 'Social Media', 'Lead Follow-up', 'Customer Retention', 'Reporting'];
  let catFilter = 'All';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Modals, Toast } = window.MMM;
    const tasks = Store.getState().tasks || [];
    const filtered = tasks.filter((t) => catFilter === 'All' || t.category === catFilter);

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Marketing Tasks</h1>
          <p class="page-subtitle">Assign team deliverables, track deadlines, and monitor completion history.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-add-task">+ Create Task</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="tabs-bar">
          <button class="tab-btn ${catFilter === 'All' ? 'active' : ''}" data-cat="All">All Categories</button>
          ${CATEGORIES.map((c) => `<button class="tab-btn ${catFilter === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Task</th><th>Assignee</th><th>Category</th><th>Priority</th><th>Deadline</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${filtered.map((t) => `
                <tr>
                  <td>
                    <div style="font-weight:700;">${Utils.escapeHtml(t.title)}</div>
                    <div style="font-size:11.5px;color:var(--text-secondary);">${Utils.escapeHtml((t.history || [])[t.history.length - 1] || '')}</div>
                  </td>
                  <td>${Utils.escapeHtml(t.assignee)}</td>
                  <td><span class="badge badge-neutral">${Utils.escapeHtml(t.category)}</span></td>
                  <td><span class="badge ${t.priority === 'High' ? 'badge-danger' : 'badge-neutral'}">${Utils.escapeHtml(t.priority)}</span></td>
                  <td>${Utils.escapeHtml(t.deadline)}</td>
                  <td>${Utils.statusBadge(t.status)}</td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      ${t.status !== 'Completed' ? `<button class="btn btn-sm btn-teal" data-done-task="${t.id}">Complete</button>` : ''}
                      <button class="btn btn-sm btn-danger" data-del-task="${t.id}">Delete</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { catFilter = b.dataset.cat; render(); }));

    main.querySelectorAll('[data-done-task]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const t = s.tasks.find((x) => x.id === b.dataset.doneTask);
        if (t) {
          t.status = 'Completed';
          t.history = t.history || [];
          t.history.push(`Completed on ${new Date().toLocaleDateString()}`);
        }
      });
      Toast.show('Task Completed', 'Task marked as completed.', 'success');
      render();
    }));

    main.querySelectorAll('[data-del-task]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.tasks = s.tasks.filter((x) => x.id !== b.dataset.delTask); });
      render();
    }));

    main.querySelector('#btn-add-task')?.addEventListener('click', () => {
      Modals.open({
        title: 'Create Marketing Task',
        bodyHtml: `
          <form id="task-form" class="form-grid">
            <div class="form-group full"><label class="form-label">Task Title</label><input class="form-control" name="title" required /></div>
            <div class="form-group"><label class="form-label">Assign Employee</label><input class="form-control" name="assignee" value="Neha Sharma" required /></div>
            <div class="form-group"><label class="form-label">Category</label><select class="form-select" name="category">${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}</select></div>
            <div class="form-group"><label class="form-label">Priority</label><select class="form-select" name="priority"><option>High</option><option>Medium</option><option>Low</option></select></div>
            <div class="form-group"><label class="form-label">Deadline</label><input class="form-control" type="date" name="deadline" value="${new Date().toISOString().slice(0, 10)}" required /></div>
          </form>
        `,
        footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="task-form" class="btn btn-primary">Create Task</button>`,
        onMount(root) {
          root.querySelector('#task-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const payload = Object.fromEntries(new FormData(e.target).entries());
            Store.update((s) => {
              s.tasks.unshift({ id: Utils.uid('task'), ...payload, status: 'Pending', history: [`Assigned to ${payload.assignee}`] });
            });
            Modals.close();
            Toast.show('Task Created', payload.title, 'success');
            render();
          });
        }
      });
    });
  }

  window.MMM.Modules.Tasks = { render };
})();
