(function () {
  window.MMM = window.MMM || {};
  window.MMM.Modules = window.MMM.Modules || {};

  const PLATFORMS = ['Instagram', 'LinkedIn', 'Facebook', 'YouTube', 'X'];
  let calMode = 'monthly';

  function render() {
    const main = document.getElementById('main-content');
    const { Store, Utils, Modals, Toast } = window.MMM;
    const posts = Store.getState().socialPosts || [];

    const now = new Date();
    const daysCount = calMode === 'weekly' ? 7 : 28;
    const cells = Array.from({ length: daysCount }, (_, idx) => {
      const d = new Date(now.getFullYear(), now.getMonth(), calMode === 'weekly' ? now.getDate() + idx : idx + 1);
      const iso = d.toISOString().slice(0, 10);
      const dayPosts = posts.filter((p) => p.date === iso);
      return { day: d.getDate(), iso, dayPosts };
    });

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Social Media Scheduler</h1>
          <p class="page-subtitle">Plan, draft, and simulate publishing across Instagram, LinkedIn, Facebook, YouTube & X.</p>
        </div>
        <div class="page-actions">
          <div class="tabs-bar">
            <button class="tab-btn ${calMode === 'monthly' ? 'active' : ''}" data-cal="monthly">Monthly</button>
            <button class="tab-btn ${calMode === 'weekly' ? 'active' : ''}" data-cal="weekly">Weekly</button>
          </div>
          <button class="btn btn-primary" id="btn-schedule-post">+ Schedule Post</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-header"><h3 class="card-title">${calMode === 'monthly' ? 'Monthly Content Calendar' : '7-Day Content Schedule'}</h3></div>
        <div class="card-body">
          <div class="calendar-grid">
            ${cells.map((c) => `
              <div class="calendar-cell">
                <div class="calendar-day-num">${c.day}</div>
                ${c.dayPosts.map((p) => `<div class="calendar-post-chip" title="${Utils.escapeHtml(p.title)}">${Utils.escapeHtml(p.platform)}: ${Utils.escapeHtml(p.title)}</div>`).join('')}
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Scheduled & Draft Posts</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Post</th><th>Platform</th><th>Date & Time</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${posts.map((p) => `
                <tr>
                  <td><div style="font-weight:700;">${Utils.escapeHtml(p.title)}</div><div style="font-size:12px;color:var(--text-secondary);">${Utils.escapeHtml(p.content)}</div></td>
                  <td><span class="badge badge-neutral">${Utils.escapeHtml(p.platform)}</span></td>
                  <td>${Utils.escapeHtml(p.date)} ${Utils.escapeHtml(p.time || '')}</td>
                  <td>${Utils.statusBadge(p.status)}</td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      ${p.status !== 'Published' ? `<button class="btn btn-sm btn-teal" data-pub-soc="${p.id}">Publish Now</button>` : ''}
                      <button class="btn btn-sm btn-secondary" data-edit-soc="${p.id}">Edit</button>
                      <button class="btn btn-sm btn-danger" data-del-soc="${p.id}">Delete</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-cal]').forEach((b) => b.addEventListener('click', () => { calMode = b.dataset.cal; render(); }));
    main.querySelector('#btn-schedule-post')?.addEventListener('click', () => openSocialModal());

    main.querySelectorAll('[data-pub-soc]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => {
        const p = s.socialPosts.find((x) => x.id === b.dataset.pubSoc);
        if (p) p.status = 'Published';
      });
      Toast.show('Published (Simulated)', 'Post marked as published in demo.', 'success');
      render();
    }));

    main.querySelectorAll('[data-edit-soc]').forEach((b) => b.addEventListener('click', () => {
      const p = Store.getState().socialPosts.find((x) => x.id === b.dataset.editSoc);
      if (p) openSocialModal(p);
    }));

    main.querySelectorAll('[data-del-soc]').forEach((b) => b.addEventListener('click', () => {
      Store.update((s) => { s.socialPosts = s.socialPosts.filter((x) => x.id !== b.dataset.delSoc); });
      render();
    }));
  }

  function openSocialModal(post = null) {
    const { Store, Utils, Modals, Toast } = window.MMM;
    const isEdit = Boolean(post);
    const p = post || { platform: 'LinkedIn', title: '', content: '', date: new Date().toISOString().slice(0, 10), time: '10:00', status: 'Scheduled' };

    Modals.open({
      title: isEdit ? 'Edit Social Post' : 'Schedule Social Post',
      bodyHtml: `
        <form id="soc-form" class="form-grid">
          <div class="form-group"><label class="form-label">Platform</label><select class="form-select" name="platform">${PLATFORMS.map((pl) => `<option ${p.platform === pl ? 'selected' : ''}>${pl}</option>`).join('')}</select></div>
          <div class="form-group"><label class="form-label">Status</label><select class="form-select" name="status">${['Scheduled', 'Draft', 'Published'].map((st) => `<option ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></div>
          <div class="form-group full"><label class="form-label">Title</label><input class="form-control" name="title" value="${Utils.escapeHtml(p.title)}" required /></div>
          <div class="form-group"><label class="form-label">Date</label><input class="form-control" type="date" name="date" value="${Utils.escapeHtml(p.date)}" required /></div>
          <div class="form-group"><label class="form-label">Time</label><input class="form-control" type="time" name="time" value="${Utils.escapeHtml(p.time || '10:00')}" /></div>
          <div class="form-group full"><label class="form-label">Post Content</label><textarea class="form-control" name="content" required>${Utils.escapeHtml(p.content)}</textarea></div>
        </form>
      `,
      footerHtml: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" form="soc-form" class="btn btn-primary">Save Post</button>`,
      onMount(root) {
        root.querySelector('#soc-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const payload = Object.fromEntries(new FormData(e.target).entries());
          Store.update((s) => {
            if (isEdit) {
              const idx = s.socialPosts.findIndex((x) => x.id === p.id);
              if (idx >= 0) s.socialPosts[idx] = { ...s.socialPosts[idx], ...payload };
            } else {
              s.socialPosts.unshift({ id: Utils.uid('soc'), ...payload });
            }
          });
          Modals.close();
          Toast.show('Social Post Saved', payload.title, 'success');
          render();
        });
      }
    });
  }

  window.MMM.Modules.Social = { render, openSocialModal };
})();
