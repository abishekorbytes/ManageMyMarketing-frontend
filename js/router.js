(function () {
  window.MMM = window.MMM || {};

  const ROUTES = {
    dashboard: { title: 'Dashboard', group: 'Overview', render: () => window.MMM.Modules.Dashboard.render() },
    leads: { title: 'Leads', group: 'Customer Management', render: () => window.MMM.Modules.Leads.render() },
    approval: { title: 'Lead Approval Workflow', group: 'Customer Management', parent: 'leads', render: (param) => window.MMM.Modules.Approval.render(param) },
    customers: { title: 'Customers', group: 'Customer Management', render: () => window.MMM.Modules.Customers.render() },
    inbox: { title: 'Inbox', group: 'Customer Management', render: () => window.MMM.Modules.Inbox.render() },
    campaigns: { title: 'Campaigns', group: 'Marketing', render: () => window.MMM.Modules.Campaigns.render() },
    journeys: { title: 'Journeys', group: 'Marketing', render: () => window.MMM.Modules.Journeys.render() },
    social: { title: 'Social Scheduler', group: 'Marketing', render: () => window.MMM.Modules.Social.render() },
    calls: { title: 'Call Queue', group: 'Marketing', render: () => window.MMM.Modules.Calls.render() },
    referrers: { title: 'Referrers', group: 'Marketing', render: () => window.MMM.Modules.Referrers.render() },
    tasks: { title: 'Marketing Tasks', group: 'Management', render: () => window.MMM.Modules.Tasks.render() },
    'outreach-templates': { title: 'Outreach Templates', group: 'Management', render: () => window.MMM.Modules.Templates.render('outreach') },
    'email-templates': { title: 'Email Templates', group: 'Management', render: () => window.MMM.Modules.Templates.render('email') },
    integrations: { title: 'Channel Connections', group: 'Configuration', render: () => window.MMM.Modules.Integrations.render() },
    settings: { title: 'Settings', group: 'Configuration', render: () => window.MMM.App.renderSettings() },
    analytics: { title: 'Analytics', group: 'Reports', render: () => window.MMM.Modules.Analytics.render('analytics') },
    attribution: { title: 'Attribution', group: 'Reports', render: () => window.MMM.Modules.Analytics.render('attribution') }
  };

  const ROUTE_FILES = {
    dashboard: 'dashboard.html',
    leads: 'leads.html',
    approval: 'approval.html',
    customers: 'customers.html',
    inbox: 'inbox.html',
    campaigns: 'campaigns.html',
    journeys: 'journeys.html',
    social: 'social-media.html',
    calls: 'calls.html',
    referrers: 'referrers.html',
    tasks: 'tasks.html',
    'outreach-templates': 'outreach-templates.html',
    'email-templates': 'email-templates.html',
    integrations: 'integrations.html',
    settings: 'settings.html',
    analytics: 'analytics.html',
    attribution: 'attribution.html'
  };

  const Router = {
    currentRoute: 'dashboard',
    currentParam: null,

    getFile(route) {
      return ROUTE_FILES[route] || 'index.html';
    },

    navigate(route, param = null) {
      const targetFile = Router.getFile(route);
      const currentFile = window.location.pathname.split('/').pop() || 'index.html';
      if (currentFile !== targetFile && !(currentFile === 'index.html' && route === 'dashboard' && !param)) {
        window.location.href = param ? `${targetFile}#${route}/${param}` : targetFile;
        return;
      }
      const target = param ? `#${route}/${param}` : `#${route}`;
      if (window.location.hash !== target) {
        window.location.hash = target;
      } else {
        Router.resolve();
      }
    },

    resolve() {
      const defaultPage = document.body.dataset.page || 'dashboard';
      const raw = (window.location.hash || '').replace(/^#/, '');
      const [routePart, paramPart] = raw ? raw.split('/') : [defaultPage, null];
      const route = ROUTES[routePart] ? routePart : defaultPage;
      Router.currentRoute = route;
      Router.currentParam = paramPart || null;

      const def = ROUTES[route];
      Router.renderBreadcrumb(route, def);
      Router.highlightSidebar(def.parent || route);

      const main = document.getElementById('main-content');
      if (main) {
        main.classList.remove('page-enter');
        void main.offsetWidth;
        main.classList.add('page-enter');
        def.render(Router.currentParam);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });

      // Close mobile drawer on navigation
      document.getElementById('app-shell')?.classList.remove('mobile-nav-open');
    },

    renderBreadcrumb(route, def) {
      const bar = document.getElementById('breadcrumb-bar');
      if (!bar) return;
      const items = [{ label: 'Dashboard', route: 'dashboard' }];
      if (route !== 'dashboard') {
        if (def.group && def.group !== 'Overview') {
          items.push({ label: def.group, route: null });
        }
        if (def.parent && ROUTES[def.parent]) {
          items.push({ label: ROUTES[def.parent].title, route: def.parent });
        }
        items.push({ label: def.title, route: null, current: true });
      } else {
        items[0].current = true;
      }

      bar.innerHTML = items
        .map((item, idx) => {
          const sep = idx > 0 ? `<span class="breadcrumb-sep">/</span>` : '';
          if (item.current) {
            return `${sep}<span class="breadcrumb-current">${item.label}</span>`;
          }
          if (item.route) {
            return `${sep}<a href="${Router.getFile(item.route)}" class="breadcrumb-link">${item.label}</a>`;
          }
          return `${sep}<span>${item.label}</span>`;
        })
        .join('');
    },

    highlightSidebar(activeRoute) {
      document.querySelectorAll('#sidebar-nav .nav-item').forEach((el) => {
        el.classList.toggle('active', el.dataset.route === activeRoute);
      });
    },

    init() {
      window.addEventListener('hashchange', () => Router.resolve());
      Router.resolve();
    }
  };

  window.MMM.Router = Router;
  window.MMM.ROUTES = ROUTES;
})();
