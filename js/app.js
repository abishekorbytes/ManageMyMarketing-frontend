/* ==========================================================================
   Manage My Marketing v0.2.0 — Core SPA Application
   Brand: Orbytes Global Solutions (Zero external dependencies, Vanilla ES6+)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. INLINE SVG ICON SYSTEM (24x24, stroke-width 2, round cap/join)
     ------------------------------------------------------------------------ */
  const ICON_PATHS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect>',
    leads: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line>',
    campaigns: '<path d="M3 11l18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>',
    journeys: '<circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="18" r="3"></circle><path d="M6 9v6a3 3 0 0 0 3 3h6"></path><path d="M18 15V9a3 3 0 0 0-3-3H9"></path>',
    'call-queue': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    referrers: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>',
    agents: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    'field-ops': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',
    'ch-email': '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',
    'ch-sms': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
    'ch-whatsapp': '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>',
    'ch-call': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    'ch-social': '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',
    'ch-search': '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
    'ch-display': '<rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
    trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>',
    hot: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>',
    'check-circ': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',
    'x-circ': '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>',
    'call-end': '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"></path><line x1="23" y1="1" x2="1" y2="23"></line>',
    search: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
    settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',
    delete: '<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>',
    close: '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"></polyline>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"></polyline>',
    'chevron-up': '<polyline points="18 15 12 9 6 15"></polyline>',
    'chevron-down': '<polyline points="6 9 12 15 18 9"></polyline>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',
    sun: '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',
    send: '<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
    info: '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
    plug: '<path d="M12 22v-5"></path><path d="M9 8V2"></path><path d="M15 8V2"></path><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"></path>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
    table: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line>',
    kanban: '<rect x="3" y="3" width="5" height="18" rx="1"></rect><rect x="10" y="3" width="5" height="12" rx="1"></rect><rect x="17" y="3" width="4" height="15" rx="1"></rect>',
    list: '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',
    clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    dollar: '<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',
    target: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
  };

  const icon = (name, cls = '') =>
    `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.info}</svg>`;

  /* ------------------------------------------------------------------------
     2. NAVIGATION SCHEMA
     ------------------------------------------------------------------------ */
  const NAV_GROUPS = [
    {
      label: 'Overview',
      items: [
        { route: '#/dashboard', label: 'Dashboard', icon: 'dashboard' },
      ],
    },
    {
      label: 'Marketing Operations',
      items: [
        { route: '#/leads', label: 'Leads', icon: 'leads', badgeKey: 'leadsCount' },
        { route: '#/campaigns', label: 'Campaigns', icon: 'campaigns', badgeKey: 'activeCampaigns' },
        { route: '#/journeys', label: 'Journeys', icon: 'journeys' },
        { route: '#/call-queue', label: 'Call Queue', icon: 'call-queue', badgeKey: 'queueCount' },
      ],
    },
    {
      label: 'Growth Network',
      items: [
        { route: '#/referrers', label: 'Referrers & Rewards', icon: 'referrers' },
        { route: '#/agent-profile', label: 'Marketing Agents', icon: 'agents' },
        { route: '#/field-operations', label: 'Field Operations', icon: 'field-ops' },
      ],
    },
    {
      label: 'Communication',
      items: [
        { route: '#/channel-connections', label: 'Channel Connections', icon: 'plug' },
        { route: '#/outreach-templates', label: 'Outreach Templates', icon: 'ch-sms' },
        { route: '#/email-templates', label: 'Email Templates', icon: 'ch-email' },
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     3. LOCAL MOCK DATA (No real customer data or credentials)
     ------------------------------------------------------------------------ */
  const state = {
    route: '#/dashboard',
    dashboardRange: '30d',
    selectedLeadId: 'LD-1001',
    selectedCampaignId: 'CMP-201',
    leadView: 'table',
    leadSearch: '',
    leadStatusFilter: 'All',
    leadPriorityFilter: 'All',
    leadAgentFilter: 'All',
    leadSortField: 'score',
    leadSortDir: 'desc',
    leadPage: 1,
    leadPageSize: 7,
    selectedLeadIds: new Set(),
    leadDetailTab: 'profile',
    campaignSearch: '',
    campaignStatusFilter: 'All',
    campaignChannelFilter: 'All',
    campaignDetailTab: 'overview',
    journeyEnrollPage: 1,
    callTab: 'queue',
    activeCallId: null,
    activeCallSeconds: 0,
    callIntervalId: null,
    selectedQueueId: 'CL-501',
    channelFilter: 'All',
    outreachSearch: '',
    outreachChannel: 'All',
    emailSearch: '',
    emailCategory: 'All',
  };

  const mockData = {
    leads: [
      { id: 'LD-1001', name: 'Meera Krishnan', company: 'Northstar Logistics', email: 'meera.k@northstar-demo.example', phone: '+91 98401 11204', source: 'Search Ads', status: 'Qualified', priority: 'Hot', agent: 'Priya Nair', lastActivity: '2 hrs ago', score: 92, value: 48000, title: 'VP Operations', city: 'Bengaluru', industry: 'Supply Chain', followUpDue: 'Today, 2:30 PM', utm: 'google / cpc / q4-logistics' },
      { id: 'LD-1002', name: 'Rohan Deshmukh', company: 'BluePeak FinTech', email: 'rohan.d@bluepeak-demo.example', phone: '+91 98200 44810', source: 'Referral', status: 'Proposal', priority: 'Hot', agent: 'Vikram Menon', lastActivity: '4 hrs ago', score: 89, value: 64000, title: 'Head of Growth', city: 'Mumbai', industry: 'FinTech', followUpDue: 'Today, 4:00 PM', utm: 'partner / ref-arun / enterprise' },
      { id: 'LD-1003', name: 'Ananya Iyer', company: 'Verde Health Systems', email: 'ananya@verdehealth-demo.example', phone: '+91 94440 77321', source: 'Email', status: 'Contacted', priority: 'High', agent: 'Neha Verma', lastActivity: 'Yesterday', score: 76, value: 32000, title: 'Director Marketing', city: 'Chennai', industry: 'Healthcare', followUpDue: 'Tomorrow, 10:00 AM', utm: 'newsletter / email / cloud-launch' },
      { id: 'LD-1004', name: 'Siddharth Rao', company: 'Apex Manufacturing', email: 's.rao@apexmfg-demo.example', phone: '+91 97001 55902', source: 'WhatsApp', status: 'New', priority: 'Medium', agent: 'Karthik Subramanian', lastActivity: '1 day ago', score: 61, value: 21500, title: 'IT Manager', city: 'Hyderabad', industry: 'Manufacturing', followUpDue: 'Dec 26, 11:30 AM', utm: 'whatsapp / broadcast / demo' },
      { id: 'LD-1005', name: 'Divya Sharma', company: 'Lumen Retail Group', email: 'divya.s@lumenretail-demo.example', phone: '+91 98111 23409', source: 'Social', status: 'Won', priority: 'High', agent: 'Priya Nair', lastActivity: '2 days ago', score: 96, value: 85000, title: 'Chief Digital Officer', city: 'Gurugram', industry: 'Retail', followUpDue: 'Closed', utm: 'linkedin / paid / cdo-series' },
      { id: 'LD-1006', name: 'Arjun Patel', company: 'Crestline Energy', email: 'arjun.p@crestline-demo.example', phone: '+91 98250 90876', source: 'Display', status: 'Qualified', priority: 'High', agent: 'Vikram Menon', lastActivity: '3 hrs ago', score: 81, value: 53000, title: 'Procurement Lead', city: 'Ahmedabad', industry: 'Energy', followUpDue: 'Today, 5:15 PM', utm: 'display / retarget / summit' },
      { id: 'LD-1007', name: 'Kavya Nair', company: 'Solis EdTech', email: 'kavya@solised-demo.example', phone: '+91 98950 31284', source: 'SMS', status: 'Contacted', priority: 'Medium', agent: 'Neha Verma', lastActivity: '2 days ago', score: 68, value: 19000, title: 'Growth Manager', city: 'Kochi', industry: 'EdTech', followUpDue: 'Dec 25, 3:00 PM', utm: 'sms / promo / year-end' },
      { id: 'LD-1008', name: 'Manish Gupta', company: 'Orion Cloud Labs', email: 'm.gupta@orionlabs-demo.example', phone: '+91 98711 66402', source: 'Search Ads', status: 'New', priority: 'Hot', agent: 'Divya Joseph', lastActivity: '35 mins ago', score: 85, value: 41000, title: 'CTO', city: 'Noida', industry: 'SaaS', followUpDue: 'Today, 3:45 PM', utm: 'google / cpc / platform-v2' },
      { id: 'LD-1009', name: 'Sneha Kulkarni', company: 'Harbor Logistics', email: 'sneha.k@harbor-demo.example', phone: '+91 98500 78123', source: 'Referral', status: 'Proposal', priority: 'High', agent: 'Karthik Subramanian', lastActivity: '5 hrs ago', score: 84, value: 59500, title: 'Regional Director', city: 'Pune', industry: 'Logistics', followUpDue: 'Tomorrow, 2:00 PM', utm: 'partner / ref-kiran / enterprise' },
      { id: 'LD-1010', name: 'Rahul Verma', company: 'Vanguard Textiles', email: 'r.verma@vanguard-demo.example', phone: '+91 98301 11984', source: 'Call', status: 'Disqualified', priority: 'Low', agent: 'Divya Joseph', lastActivity: '5 days ago', score: 28, value: 9000, title: 'Ops Coordinator', city: 'Kolkata', industry: 'Textiles', followUpDue: 'None', utm: 'outbound / cold-call / q4' },
      { id: 'LD-1011', name: 'Tanvi Joshi', company: 'Horizon Hospitality', email: 'tanvi@horizon-demo.example', phone: '+91 98222 44019', source: 'Email', status: 'Won', priority: 'High', agent: 'Priya Nair', lastActivity: '1 day ago', score: 94, value: 72000, title: 'VP Guest Experience', city: 'Jaipur', industry: 'Hospitality', followUpDue: 'Closed', utm: 'email / drip / winter-exec' },
      { id: 'LD-1012', name: 'Nikhil Menon', company: 'Stratos Telecom', email: 'nikhil.m@stratos-demo.example', phone: '+91 98450 22910', source: 'Social', status: 'New', priority: 'Medium', agent: 'Vikram Menon', lastActivity: '6 hrs ago', score: 63, value: 36500, title: 'Product Lead', city: 'Bengaluru', industry: 'Telecom', followUpDue: 'Dec 26, 1:00 PM', utm: 'linkedin / organic / case-study' },
    ],
    campaigns: [
      { id: 'CMP-201', name: 'Q4 Cloud Summit Outreach', objective: 'Event Registrations', channel: 'Email', status: 'Active', budget: 45000, spent: 40950, leads: 412, conversions: 68, roi: '4.2x', start: 'Oct 15, 2026', end: 'Dec 31, 2026', accent: '#2563eb' },
      { id: 'CMP-202', name: 'Enterprise SaaS Search Capture', objective: 'Demo Bookings', channel: 'Search Ads', status: 'Active', budget: 60000, spent: 42600, leads: 528, conversions: 91, roi: '5.1x', start: 'Nov 01, 2026', end: 'Jan 31, 2027', accent: '#8b5cf6' },
      { id: 'CMP-203', name: 'WhatsApp Renewal Nurture', objective: 'Account Expansion', channel: 'WhatsApp', status: 'Active', budget: 18000, spent: 11880, leads: 294, conversions: 52, roi: '6.4x', start: 'Nov 10, 2026', end: 'Dec 30, 2026', accent: '#10b981' },
      { id: 'CMP-204', name: 'Year-End SMS Flash Drive', objective: 'Fast-Track Trials', channel: 'SMS', status: 'Scheduled', budget: 15000, spent: 2250, leads: 64, conversions: 9, roi: '2.1x', start: 'Dec 26, 2026', end: 'Jan 05, 2027', accent: '#f59e0b' },
      { id: 'CMP-205', name: 'APAC Executive Social Series', objective: 'Brand Authority', channel: 'Social', status: 'Active', budget: 32000, spent: 27840, leads: 341, conversions: 44, roi: '3.6x', start: 'Oct 01, 2026', end: 'Dec 28, 2026', accent: '#ec4899' },
      { id: 'CMP-206', name: 'Partner Referral Accelerator', objective: 'Channel Leads', channel: 'Referral', status: 'Completed', budget: 25000, spent: 23750, leads: 189, conversions: 47, roi: '7.0x', start: 'Aug 01, 2026', end: 'Nov 30, 2026', accent: '#0d9488' },
    ],
    journeys: [
      {
        id: 'JRN-301', name: 'Enterprise Demo Follow-Up Flow', status: 'Active', enrolled: 1248, active: 312, completed: 936, completionRate: 75,
        steps: [
          { id: 's1', type: 'start', title: 'Trigger: Lead Created (Search / Form)', detail: 'Segment: Enterprise & Mid-Market' },
          { id: 's2', type: 'action', title: 'Send Welcome Email', detail: 'Template: Executive Welcome v2' },
          { id: 's3', type: 'delay', title: 'Wait 2 Business Days', detail: 'Skip weekends & holidays' },
          { id: 's4', type: 'condition', title: 'Email Opened?', detail: 'Yes → Assign Call | No → WhatsApp Nudge' },
          { id: 's5', type: 'action', title: 'Queue Call with Agent', detail: 'Priority: High · SLA 4 hours' },
          { id: 's6', type: 'end', title: 'Exit Journey', detail: 'Tag lead as Nurture-Complete' },
        ],
      },
      {
        id: 'JRN-302', name: 'Inactive Lead Re-Engagement', status: 'Active', enrolled: 842, active: 194, completed: 648, completionRate: 77,
        steps: [
          { id: 'r1', type: 'start', title: 'Trigger: No Activity for 30 Days', detail: 'Exclude Won & Disqualified' },
          { id: 'r2', type: 'action', title: 'Send Case Study SMS', detail: 'Template: ROI Highlight SMS' },
          { id: 'r3', type: 'delay', title: 'Wait 4 Days', detail: 'Standard pacing' },
          { id: 'r4', type: 'end', title: 'Exit Journey', detail: 'Log engagement summary' },
        ],
      },
      {
        id: 'JRN-303', name: 'Partner Referral Onboarding', status: 'Draft', enrolled: 156, active: 42, completed: 114, completionRate: 73,
        steps: [
          { id: 'p1', type: 'start', title: 'Trigger: Partner Approved', detail: 'Portal webhook simulation' },
          { id: 'p2', type: 'action', title: 'Send Referral Kit Email', detail: 'Includes unique attribution link' },
          { id: 'p3', type: 'end', title: 'Exit Journey', detail: 'Move to Active Partners' },
        ],
      },
      {
        id: 'JRN-304', name: 'Post-Webinar Conversion Sprint', status: 'Paused', enrolled: 615, active: 0, completed: 492, completionRate: 80,
        steps: [
          { id: 'w1', type: 'start', title: 'Trigger: Webinar Attended >= 20m', detail: 'Q4 Cloud Summit' },
          { id: 'w2', type: 'action', title: 'WhatsApp Thank You + Slides', detail: 'Immediate send' },
          { id: 'w3', type: 'delay', title: 'Wait 1 Day', detail: 'Morning send window' },
          { id: 'w4', type: 'action', title: 'Book Discovery Call CTA', detail: 'Email follow-up' },
          { id: 'w5', type: 'end', title: 'Exit Journey', detail: 'Complete sprint' },
        ],
      },
    ],
    journeyEnrollments: Array.from({ length: 18 }, (_, i) => ({
      id: `ENR-${401 + i}`,
      lead: ['Meera Krishnan', 'Rohan Deshmukh', 'Ananya Iyer', 'Arjun Patel', 'Manish Gupta', 'Sneha Kulkarni'][i % 6],
      journey: ['Enterprise Demo Follow-Up Flow', 'Inactive Lead Re-Engagement', 'Post-Webinar Conversion Sprint'][i % 3],
      step: ['Welcome Email', 'Delay 2 Days', 'Condition Check', 'Call Queued', 'Completed'][i % 5],
      status: i % 5 === 4 ? 'Completed' : i % 4 === 0 ? 'Waiting' : 'In Progress',
      enrolledAt: `Dec ${Math.max(1, 22 - i)}, 2026`,
    })),
    callQueue: [
      { id: 'CL-501', leadId: 'LD-1001', name: 'Meera Krishnan', company: 'Northstar Logistics', phone: '+91 98401 11204', purpose: 'Enterprise Pricing Walkthrough', priority: 'Hot', scheduled: '2:30 PM Today', context: 'Requested custom SLA pricing after opening Cloud Summit deck 3 times.', status: 'Queued' },
      { id: 'CL-502', leadId: 'LD-1002', name: 'Rohan Deshmukh', company: 'BluePeak FinTech', phone: '+91 98200 44810', purpose: 'Proposal Review Call', priority: 'Hot', scheduled: '4:00 PM Today', context: 'Referred by Arun Partners. CFO joining for final ROI review.', status: 'Queued' },
      { id: 'CL-503', leadId: 'LD-1006', name: 'Arjun Patel', company: 'Crestline Energy', phone: '+91 98250 90876', purpose: 'Technical Security Q&A', priority: 'High', scheduled: '5:15 PM Today', context: 'Wants confirmation on SOC2 controls and SSO integration timeline.', status: 'Queued' },
      { id: 'CL-504', leadId: 'LD-1008', name: 'Manish Gupta', company: 'Orion Cloud Labs', phone: '+91 98711 66402', purpose: 'Discovery Qualification', priority: 'Hot', scheduled: '10:30 AM Tomorrow', context: 'Inbound Search Ads lead comparing two marketing orchestration vendors.', status: 'Queued' },
    ],
    callHistory: [
      { id: 'CH-101', name: 'Divya Sharma', company: 'Lumen Retail Group', phone: '+91 98111 23409', duration: '08:42', outcome: 'Converted', date: 'Dec 21, 2026', note: 'Signed annual enterprise agreement.' },
      { id: 'CH-102', name: 'Kavya Nair', company: 'Solis EdTech', phone: '+91 98950 31284', duration: '04:15', outcome: 'Follow-up', date: 'Dec 20, 2026', note: 'Requested WhatsApp brochure and demo recording.' },
      { id: 'CH-103', name: 'Rahul Verma', company: 'Vanguard Textiles', phone: '+91 98301 11984', duration: '01:58', outcome: 'No Fit', date: 'Dec 18, 2026', note: 'Timeline deferred to FY2028.' },
      { id: 'CH-104', name: 'Tanvi Joshi', company: 'Horizon Hospitality', phone: '+91 98222 44019', duration: '11:06', outcome: 'Converted', date: 'Dec 17, 2026', note: 'Completed onboarding handoff.' },
    ],
    referrers: [
      { id: 'REF-1', name: 'Arun Consulting Partners', tier: 'Platinum', leads: 64, converted: 21, rate: '32.8%', earned: '$14,800', pending: '$1,500' },
      { id: 'REF-2', name: 'Kiran Digital Guild', tier: 'Gold', leads: 48, converted: 14, rate: '29.2%', earned: '$9,600', pending: '$800' },
      { id: 'REF-3', name: 'NexGen Advisory', tier: 'Gold', leads: 39, converted: 10, rate: '25.6%', earned: '$7,200', pending: '$0' },
      { id: 'REF-4', name: 'Priyanka Growth Studio', tier: 'Silver', leads: 27, converted: 7, rate: '25.9%', earned: '$4,900', pending: '$450' },
      { id: 'REF-5', name: 'CloudBridge Advisors', tier: 'Silver', leads: 22, converted: 5, rate: '22.7%', earned: '$3,100', pending: '$0' },
    ],
    rewards: [
      { id: 'RW-701', partner: 'Arun Consulting Partners', lead: 'Rohan Deshmukh', amount: '$900', date: 'Dec 22, 2026', status: 'Pending' },
      { id: 'RW-702', partner: 'Kiran Digital Guild', lead: 'Sneha Kulkarni', amount: '$800', date: 'Dec 21, 2026', status: 'Pending' },
      { id: 'RW-703', partner: 'Arun Consulting Partners', lead: 'Horizon Hospitality', amount: '$600', date: 'Dec 14, 2026', status: 'Approved' },
      { id: 'RW-704', partner: 'Priyanka Growth Studio', lead: 'Lumen Retail Group', amount: '$450', date: 'Dec 08, 2026', status: 'Paid' },
      { id: 'RW-705', partner: 'CloudBridge Advisors', lead: 'Vanguard Textiles', amount: '$300', date: 'Dec 02, 2026', status: 'Rejected' },
    ],
    agents: [
      { id: 'AG-1', name: 'Priya Nair', role: 'Senior Enterprise AE', region: 'Bengaluru South', status: 'online', leads: 38, capacity: 45, convRate: '28.4%', revenue: '$284K', avatarCls: 'navy' },
      { id: 'AG-2', name: 'Vikram Menon', role: 'Growth Specialist', region: 'Mumbai West', status: 'busy', leads: 41, capacity: 45, convRate: '24.1%', revenue: '$216K', avatarCls: 'purple' },
      { id: 'AG-3', name: 'Neha Verma', role: 'Outbound Strategist', region: 'Chennai Central', status: 'online', leads: 29, capacity: 40, convRate: '21.8%', revenue: '$148K', avatarCls: 'teal' },
      { id: 'AG-4', name: 'Karthik Subramanian', role: 'Partner Account Lead', region: 'Hyderabad HITEC', status: 'online', leads: 24, capacity: 35, convRate: '26.5%', revenue: '$172K', avatarCls: 'orange' },
      { id: 'AG-5', name: 'Divya Joseph', role: 'Inbound SDR Lead', region: 'Delhi NCR', status: 'away', leads: 33, capacity: 45, convRate: '19.7%', revenue: '$129K', avatarCls: 'pink' },
      { id: 'AG-6', name: 'Aarav Rajan', role: 'VP Marketing Ops', region: 'Pan-India HQ', status: 'online', leads: 18, capacity: 30, convRate: '31.2%', revenue: '$195K', avatarCls: '' },
    ],
    channels: [
      { id: 'GW-1', type: 'SMS', name: 'Primary Transactional SMS', provider: 'Twilio Messaging (Mock)', status: 'Connected', lastVerified: '2 hrs ago', usage: '18,420 / 25,000 msgs', region: 'ap-south-1' },
      { id: 'GW-2', type: 'WhatsApp', name: 'WhatsApp Business Cloud', provider: 'Meta Cloud API (Mock)', status: 'Connected', lastVerified: '45 mins ago', usage: '9,140 / 15,000 convs', region: 'global' },
      { id: 'GW-3', type: 'Voice', name: 'Enterprise Outbound Voice', provider: 'Exotel SIP Trunk (Mock)', status: 'Connected', lastVerified: '1 hr ago', usage: '1,240 / 2,000 mins', region: 'in-mum' },
      { id: 'GW-4', type: 'SMS', name: 'Backup Promotional SMS', provider: 'MessageBird (Mock)', status: 'Warning', lastVerified: '3 days ago', usage: '4,890 / 5,000 msgs', region: 'eu-central-1' },
      { id: 'GW-5', type: 'WhatsApp', name: 'Regional Support Desk WA', provider: 'Gupshup BSP (Mock)', status: 'Disabled', lastVerified: '12 days ago', usage: '0 / 10,000 convs', region: 'ap-south-1' },
      { id: 'GW-6', type: 'Voice', name: 'IVR Callback Bridge', provider: 'Knowlarity (Mock)', status: 'Connected', lastVerified: '30 mins ago', usage: '680 / 1,500 mins', region: 'in-del' },
    ],
    outreachTemplates: [
      { id: 'OT-1', name: 'Quick Demo Follow-Up', channel: 'WhatsApp', category: 'Follow-Up', updated: '2 days ago', title: 'Thanks for connecting!', body: 'Hi {{first_name}},\n\nGreat speaking with you about {{company}}. As promised, here is your interactive demo link and rollout checklist.\n\nReply YES to lock in Thursday at 3:00 PM with our solutions team.' },
      { id: 'OT-2', name: 'Year-End Offer Alert', channel: 'SMS', category: 'Promotion', updated: '5 days ago', title: 'Year-End Enterprise Offer', body: 'Orbytes Global: Lock 2026 pricing for {{company}} before Dec 31 and receive 2 bonus onboarding workshops. Reply INFO or visit your link.' },
      { id: 'OT-3', name: 'Post-Call Summary Card', channel: 'WhatsApp', category: 'Sales', updated: '1 week ago', title: 'Call Recap & Next Steps', body: 'Hello {{first_name}},\n\nThank you for your time today. Key takeaways:\n• Multi-channel lead routing enabled\n• Custom SLA target under 4 hours\n• Pilot kickoff window: Jan 2027' },
      { id: 'OT-4', name: 'Webinar Reminder 1Hr', channel: 'SMS', category: 'Event', updated: '3 days ago', title: 'Starting in 1 Hour', body: 'Reminder: Q4 Cloud Summit starts in 60 minutes! Join live using your registered calendar link. Need help? Reply HELP.' },
    ],
    emailTemplates: [
      { id: 'ET-1', name: 'Executive Welcome v2', category: 'Onboarding', updated: '1 day ago', subject: 'Welcome to Manage My Marketing — Let’s accelerate {{company}}', preheader: 'Your unified marketing workspace is ready to explore.', headline: 'Welcome aboard, {{first_name}}', body: 'Thank you for exploring Manage My Marketing by Orbytes Global Solutions. Teams using our unified lead, campaign, and journey workspace shorten response times by up to 42%.\n\nYour dedicated strategist is ready to walk through a tailored rollout plan for {{company}}.', ctaText: 'Schedule Your Strategy Demo', ctaUrl: '#demo' },
      { id: 'ET-2', name: 'Q4 Cloud Summit Invite', category: 'Event', updated: '4 days ago', subject: 'You’re invited: Q4 Cloud Summit Executive Briefing', preheader: 'Reserve your seat for live workflow benchmarks.', headline: 'Build higher-converting campaigns in 2027', body: 'Join marketing operations leaders across APAC for a 45-minute live briefing covering attribution clarity, automated lead journeys, and omnichannel orchestration.\n\nSeats are limited to ensure interactive Q&A.', ctaText: 'Reserve My Seat', ctaUrl: '#register' },
      { id: 'ET-3', name: 'ROI Case Study Digest', category: 'Nurture', updated: '1 week ago', subject: 'How Lumen Retail scaled qualified pipeline by 3.4x', preheader: 'Real operational takeaways from a multi-region launch.', headline: 'From scattered spreadsheets to one growth engine', body: 'When Lumen Retail consolidated SMS, WhatsApp, email, and call queues into a single workspace, conversion rates jumped from 14% to 28% within one quarter.\n\nRead the full breakdown and benchmark your funnel.', ctaText: 'Read Full Case Study', ctaUrl: '#case-study' },
    ],
  };

  /* ------------------------------------------------------------------------
     4. UTILITIES & SHARED HELPERS
     ------------------------------------------------------------------------ */
  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const statusBadge = (status) => {
    const map = {
      Qualified: 'badge-primary',
      Proposal: 'badge-purple',
      Contacted: 'badge-info',
      New: 'badge-teal',
      Won: 'badge-success',
      Disqualified: 'badge-danger',
      Active: 'badge-success',
      Scheduled: 'badge-info',
      Completed: 'badge-neutral',
      Draft: 'badge-neutral',
      Paused: 'badge-warning',
      Connected: 'badge-success',
      Warning: 'badge-warning',
      Disabled: 'badge-danger',
      Pending: 'badge-warning',
      Approved: 'badge-info',
      Paid: 'badge-success',
      Rejected: 'badge-danger',
      Queued: 'badge-primary',
      Converted: 'badge-success',
      'Follow-up': 'badge-info',
      'No Fit': 'badge-neutral',
      Waiting: 'badge-warning',
      'In Progress': 'badge-primary',
      Hot: 'badge-orange',
      High: 'badge-danger',
      Medium: 'badge-warning',
      Low: 'badge-neutral',
    };
    return `<span class="badge ${map[status] || 'badge-neutral'}">${esc(status)}</span>`;
  };

  const kpiCard = ({ label, value, delta, deltaDir = 'up', iconName = 'trend', color = 'blue', sub = 'vs last period' }) => `
    <div class="kpi-card">
      <div class="kpi-top">
        <span class="kpi-label">${esc(label)}</span>
        <span class="kpi-icon ${color}">${icon(iconName)}</span>
      </div>
      <div class="kpi-value">${esc(value)}</div>
      <div class="kpi-meta">
        <span class="${deltaDir === 'up' ? 'kpi-delta-up' : deltaDir === 'down' ? 'kpi-delta-down' : 'kpi-delta-muted'}">${esc(delta)}</span>
        <span class="kpi-delta-muted">${esc(sub)}</span>
      </div>
    </div>`;

  const formatTimer = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const toast = (title, msg = '', type = 'info') => {
    const wrap = document.getElementById('toastContainer');
    const el = document.createElement('div');
    const ico = type === 'success' ? 'check-circ' : type === 'error' ? 'x-circ' : type === 'warning' ? 'alert' : 'info';
    el.className = `toast ${type}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <span class="toast-icon">${icon(ico)}</span>
      <div class="toast-content">
        <div class="toast-title">${esc(title)}</div>
        ${msg ? `<div class="toast-msg">${esc(msg)}</div>` : ''}
      </div>
      <button type="button" class="toast-close" aria-label="Dismiss notification">${icon('close')}</button>`;
    el.querySelector('.toast-close').addEventListener('click', () => el.remove());
    wrap.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 4200);
  };

  const exportCsvSim = (filename, headers, rows) => {
    const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (_) { /* Fallback simulation */ }
    toast('Export completed', `${rows.length} records exported to ${filename}.`, 'success');
  };

  /* ------------------------------------------------------------------------
     5. THEME MANAGEMENT (localStorage["opz_user_theme"])
     ------------------------------------------------------------------------ */
  const THEME_KEY = 'opz_user_theme';
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(pref) {
    const mode = pref || localStorage.getItem(THEME_KEY) || 'light';
    localStorage.setItem(THEME_KEY, mode);
    const resolved = mode === 'system' ? (mediaDark.matches ? 'dark' : 'light') : mode;
    document.documentElement.classList.remove('theme-lite', 'theme-rich');
    document.documentElement.classList.add(resolved === 'dark' ? 'theme-rich' : 'theme-lite');
    document.querySelectorAll('.theme-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === mode);
      btn.setAttribute('aria-pressed', String(btn.dataset.theme === mode));
    });
  }

  mediaDark.addEventListener('change', () => {
    if ((localStorage.getItem(THEME_KEY) || 'light') === 'system') applyTheme('system');
  });

  /* ------------------------------------------------------------------------
     6. MODAL & DRAWER CONTROLLER (ESC, scrim click, focus return)
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function openModal({ title, subtitle = '', bodyHtml, footerHtml = '', size = '' }) {
    lastFocusedEl = document.activeElement;
    const scrim = document.getElementById('modalScrim');
    const box = document.getElementById('modalBox');
    box.className = `modal ${size}`;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalSubtitle').textContent = subtitle;
    const body = document.getElementById('modalBody');
    body.className = size === 'modal-xl' ? 'modal-body no-pad' : 'modal-body';
    body.innerHTML = bodyHtml;
    document.getElementById('modalFooter').innerHTML = footerHtml;
    scrim.classList.add('open');
    scrim.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overlay-open');
    setTimeout(() => document.getElementById('modalCloseBtn').focus(), 20);
  }

  function closeModal() {
    const scrim = document.getElementById('modalScrim');
    if (!scrim.classList.contains('open')) return;
    scrim.classList.remove('open');
    scrim.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('drawerScrim').classList.contains('open')) {
      document.body.classList.remove('overlay-open');
    }
    if (lastFocusedEl && lastFocusedEl.focus) lastFocusedEl.focus();
  }

  function openDrawer({ title, subtitle = '', bodyHtml, footerHtml = '', wide = false }) {
    lastFocusedEl = document.activeElement;
    const scrim = document.getElementById('drawerScrim');
    const box = document.getElementById('drawerBox');
    box.className = `drawer ${wide ? 'drawer-wide' : ''}`;
    document.getElementById('drawerTitle').textContent = title;
    document.getElementById('drawerSubtitle').textContent = subtitle;
    document.getElementById('drawerBody').innerHTML = bodyHtml;
    document.getElementById('drawerFooter').innerHTML = footerHtml;
    scrim.classList.add('open');
    scrim.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overlay-open');
    setTimeout(() => document.getElementById('drawerCloseBtn').focus(), 20);
  }

  function closeDrawer() {
    const scrim = document.getElementById('drawerScrim');
    if (!scrim.classList.contains('open')) return;
    scrim.classList.remove('open');
    scrim.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('modalScrim').classList.contains('open')) {
      document.body.classList.remove('overlay-open');
    }
    if (lastFocusedEl && lastFocusedEl.focus) lastFocusedEl.focus();
  }

  /* ------------------------------------------------------------------------
     7. SIDEBAR & BREADCRUMBS
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const counts = {
      leadsCount: mockData.leads.length,
      activeCampaigns: mockData.campaigns.filter((c) => c.status === 'Active').length,
      queueCount: mockData.callQueue.length,
    };
    const nav = document.getElementById('sidebarNav');
    nav.innerHTML = NAV_GROUPS.map((g) => `
      <div class="nav-group">
        <div class="nav-group-label">${esc(g.label)}</div>
        <ul class="nav-list">
          ${g.items.map((it) => {
            const isActive = state.route === it.route ||
              (it.route === '#/leads' && state.route === '#/leads/detail') ||
              (it.route === '#/campaigns' && state.route === '#/campaigns/detail');
            return `
              <li>
                <a href="${it.route}" class="nav-link ${isActive ? 'active' : ''}" data-tooltip="${esc(it.label)}" ${isActive ? 'aria-current="page"' : ''}>
                  ${icon(it.icon)}
                  <span class="nav-label">${esc(it.label)}</span>
                  ${it.badgeKey ? `<span class="nav-badge">${counts[it.badgeKey]}</span>` : ''}
                </a>
              </li>`;
          }).join('')}
        </ul>
      </div>`).join('');
  }

  function renderBreadcrumbs() {
    const map = {
      '#/dashboard': [['Dashboard']],
      '#/leads': [['Operations'], ['Leads']],
      '#/leads/detail': [['Operations'], ['Leads', '#/leads'], ['Lead Detail']],
      '#/campaigns': [['Operations'], ['Campaigns']],
      '#/campaigns/detail': [['Operations'], ['Campaigns', '#/campaigns'], ['Campaign Detail']],
      '#/journeys': [['Operations'], ['Journeys & Flow Builder']],
      '#/call-queue': [['Operations'], ['Call Queue & Dialer']],
      '#/referrers': [['Growth Network'], ['Referrers & Rewards']],
      '#/agent-profile': [['Growth Network'], ['Marketing Agents']],
      '#/field-operations': [['Growth Network'], ['Field Operations']],
      '#/channel-connections': [['Communication'], ['Channel Connections']],
      '#/outreach-templates': [['Communication'], ['Outreach Templates']],
      '#/email-templates': [['Communication'], ['Email Templates']],
    };
    const trail = map[state.route] || [['Dashboard']];
    document.getElementById('breadcrumbs').innerHTML =
      `<a href="#/dashboard">Home</a>` +
      trail.map(([label, href], idx) =>
        `<span class="crumb-sep">/</span>` +
        (idx === trail.length - 1 || !href
          ? `<span class="crumb-current">${esc(label)}</span>`
          : `<a href="${href}">${esc(label)}</a>`)
      ).join('');
  }

  /* ------------------------------------------------------------------------
     8. ROUTE 01 — MARKETING DASHBOARD
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const mult = state.dashboardRange === '7d' ? 0.28 : state.dashboardRange === '90d' ? 2.75 : 1;
    const totalLeads = Math.round(1828 * mult);
    const qualified = Math.round(642 * mult);
    const revenue = Math.round(412000 * mult);
    const pts = state.dashboardRange === '7d'
      ? [38, 52, 49, 64, 71, 68, 84]
      : state.dashboardRange === '90d'
        ? [120, 165, 198, 224, 240, 290, 315]
        : [42, 58, 54, 72, 66, 88, 96];
    const maxP = Math.max(...pts) * 1.15;
    const labels = state.dashboardRange === '7d'
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : state.dashboardRange === '90d'
        ? ['W1', 'W3', 'W5', 'W7', 'W9', 'W11', 'W13']
        : ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'Now'];
    const svgW = 580, svgH = 210, padL = 36, padR = 16, padT = 16, padB = 28;
    const coords = pts.map((v, i) => {
      const x = padL + (i * (svgW - padL - padR)) / (pts.length - 1);
      const y = padT + (1 - v / maxP) * (svgH - padT - padB);
      return [x, y, v];
    });
    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${svgH - padB} L${coords[0][0].toFixed(1)},${svgH - padB} Z`;

    return `
      <section class="dash-welcome">
        <div>
          <h1 class="dash-welcome-title">Welcome back, Aarav Rajan</h1>
          <p class="dash-welcome-sub">Here is your unified marketing intelligence snapshot across leads, campaigns, journeys, and outbound operations.</p>
        </div>
        <div class="dash-welcome-actions">
          <div class="segmented" role="group" aria-label="Dashboard date range">
            ${['7d', '30d', '90d'].map((r) => `<button type="button" class="seg-btn ${state.dashboardRange === r ? 'active' : ''}" data-action="set-dash-range" data-range="${r}">${r}</button>`).join('')}
          </div>
          <button type="button" class="btn btn-secondary" data-action="open-user-metrics">${icon('trend')} My Metrics</button>
        </div>
      </section>

      <div class="kpi-grid-5">
        ${kpiCard({ label: 'Total Leads', value: totalLeads.toLocaleString(), delta: '+18.4%', iconName: 'leads', color: 'blue' })}
        ${kpiCard({ label: 'Qualified Leads', value: qualified.toLocaleString(), delta: '+12.1%', iconName: 'check-circ', color: 'teal' })}
        ${kpiCard({ label: 'Active Campaigns', value: String(mockData.campaigns.filter((c) => c.status === 'Active').length), delta: '+2 active', iconName: 'campaigns', color: 'purple' })}
        ${kpiCard({ label: 'Conversion Rate', value: state.dashboardRange === '7d' ? '26.4%' : state.dashboardRange === '90d' ? '23.8%' : '25.1%', delta: '+3.2 pts', iconName: 'target', color: 'amber' })}
        ${kpiCard({ label: 'Marketing Revenue', value: `$${revenue.toLocaleString()}`, delta: '+21.7%', iconName: 'dollar', color: 'green' })}
      </div>

      <div class="grid-12">
        <div class="card col-8">
          <div class="card-header">
            <div>
              <h2 class="card-title">Lead Acquisition Trend</h2>
              <p class="card-subtitle">Captured leads across inbound &amp; outbound channels (${state.dashboardRange})</p>
            </div>
            <span class="badge badge-primary no-dot">Live Mock</span>
          </div>
          <div class="card-body">
            <div class="chart-container">
              <svg viewBox="0 0 ${svgW} ${svgH}" class="chart-svg" role="img" aria-label="Lead acquisition line chart">
                <defs>
                  <linearGradient id="leadAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#2563eb" stop-opacity="0.28" />
                    <stop offset="100%" stop-color="#2563eb" stop-opacity="0.01" />
                  </linearGradient>
                </defs>
                ${[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const y = padT + t * (svgH - padT - padB);
                  const val = Math.round(maxP * (1 - t));
                  return `<line x1="${padL}" y1="${y}" x2="${svgW - padR}" y2="${y}" stroke="var(--mmo-border-subtle)" stroke-dasharray="4 4" /><text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--mmo-text-muted)">${val}</text>`;
                }).join('')}
                <path d="${areaPath}" fill="url(#leadAreaGrad)" />
                <path d="${linePath}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                ${coords.map(([x, y, v], i) => `
                  <circle cx="${x}" cy="${y}" r="4.5" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"><title>${labels[i]}: ${v} leads</title></circle>
                  <text x="${x}" y="${svgH - 8}" text-anchor="middle" font-size="11" fill="var(--mmo-text-muted)">${labels[i]}</text>`).join('')}
              </svg>
            </div>
          </div>
        </div>

        <div class="card col-4">
          <div class="card-header">
            <div>
              <h2 class="card-title">Conversion Funnel</h2>
              <p class="card-subtitle">Stage-to-stage progression</p>
            </div>
          </div>
          <div class="card-body">
            <div class="funnel-list">
              ${[
                { label: 'Captured Leads', val: totalLeads, pct: 100, color: '#0b1b3d' },
                { label: 'Contacted', val: Math.round(totalLeads * 0.72), pct: 72, color: '#2563eb' },
                { label: 'Qualified', val: qualified, pct: 52, color: '#3f7eff' },
                { label: 'Proposal Sent', val: Math.round(qualified * 0.48), pct: 34, color: '#8b5cf6' },
                { label: 'Closed Won', val: Math.round(qualified * 0.28), pct: 22, color: '#10b981' },
              ].map((s) => `
                <div class="funnel-row">
                  <div class="funnel-meta">
                    <span class="funnel-label">${s.label}</span>
                    <span class="funnel-val">${s.val.toLocaleString()}</span>
                  </div>
                  <div class="funnel-bar-bg">
                    <div class="funnel-bar-fill" style="width:${s.pct}%;background:${s.color};">${s.pct}%</div>
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="card col-5">
          <div class="card-header">
            <div>
              <h2 class="card-title">Channel Performance</h2>
              <p class="card-subtitle">Lead share by acquisition channel</p>
            </div>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;align-items:center;">
            <svg viewBox="0 0 220 180" style="max-width:210px;width:100%;" role="img" aria-label="Channel share donut chart">
              <circle cx="110" cy="90" r="62" fill="none" stroke="#2563eb" stroke-width="22" stroke-dasharray="117 390" stroke-dashoffset="0" transform="rotate(-90 110 90)" />
              <circle cx="110" cy="90" r="62" fill="none" stroke="#8b5cf6" stroke-width="22" stroke-dasharray="86 390" stroke-dashoffset="-117" transform="rotate(-90 110 90)" />
              <circle cx="110" cy="90" r="62" fill="none" stroke="#10b981" stroke-width="22" stroke-dasharray="70 390" stroke-dashoffset="-203" transform="rotate(-90 110 90)" />
              <circle cx="110" cy="90" r="62" fill="none" stroke="#f59e0b" stroke-width="22" stroke-dasharray="62 390" stroke-dashoffset="-273" transform="rotate(-90 110 90)" />
              <circle cx="110" cy="90" r="62" fill="none" stroke="#ec4899" stroke-width="22" stroke-dasharray="55 390" stroke-dashoffset="-335" transform="rotate(-90 110 90)" />
              <text x="110" y="86" text-anchor="middle" font-size="22" font-weight="700" fill="var(--mmo-text)">${totalLeads.toLocaleString()}</text>
              <text x="110" y="104" text-anchor="middle" font-size="11" fill="var(--mmo-text-muted)">Total Leads</text>
            </svg>
            <div class="chart-legend" style="justify-content:center;">
              <span class="legend-item"><span class="legend-dot" style="background:#2563eb;"></span>Email 30%</span>
              <span class="legend-item"><span class="legend-dot" style="background:#8b5cf6;"></span>Search 22%</span>
              <span class="legend-item"><span class="legend-dot" style="background:#10b981;"></span>WhatsApp 18%</span>
              <span class="legend-item"><span class="legend-dot" style="background:#f59e0b;"></span>Referral 16%</span>
              <span class="legend-item"><span class="legend-dot" style="background:#ec4899;"></span>Social 14%</span>
            </div>
          </div>
        </div>

        <div class="card col-7">
          <div class="card-header">
            <div>
              <h2 class="card-title">Top-Performing Campaigns</h2>
              <p class="card-subtitle">Ranked by ROI and conversion output</p>
            </div>
            <a href="#/campaigns" class="btn btn-ghost btn-sm">View all</a>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead>
                <tr><th>Campaign</th><th>Channel</th><th>Leads</th><th>Conv.</th><th>ROI</th><th>Status</th></tr>
              </thead>
              <tbody>
                ${mockData.campaigns.slice(0, 4).map((c) => `
                  <tr>
                    <td><a href="#/campaigns/detail" data-action="open-campaign" data-id="${c.id}" class="cell-primary">${esc(c.name)}</a></td>
                    <td>${esc(c.channel)}</td>
                    <td>${c.leads}</td>
                    <td>${c.conversions}</td>
                    <td><strong>${esc(c.roi)}</strong></td>
                    <td>${statusBadge(c.status)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card col-6">
          <div class="card-header">
            <h2 class="card-title">Recent Activity Feed</h2>
          </div>
          <div class="card-body">
            <div class="feed-list">
              ${[
                { ico: 'leads', color: 'blue', txt: '<strong>Manish Gupta</strong> (Orion Cloud Labs) entered via Search Ads.', time: '35 mins ago' },
                { ico: 'campaigns', color: 'amber', txt: '<strong>Q4 Cloud Summit Outreach</strong> crossed 90% budget utilization.', time: '2 hrs ago' },
                { ico: 'check-circ', color: 'green', txt: '<strong>Divya Sharma</strong> deal closed won ($85,000 ARR).', time: '2 days ago' },
                { ico: 'referrers', color: 'purple', txt: '<strong>Arun Consulting Partners</strong> submitted a new referral reward request.', time: '3 days ago' },
              ].map((f) => `
                <div class="feed-item">
                  <span class="feed-icon kpi-icon ${f.color}">${icon(f.ico)}</span>
                  <div class="feed-body">
                    <div class="feed-text">${f.txt}</div>
                    <div class="feed-time">${f.time}</div>
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="card col-6">
          <div class="card-header">
            <h2 class="card-title">Upcoming Follow-Ups</h2>
            <a href="#/call-queue" class="btn btn-ghost btn-sm">Open Dialer</a>
          </div>
          <div class="card-body">
            ${mockData.callQueue.slice(0, 3).map((q) => `
              <div class="followup-item">
                <div>
                  <div class="cell-primary">${esc(q.name)} <span style="font-weight:400;color:var(--mmo-text-muted);">· ${esc(q.company)}</span></div>
                  <div class="cell-sub">${esc(q.purpose)} · ${esc(q.scheduled)}</div>
                </div>
                <button type="button" class="btn btn-soft btn-sm" data-action="quick-call" data-id="${q.id}">${icon('ch-call')} Call</button>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     9. ROUTE 02 — LEADS WORKSPACE
     ------------------------------------------------------------------------ */
  function getFilteredLeads() {
    const q = state.leadSearch.trim().toLowerCase();
    const list = mockData.leads.filter((l) => {
      if (state.leadStatusFilter !== 'All' && l.status !== state.leadStatusFilter) return false;
      if (state.leadPriorityFilter !== 'All' && l.priority !== state.leadPriorityFilter) return false;
      if (state.leadAgentFilter !== 'All' && l.agent !== state.leadAgentFilter) return false;
      if (q && !`${l.name} ${l.company} ${l.email} ${l.source}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const f = state.leadSortField;
    list.sort((a, b) => {
      const av = a[f], bv = b[f];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return state.leadSortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }

  function renderLeads() {
    const all = mockData.leads;
    const filtered = getFilteredLeads();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.leadPageSize));
    if (state.leadPage > totalPages) state.leadPage = totalPages;
    const pageRows = filtered.slice((state.leadPage - 1) * state.leadPageSize, state.leadPage * state.leadPageSize);
    const agents = ['All', ...new Set(all.map((l) => l.agent))];
    const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won'];
    const stageColors = { New: '#0d9488', Contacted: '#0284c7', Qualified: '#2563eb', Proposal: '#8b5cf6', Won: '#10b981' };

    const sortTh = (field, label) => {
      const sorted = state.leadSortField === field;
      const ind = sorted ? (state.leadSortDir === 'asc' ? '↑' : '↓') : '↕';
      return `<th class="sortable ${sorted ? 'sorted' : ''}" data-action="sort-leads" data-field="${field}">${label}<span class="sort-ind">${ind}</span></th>`;
    };

    let viewHtml = '';
    if (state.leadView === 'table' || state.leadView === 'compact') {
      const allChecked = pageRows.length > 0 && pageRows.every((r) => state.selectedLeadIds.has(r.id));
      viewHtml = `
        <div class="card">
          <div class="table-wrap">
            <table class="table ${state.leadView === 'compact' ? 'compact' : ''}">
              <thead>
                <tr>
                  <th style="width:38px;"><input type="checkbox" class="checkbox" id="selectAllLeads" ${allChecked ? 'checked' : ''} aria-label="Select all leads on page" /></th>
                  ${sortTh('name', 'Lead Name')}
                  ${sortTh('company', 'Company')}
                  <th>Email</th>
                  <th>Phone</th>
                  ${sortTh('source', 'Source')}
                  ${sortTh('status', 'Status')}
                  ${sortTh('priority', 'Priority')}
                  <th>Assigned Agent</th>
                  <th>Last Activity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${pageRows.length ? pageRows.map((l) => `
                  <tr class="${state.selectedLeadIds.has(l.id) ? 'selected' : ''}">
                    <td><input type="checkbox" class="checkbox lead-row-check" data-id="${l.id}" ${state.selectedLeadIds.has(l.id) ? 'checked' : ''} aria-label="Select ${esc(l.name)}" /></td>
                    <td><a href="#/leads/detail" data-action="open-lead" data-id="${l.id}" class="cell-primary">${esc(l.name)}</a><div class="cell-sub">${esc(l.id)} · Score ${l.score}</div></td>
                    <td>${esc(l.company)}</td>
                    <td style="font-size:12px;">${esc(l.email)}</td>
                    <td style="white-space:nowrap;font-size:12px;">${esc(l.phone)}</td>
                    <td><span class="badge badge-neutral no-dot">${esc(l.source)}</span></td>
                    <td>${statusBadge(l.status)}</td>
                    <td>${statusBadge(l.priority)}</td>
                    <td>${esc(l.agent)}</td>
                    <td style="white-space:nowrap;color:var(--mmo-text-muted);font-size:12px;">${esc(l.lastActivity)}</td>
                    <td>
                      <div class="row-actions">
                        <button type="button" class="btn btn-ghost btn-sm btn-icon" title="Quick Preview" aria-label="Preview ${esc(l.name)}" data-action="preview-lead" data-id="${l.id}">${icon('eye')}</button>
                        <button type="button" class="btn btn-ghost btn-sm btn-icon" title="Open Detail" aria-label="Open ${esc(l.name)}" data-action="open-lead" data-id="${l.id}">${icon('external')}</button>
                      </div>
                    </td>
                  </tr>`).join('') : `<tr><td colspan="11"><div class="empty-state"><h3>No matching leads</h3><p>Try clearing search or filter selections.</p></div></td></tr>`}
              </tbody>
            </table>
          </div>
          <div class="pagination">
            <span>Showing ${filtered.length ? (state.leadPage - 1) * state.leadPageSize + 1 : 0}–${Math.min(state.leadPage * state.leadPageSize, filtered.length)} of ${filtered.length} leads</span>
            <div class="page-controls">
              <button type="button" class="page-btn" data-action="lead-page" data-page="${state.leadPage - 1}" ${state.leadPage <= 1 ? 'disabled' : ''}>Prev</button>
              ${Array.from({ length: totalPages }, (_, i) => `<button type="button" class="page-btn ${state.leadPage === i + 1 ? 'active' : ''}" data-action="lead-page" data-page="${i + 1}">${i + 1}</button>`).join('')}
              <button type="button" class="page-btn" data-action="lead-page" data-page="${state.leadPage + 1}" ${state.leadPage >= totalPages ? 'disabled' : ''}>Next</button>
            </div>
          </div>
        </div>`;
    } else if (state.leadView === 'kanban') {
      viewHtml = `
        <div class="kanban-board" aria-label="Leads Kanban board">
          ${stages.map((st) => {
            const items = filtered.filter((l) => l.status === st);
            return `
              <div class="kanban-col" data-kanban-status="${st}">
                <div class="kanban-col-head">
                  <span class="kanban-col-title"><span class="kanban-col-dot" style="background:${stageColors[st]};"></span>${st}</span>
                  <span class="badge badge-neutral no-dot">${items.length}</span>
                </div>
                <div class="kanban-col-body">
                  ${items.map((l) => `
                    <article class="kanban-card" draggable="true" data-lead-id="${l.id}">
                      <div class="kanban-card-name">${esc(l.name)}</div>
                      <div class="kanban-card-co">${esc(l.company)}</div>
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        ${statusBadge(l.priority)}
                        <span class="badge badge-neutral no-dot">$${(l.value / 1000).toFixed(1)}K</span>
                      </div>
                      <div class="kanban-card-foot">
                        <span>${esc(l.agent.split(' ')[0])}</span>
                        <button type="button" class="btn btn-ghost btn-sm" style="height:24px;padding:0 6px;font-size:11px;" data-action="preview-lead" data-id="${l.id}">Preview</button>
                      </div>
                    </article>`).join('')}
                  ${items.length === 0 ? `<div style="padding:20px 8px;text-align:center;font-size:12px;color:var(--mmo-text-muted);">Drop lead here</div>` : ''}
                </div>
              </div>`;
          }).join('')}
        </div>`;
    } else {
      viewHtml = `
        <div class="pipeline-stages">
          ${stages.map((st) => {
            const items = filtered.filter((l) => l.status === st);
            const sum = items.reduce((acc, x) => acc + x.value, 0);
            return `
              <div class="pipeline-stage-card">
                <div class="pipeline-stage-head">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <span class="kanban-col-dot" style="background:${stageColors[st]};width:10px;height:10px;"></span>
                    <strong style="font-size:14px;">${st}</strong>
                    <span class="badge badge-neutral no-dot">${items.length} leads</span>
                  </div>
                  <strong class="tabular" style="font-size:14px;color:var(--mmo-ui-primary);">$${sum.toLocaleString()} pipeline</strong>
                </div>
                <div class="pipeline-chips">
                  ${items.map((l) => `<button type="button" class="pipeline-lead-pill" data-action="preview-lead" data-id="${l.id}"><strong>${esc(l.name)}</strong><span style="color:var(--mmo-text-muted);">${esc(l.company)}</span></button>`).join('') || '<span style="font-size:12px;color:var(--mmo-text-muted);">No leads in this stage</span>'}
                </div>
              </div>`;
          }).join('')}
        </div>`;
    }

    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Leads Workspace</h1>
          <p class="page-subtitle">Qualify, prioritize, reassign, and track every inbound and outbound prospect across stages.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" data-action="open-due-followups">${icon('clock')} Due Follow-Ups</button>
          <button type="button" class="btn btn-secondary" data-action="export-leads">${icon('download')} Export CSV</button>
          <button type="button" class="btn btn-primary" data-action="open-add-lead">${icon('plus')} Add Lead</button>
        </div>
      </div>

      <div class="kpi-grid-5">
        ${kpiCard({ label: 'Total Leads', value: String(all.length), delta: '+4 this wk', iconName: 'leads', color: 'blue' })}
        ${kpiCard({ label: 'Hot Priority', value: String(all.filter((l) => l.priority === 'Hot').length), delta: 'High intent', deltaDir: 'muted', iconName: 'hot', color: 'amber' })}
        ${kpiCard({ label: 'Qualified & Proposal', value: String(all.filter((l) => ['Qualified', 'Proposal'].includes(l.status)).length), delta: '+14%', iconName: 'trend', color: 'purple' })}
        ${kpiCard({ label: 'Closed Won', value: String(all.filter((l) => l.status === 'Won').length), delta: '$157K ARR', iconName: 'check-circ', color: 'green' })}
        ${kpiCard({ label: 'Avg. Lead Score', value: String(Math.round(all.reduce((s, l) => s + l.score, 0) / all.length)), delta: '+5 pts', iconName: 'target', color: 'teal' })}
      </div>

      <div class="toolbar">
        <div class="toolbar-group" style="flex:1;min-width:240px;">
          <div class="search-box">
            ${icon('search')}
            <input type="search" id="leadSearchInput" class="input" placeholder="Search name, company, email..." value="${esc(state.leadSearch)}" aria-label="Search leads" />
          </div>
          <select id="leadPrioritySelect" class="select" style="width:auto;" aria-label="Filter by priority">
            ${['All', 'Hot', 'High', 'Medium', 'Low'].map((p) => `<option value="${p}" ${state.leadPriorityFilter === p ? 'selected' : ''}>Priority: ${p}</option>`).join('')}
          </select>
          <select id="leadAgentSelect" class="select" style="width:auto;" aria-label="Filter by agent">
            ${agents.map((a) => `<option value="${a}" ${state.leadAgentFilter === a ? 'selected' : ''}>Agent: ${a}</option>`).join('')}
          </select>
        </div>
        <div class="segmented" role="group" aria-label="Lead view mode">
          ${[
            ['table', 'Table', 'table'],
            ['compact', 'Compact', 'list'],
            ['kanban', 'Kanban', 'kanban'],
            ['pipeline', 'Pipeline', 'trend'],
          ].map(([id, lbl, ico]) => `<button type="button" class="seg-btn ${state.leadView === id ? 'active' : ''}" data-action="set-lead-view" data-view="${id}">${icon(ico)} ${lbl}</button>`).join('')}
        </div>
      </div>

      <div class="chip-group" style="margin-bottom:14px;">
        ${['All', 'New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Disqualified'].map((st) => {
          const cnt = st === 'All' ? all.length : all.filter((l) => l.status === st).length;
          return `<button type="button" class="chip ${state.leadStatusFilter === st ? 'active' : ''}" data-action="set-lead-status" data-status="${st}">${st} <span class="chip-count">${cnt}</span></button>`;
        }).join('')}
      </div>

      ${state.selectedLeadIds.size > 0 ? `
        <div class="bulk-bar">
          <span class="bulk-bar-text">${state.selectedLeadIds.size} lead(s) selected</span>
          <div class="toolbar-group">
            <button type="button" class="btn btn-primary btn-sm" data-action="open-bulk-edit">${icon('edit')} Bulk Edit</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="clear-lead-selection">Clear Selection</button>
          </div>
        </div>` : ''}

      ${viewHtml}`;
  }

  /* ------------------------------------------------------------------------
     10. ROUTE 03 — LEAD DETAIL
     ------------------------------------------------------------------------ */
  function renderLeadDetail() {
    const l = mockData.leads.find((x) => x.id === state.selectedLeadId) || mockData.leads[0];
    const initials = l.name.split(' ').map((n) => n[0]).join('').slice(0, 2);
    let tabContent = '';
    if (state.leadDetailTab === 'profile') {
      tabContent = `
        <div class="grid-12">
          <div class="card col-7">
            <div class="card-header"><h2 class="card-title">Company &amp; Contact Profile</h2></div>
            <div class="card-body">
              <div class="info-grid">
                <div><div class="info-item-label">Full Name</div><div class="info-item-value">${esc(l.name)}</div></div>
                <div><div class="info-item-label">Job Title</div><div class="info-item-value">${esc(l.title)}</div></div>
                <div><div class="info-item-label">Company</div><div class="info-item-value">${esc(l.company)}</div></div>
                <div><div class="info-item-label">Industry</div><div class="info-item-value">${esc(l.industry)}</div></div>
                <div><div class="info-item-label">Email</div><div class="info-item-value">${esc(l.email)}</div></div>
                <div><div class="info-item-label">Phone</div><div class="info-item-value">${esc(l.phone)}</div></div>
                <div><div class="info-item-label">City</div><div class="info-item-value">${esc(l.city)}</div></div>
                <div><div class="info-item-label">Assigned Agent</div><div class="info-item-value">${esc(l.agent)}</div></div>
              </div>
            </div>
          </div>
          <div class="card col-5">
            <div class="card-header"><h2 class="card-title">Lead Readiness Summary</h2></div>
            <div class="card-body" style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <div class="budget-meta"><span>Qualification Score</span><strong>${l.score} / 100</strong></div>
                <div class="progress-track lg"><div class="progress-fill ${l.score >= 80 ? 'success' : l.score >= 55 ? '' : 'warning'}" style="width:${l.score}%;"></div></div>
              </div>
              <div class="banner banner-info" style="margin:0;">
                ${icon('info')}
                <div><div class="banner-title">Next Best Action</div>Call ${esc(l.name)} to confirm deployment timeline and SSO requirements.</div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.leadDetailTab === 'activity') {
      tabContent = `
        <div class="card"><div class="card-body">
          <div class="timeline">
            <div class="timeline-item"><span class="timeline-dot"></span><div class="cell-primary">Opened Executive Proposal Deck</div><div class="cell-sub">Viewed 12 slides for 4m 20s · ${esc(l.lastActivity)}</div></div>
            <div class="timeline-item"><span class="timeline-dot green"></span><div class="cell-primary">Qualification Call Completed</div><div class="cell-sub">Handled by ${esc(l.agent)} · Confirmed budget authority · 3 days ago</div></div>
            <div class="timeline-item"><span class="timeline-dot amber"></span><div class="cell-primary">Enrolled in Enterprise Demo Flow</div><div class="cell-sub">Automated Journey JRN-301 · 5 days ago</div></div>
            <div class="timeline-item"><span class="timeline-dot purple"></span><div class="cell-primary">Lead Captured via ${esc(l.source)}</div><div class="cell-sub">UTM: ${esc(l.utm)} · 1 week ago</div></div>
          </div>
        </div></div>`;
    } else if (state.leadDetailTab === 'followups') {
      tabContent = `
        <div class="card"><div class="card-body">
          <div class="followup-item">
            <div><div class="cell-primary">Pricing &amp; SLA Alignment Call</div><div class="cell-sub">Due: ${esc(l.followUpDue)} · Owner: ${esc(l.agent)}</div></div>
            <button type="button" class="btn btn-primary btn-sm" data-action="nav-call-queue">${icon('ch-call')} Open Dialer</button>
          </div>
          <div class="followup-item">
            <div><div class="cell-primary">Send Updated Implementation Deck</div><div class="cell-sub">Channel: Email · Template: Executive Welcome v2</div></div>
            <a href="#/email-templates" class="btn btn-secondary btn-sm">Open Templates</a>
          </div>
        </div></div>`;
    } else {
      tabContent = `
        <div class="card"><div class="card-body">
          <div class="info-grid">
            <div><div class="info-item-label">Acquisition Source</div><div class="info-item-value">${esc(l.source)}</div></div>
            <div><div class="info-item-label">UTM String</div><div class="info-item-value mono" style="font-size:12px;">${esc(l.utm)}</div></div>
            <div><div class="info-item-label">First Touch Campaign</div><div class="info-item-value">Enterprise SaaS Search Capture</div></div>
            <div><div class="info-item-label">Attribution Model</div><div class="info-item-value">Linear Multi-Touch (Simulated)</div></div>
          </div>
        </div></div>`;
    }

    return `
      <div style="margin-bottom:12px;">
        <a href="#/leads" class="btn btn-ghost btn-sm">${icon('chevron-left')} Back to Leads</a>
      </div>
      <div class="detail-hero">
        <div class="detail-identity">
          <div class="avatar lg navy">${esc(initials)}</div>
          <div>
            <div class="detail-name">${esc(l.name)} ${statusBadge(l.status)} ${statusBadge(l.priority)}</div>
            <div class="detail-meta-row">
              <span>${esc(l.title)} at <strong>${esc(l.company)}</strong></span>
              <span>${esc(l.email)}</span>
              <span>${esc(l.phone)}</span>
            </div>
          </div>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" data-action="open-reassign-lead" data-id="${l.id}">${icon('agents')} Reassign</button>
          <button type="button" class="btn btn-danger" data-action="disqualify-lead" data-id="${l.id}">${icon('x-circ')} Disqualify</button>
        </div>
      </div>

      <div class="kpi-grid-5">
        ${kpiCard({ label: 'Deal Value', value: `$${l.value.toLocaleString()}`, delta: 'Estimated ARR', deltaDir: 'muted', iconName: 'dollar', color: 'green' })}
        ${kpiCard({ label: 'Lead Score', value: `${l.score}/100`, delta: l.score >= 80 ? 'High fit' : 'Developing', iconName: 'target', color: 'blue' })}
        ${kpiCard({ label: 'Touchpoints', value: '14', delta: 'Across 3 channels', deltaDir: 'muted', iconName: 'trend', color: 'purple' })}
        ${kpiCard({ label: 'Response SLA', value: '1.8 hrs', delta: 'Within target', iconName: 'clock', color: 'teal' })}
        ${kpiCard({ label: 'Next Follow-Up', value: l.followUpDue.split(',')[0], delta: l.followUpDue, deltaDir: 'muted', iconName: 'calendar', color: 'amber' })}
      </div>

      <div class="tabs" role="tablist">
        ${[
          ['profile', 'Profile'],
          ['activity', 'Activity'],
          ['followups', 'Follow-ups'],
          ['attribution', 'Attribution'],
        ].map(([id, lbl]) => `<button type="button" role="tab" class="tab-btn ${state.leadDetailTab === id ? 'active' : ''}" aria-selected="${state.leadDetailTab === id}" data-action="set-lead-tab" data-tab="${id}">${lbl}</button>`).join('')}
      </div>
      ${tabContent}`;
  }

  /* ------------------------------------------------------------------------
     11. ROUTE 04 — CAMPAIGNS DIRECTORY
     ------------------------------------------------------------------------ */
  function renderCampaigns() {
    const q = state.campaignSearch.trim().toLowerCase();
    const list = mockData.campaigns.filter((c) => {
      if (state.campaignStatusFilter !== 'All' && c.status !== state.campaignStatusFilter) return false;
      if (state.campaignChannelFilter !== 'All' && c.channel !== state.campaignChannelFilter) return false;
      if (q && !`${c.name} ${c.objective} ${c.channel}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const totalBudget = mockData.campaigns.reduce((a, c) => a + c.budget, 0);
    const totalSpent = mockData.campaigns.reduce((a, c) => a + c.spent, 0);
    const totalConv = mockData.campaigns.reduce((a, c) => a + c.conversions, 0);

    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Campaigns Directory</h1>
          <p class="page-subtitle">Orchestrate multi-channel marketing initiatives with live budget utilization and ROI tracking.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" data-action="open-import-campaigns">${icon('upload')} Import</button>
          <button type="button" class="btn btn-secondary" data-action="export-campaigns">${icon('download')} Export</button>
          <button type="button" class="btn btn-primary" data-action="open-create-campaign">${icon('plus')} Create Campaign</button>
        </div>
      </div>

      <div class="kpi-grid-4">
        ${kpiCard({ label: 'Active Campaigns', value: String(mockData.campaigns.filter((c) => c.status === 'Active').length), delta: `${mockData.campaigns.length} total`, deltaDir: 'muted', iconName: 'campaigns', color: 'blue' })}
        ${kpiCard({ label: 'Total Budget', value: `$${totalBudget.toLocaleString()}`, delta: 'FY26 Allocation', deltaDir: 'muted', iconName: 'dollar', color: 'purple' })}
        ${kpiCard({ label: 'Budget Utilized', value: `${Math.round((totalSpent / totalBudget) * 100)}%`, delta: `$${totalSpent.toLocaleString()} spent`, deltaDir: 'muted', iconName: 'trend', color: 'amber' })}
        ${kpiCard({ label: 'Total Conversions', value: String(totalConv), delta: '+16.2%', iconName: 'check-circ', color: 'green' })}
      </div>

      <div class="toolbar">
        <div class="toolbar-group" style="flex:1;">
          <div class="search-box">
            ${icon('search')}
            <input type="search" id="campaignSearchInput" class="input" placeholder="Search campaigns or objective..." value="${esc(state.campaignSearch)}" aria-label="Search campaigns" />
          </div>
          <select id="campaignChannelSelect" class="select" style="width:auto;" aria-label="Filter by channel">
            ${['All', 'Email', 'Search Ads', 'WhatsApp', 'SMS', 'Social', 'Referral'].map((ch) => `<option value="${ch}" ${state.campaignChannelFilter === ch ? 'selected' : ''}>Channel: ${ch}</option>`).join('')}
          </select>
        </div>
        <div class="chip-group">
          ${['All', 'Active', 'Scheduled', 'Completed'].map((st) => `<button type="button" class="chip ${state.campaignStatusFilter === st ? 'active' : ''}" data-action="set-campaign-status" data-status="${st}">${st}</button>`).join('')}
        </div>
      </div>

      <div class="campaign-grid">
        ${list.map((c) => {
          const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
          return `
            <article class="campaign-card">
              <div class="campaign-card-accent" style="background:${c.accent};"></div>
              <div class="campaign-card-body">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
                  <div>
                    <div class="campaign-title" data-action="open-campaign" data-id="${c.id}">${esc(c.name)}</div>
                    <div class="cell-sub">${esc(c.objective)}</div>
                  </div>
                  ${statusBadge(c.status)}
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <span class="badge badge-neutral no-dot">${esc(c.channel)}</span>
                  <span class="cell-sub">${esc(c.start)} – ${esc(c.end)}</span>
                </div>
                <div class="campaign-metrics-row">
                  <div><div class="cm-label">Leads</div><div class="cm-val">${c.leads}</div></div>
                  <div><div class="cm-label">Conv.</div><div class="cm-val">${c.conversions}</div></div>
                  <div><div class="cm-label">ROI</div><div class="cm-val" style="color:var(--mmo-success-deep);">${esc(c.roi)}</div></div>
                </div>
                <div>
                  <div class="budget-meta">
                    <span>Budget Utilization</span>
                    <strong>${pct}% ($${c.spent.toLocaleString()} / $${c.budget.toLocaleString()})</strong>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${pct > 85 ? 'danger' : pct > 65 ? 'warning' : 'success'}" style="width:${pct}%;"></div>
                  </div>
                </div>
              </div>
              <div class="card-footer">
                <span class="cell-sub">${pct > 85 ? 'Near budget limit' : 'On track'}</span>
                <button type="button" class="btn btn-soft btn-sm" data-action="open-campaign" data-id="${c.id}">View Details</button>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     12. ROUTE 05 — CAMPAIGN DETAIL
     ------------------------------------------------------------------------ */
  function renderCampaignDetail() {
    const c = mockData.campaigns.find((x) => x.id === state.selectedCampaignId) || mockData.campaigns[0];
    const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
    let tabHtml = '';

    if (state.campaignDetailTab === 'overview') {
      tabHtml = `
        <div class="grid-12">
          <div class="card col-7">
            <div class="card-header"><h2 class="card-title">Campaign Summary &amp; Budget Performance</h2></div>
            <div class="card-body">
              <div class="info-grid" style="margin-bottom:18px;">
                <div><div class="info-item-label">Objective</div><div class="info-item-value">${esc(c.objective)}</div></div>
                <div><div class="info-item-label">Primary Channel</div><div class="info-item-value">${esc(c.channel)}</div></div>
                <div><div class="info-item-label">Schedule</div><div class="info-item-value">${esc(c.start)} – ${esc(c.end)}</div></div>
                <div><div class="info-item-label">Attributed ROI</div><div class="info-item-value" style="color:var(--mmo-success-deep);">${esc(c.roi)}</div></div>
              </div>
              <div class="budget-meta"><span>Budget Spent ($${c.spent.toLocaleString()} of $${c.budget.toLocaleString()})</span><strong>${pct}%</strong></div>
              <div class="progress-track lg"><div class="progress-fill ${pct > 85 ? 'danger' : 'success'}" style="width:${pct}%;"></div></div>
            </div>
          </div>
          <div class="card col-5">
            <div class="card-header"><h2 class="card-title">Campaign Activity</h2></div>
            <div class="card-body">
              <div class="timeline">
                <div class="timeline-item"><span class="timeline-dot amber"></span><div class="cell-primary">Spend threshold reached ${pct}%</div><div class="cell-sub">Automated pacing monitor · Today</div></div>
                <div class="timeline-item"><span class="timeline-dot green"></span><div class="cell-primary">148 recipients enrolled</div><div class="cell-sub">Bulk audience sync · 2 days ago</div></div>
                <div class="timeline-item"><span class="timeline-dot"></span><div class="cell-primary">Creative placement approved</div><div class="cell-sub">Marketing Ops · 5 days ago</div></div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.campaignDetailTab === 'channels') {
      tabHtml = `
        <div class="gateway-grid">
          ${[
            { ch: 'Email', sent: '12,480', open: '42.6%', ctr: '6.8%', ico: 'ch-email', color: 'blue' },
            { ch: 'WhatsApp', sent: '3,920', open: '81.2%', ctr: '14.5%', ico: 'ch-whatsapp', color: 'green' },
            { ch: 'SMS', sent: '2,150', open: '94.0%', ctr: '4.1%', ico: 'ch-sms', color: 'amber' },
          ].map((x) => `
            <div class="gateway-card">
              <div class="gateway-head">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span class="gateway-icon kpi-icon ${x.color}">${icon(x.ico)}</span>
                  <div><div class="card-title">${x.ch}</div><div class="cell-sub">Sent: ${x.sent}</div></div>
                </div>
              </div>
              <div class="gateway-meta-list">
                <div class="gateway-meta-row"><span>Open / Read Rate</span><span>${x.open}</span></div>
                <div class="gateway-meta-row"><span>Click-Through Rate</span><span>${x.ctr}</span></div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-action="open-channel-send" data-channel="${x.ch}">${icon('send')} Send Test Broadcast</button>
            </div>`).join('')}
        </div>`;
    } else if (state.campaignDetailTab === 'recipients') {
      tabHtml = `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Enrolled Recipients</h2>
            <button type="button" class="btn btn-primary btn-sm" data-action="open-enroll-dialog">${icon('plus')} Enroll Recipients</button>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead><tr><th>Name</th><th>Company</th><th>Channel</th><th>Status</th><th>Last Interaction</th></tr></thead>
              <tbody>
                ${mockData.leads.slice(0, 6).map((l) => `
                  <tr>
                    <td class="cell-primary">${esc(l.name)}</td>
                    <td>${esc(l.company)}</td>
                    <td>${esc(c.channel)}</td>
                    <td>${statusBadge(l.status)}</td>
                    <td>${esc(l.lastActivity)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>`;
    } else {
      tabHtml = `
        <div class="media-grid">
          ${[
            { title: 'Hero Banner 1200×628', type: 'Display / Social', bg: 'linear-gradient(135deg,#0b1b3d,#2563eb)' },
            { title: 'Executive Slide Deck PDF', type: 'Email Attachment', bg: 'linear-gradient(135deg,#4c1d95,#8b5cf6)' },
            { title: 'Product Walkthrough Card', type: 'WhatsApp Media', bg: 'linear-gradient(135deg,#065f46,#10b981)' },
          ].map((m) => `
            <div class="media-card">
              <div class="media-thumb" style="background:${m.bg};">${esc(m.title)}</div>
              <div class="media-meta" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div><div class="cell-primary">${esc(m.title)}</div><div class="cell-sub">${esc(m.type)}</div></div>
                <button type="button" class="btn btn-secondary btn-sm" data-action="open-placement-drawer" data-media="${esc(m.title)}">Placement</button>
              </div>
            </div>`).join('')}
        </div>`;
    }

    return `
      <div style="margin-bottom:12px;"><a href="#/campaigns" class="btn btn-ghost btn-sm">${icon('chevron-left')} Back to Campaigns</a></div>
      <div class="page-header">
        <div class="page-title-block">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h1 class="page-title">${esc(c.name)}</h1>
            ${statusBadge(c.status)}
          </div>
          <p class="page-subtitle">${esc(c.objective)} · ${esc(c.channel)} · ${esc(c.start)} to ${esc(c.end)}</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" data-action="open-enroll-dialog">${icon('leads')} Enroll Recipients</button>
          <button type="button" class="btn btn-primary" data-action="open-channel-send" data-channel="${esc(c.channel)}">${icon('send')} Channel Send</button>
        </div>
      </div>

      ${pct > 85 ? `
        <div class="banner banner-warning" role="alert">
          ${icon('alert')}
          <div><div class="banner-title">Budget Warning: ${pct}% Utilized</div>This campaign has exceeded the 85% pacing threshold ($${c.spent.toLocaleString()} of $${c.budget.toLocaleString()} spent). Review daily bid caps or expand allocation.</div>
        </div>` : ''}

      <div class="tabs" role="tablist">
        ${[
          ['overview', 'Overview'],
          ['channels', 'Channels'],
          ['recipients', 'Recipients'],
          ['media', 'Media'],
        ].map(([id, lbl]) => `<button type="button" role="tab" class="tab-btn ${state.campaignDetailTab === id ? 'active' : ''}" data-action="set-campaign-tab" data-tab="${id}">${lbl}</button>`).join('')}
      </div>
      ${tabHtml}`;
  }

  /* ------------------------------------------------------------------------
     13. ROUTE 06 — JOURNEYS & FLOW BUILDER
     ------------------------------------------------------------------------ */
  function renderJourneys() {
    const pageSize = 6;
    const totalPages = Math.ceil(mockData.journeyEnrollments.length / pageSize);
    const rows = mockData.journeyEnrollments.slice((state.journeyEnrollPage - 1) * pageSize, state.journeyEnrollPage * pageSize);

    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Journeys &amp; Flow Builder</h1>
          <p class="page-subtitle">Design linear multi-step automation sequences with triggers, delays, conditions, and actions.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" data-action="open-create-journey">${icon('plus')} Create Journey</button>
        </div>
      </div>

      <div class="journey-list">
        ${mockData.journeys.map((j) => `
          <article class="journey-card">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div>
                <h2 class="card-title">${esc(j.name)}</h2>
                <p class="cell-sub">${j.steps.length} workflow steps · ID ${esc(j.id)}</p>
              </div>
              ${statusBadge(j.status)}
            </div>
            <div class="journey-mini-flow">
              ${j.steps.slice(0, 4).map((s, idx) => `${idx > 0 ? '<span class="mini-arrow">→</span>' : ''}<span class="mini-node">${esc(s.type.toUpperCase())}</span>`).join('')}
              ${j.steps.length > 4 ? `<span class="mini-arrow">+${j.steps.length - 4}</span>` : ''}
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:12px;">
              <div><span class="cell-sub">Enrolled</span><div class="cell-primary tabular">${j.enrolled.toLocaleString()}</div></div>
              <div><span class="cell-sub">Active</span><div class="cell-primary tabular">${j.active.toLocaleString()}</div></div>
              <div><span class="cell-sub">Completion</span><div class="cell-primary tabular">${j.completionRate}%</div></div>
            </div>
            <div>
              <div class="progress-track"><div class="progress-fill ${j.status === 'Active' ? 'success' : 'purple'}" style="width:${j.completionRate}%;"></div></div>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <button type="button" class="btn btn-soft btn-sm" data-action="open-flow-builder" data-id="${j.id}">${icon('journeys')} Edit Flow</button>
            </div>
          </article>`).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Recent Journey Enrollments</h2>
            <p class="card-subtitle">Live status of leads moving through automated sequences</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>ID</th><th>Lead</th><th>Journey</th><th>Current Step</th><th>Status</th><th>Enrolled</th></tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td class="mono" style="font-size:12px;">${esc(r.id)}</td>
                  <td class="cell-primary">${esc(r.lead)}</td>
                  <td>${esc(r.journey)}</td>
                  <td>${esc(r.step)}</td>
                  <td>${statusBadge(r.status)}</td>
                  <td style="color:var(--mmo-text-muted);">${esc(r.enrolledAt)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="pagination">
          <span>Page ${state.journeyEnrollPage} of ${totalPages} (${mockData.journeyEnrollments.length} enrollments)</span>
          <div class="page-controls">
            <button type="button" class="page-btn" data-action="journey-page" data-page="${state.journeyEnrollPage - 1}" ${state.journeyEnrollPage <= 1 ? 'disabled' : ''}>Prev</button>
            ${Array.from({ length: totalPages }, (_, i) => `<button type="button" class="page-btn ${state.journeyEnrollPage === i + 1 ? 'active' : ''}" data-action="journey-page" data-page="${i + 1}">${i + 1}</button>`).join('')}
            <button type="button" class="page-btn" data-action="journey-page" data-page="${state.journeyEnrollPage + 1}" ${state.journeyEnrollPage >= totalPages ? 'disabled' : ''}>Next</button>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     14. ROUTE 07 — CALL QUEUE & DIALER
     ------------------------------------------------------------------------ */
  function renderCallQueue() {
    const active = mockData.callQueue.find((q) => q.id === state.selectedQueueId) || mockData.callQueue[0] || null;
    const isCalling = Boolean(state.activeCallId);

    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Call Queue &amp; Dialer</h1>
          <p class="page-subtitle">High-visibility outbound dialer with live simulated timer, call context, and session notes.</p>
        </div>
      </div>

      ${active ? `
        <div class="banner banner-warning" role="status">
          ${icon('alert')}
          <div><div class="banner-title">Call Context — ${esc(active.company)}</div>${esc(active.context)}</div>
        </div>` : ''}

      <div class="dialer-layout">
        <section class="dialer-console" aria-label="Active call dialer">
          <div class="dialer-head">
            <div class="live-pill">
              <span class="live-dot ${isCalling ? 'active' : ''}" aria-hidden="true"></span>
              <span>${isCalling ? 'LIVE CALL' : 'READY TO DIAL'}</span>
            </div>
            <div class="dialer-timer" id="dialerTimerDisplay">${formatTimer(state.activeCallSeconds)}</div>
            <div class="dialer-contact-name">${active ? esc(active.name) : 'Queue Empty'}</div>
            <div class="dialer-contact-sub">${active ? `${esc(active.company)} · ${esc(active.phone)}` : 'All scheduled calls completed'}</div>
          </div>
          <div class="dialer-body">
            ${active ? `
              <div style="margin-bottom:12px;">
                <div class="info-item-label">Call Purpose</div>
                <div class="cell-primary">${esc(active.purpose)}</div>
              </div>
              <div class="form-group">
                <label class="form-label" for="callNotesInput">Call Notes</label>
                <textarea id="callNotesInput" class="textarea" placeholder="Capture objections, pricing feedback, and next steps..."></textarea>
              </div>
              <div class="dialer-controls">
                <button type="button" class="btn btn-success" data-action="start-call" ${isCalling ? 'disabled' : ''}>${icon('ch-call')} Start</button>
                <button type="button" class="btn btn-danger" data-action="end-call" ${!isCalling ? 'disabled' : ''}>${icon('call-end')} End</button>
                <button type="button" class="btn btn-secondary" data-action="reschedule-call" data-id="${active.id}">${icon('clock')} Later</button>
              </div>
              ${isCalling ? `<button type="button" class="btn btn-soft" style="width:100%;margin-top:10px;" data-action="open-ongoing-call-modal">Expand Ongoing Call View</button>` : ''}
            ` : `<div class="empty-state" style="padding:20px 0;"><p>No queued calls remaining.</p></div>`}
          </div>
        </section>

        <section class="card">
          <div class="card-header" style="padding-bottom:0;border-bottom:none;">
            <div class="tabs" style="margin-bottom:0;width:100%;">
              <button type="button" class="tab-btn ${state.callTab === 'queue' ? 'active' : ''}" data-action="set-call-tab" data-tab="queue">Queue (${mockData.callQueue.length})</button>
              <button type="button" class="tab-btn ${state.callTab === 'history' ? 'active' : ''}" data-action="set-call-tab" data-tab="history">History (${mockData.callHistory.length})</button>
            </div>
          </div>
          ${state.callTab === 'queue' ? `
            <div class="table-wrap">
              <table class="table">
                <thead><tr><th>Contact</th><th>Purpose</th><th>Priority</th><th>Scheduled</th><th>Action</th></tr></thead>
                <tbody>
                  ${mockData.callQueue.map((q) => `
                    <tr class="${active && active.id === q.id ? 'selected' : ''}">
                      <td><div class="cell-primary">${esc(q.name)}</div><div class="cell-sub">${esc(q.company)} · ${esc(q.phone)}</div></td>
                      <td>${esc(q.purpose)}</td>
                      <td>${statusBadge(q.priority)}</td>
                      <td style="white-space:nowrap;">${esc(q.scheduled)}</td>
                      <td><button type="button" class="btn btn-soft btn-sm" data-action="select-queue" data-id="${q.id}">Load</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>` : `
            <div class="table-wrap">
              <table class="table">
                <thead><tr><th>Contact</th><th>Duration</th><th>Outcome</th><th>Date</th><th>Notes</th></tr></thead>
                <tbody>
                  ${mockData.callHistory.map((h) => `
                    <tr>
                      <td><div class="cell-primary">${esc(h.name)}</div><div class="cell-sub">${esc(h.company)}</div></td>
                      <td class="mono">${esc(h.duration)}</td>
                      <td>${statusBadge(h.outcome)}</td>
                      <td style="white-space:nowrap;">${esc(h.date)}</td>
                      <td style="font-size:12px;color:var(--mmo-text-secondary);">${esc(h.note)}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>`}
        </section>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     15. ROUTE 08 — REFERRERS & REWARDS
     ------------------------------------------------------------------------ */
  function renderReferrers() {
    const months = [
      { m: 'Jul', v: 24 },
      { m: 'Aug', v: 31 },
      { m: 'Sep', v: 29 },
      { m: 'Oct', v: 42 },
      { m: 'Nov', v: 38 },
      { m: 'Dec', v: 49 },
    ];
    const maxV = 55;
    const pendingCount = mockData.rewards.filter((r) => r.status === 'Pending').length;

    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Referrers &amp; Rewards</h1>
          <p class="page-subtitle">Manage partner leaderboard, six-month referral acquisition, and reward approval workflows.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" data-action="open-rewards-drawer">${icon('referrers')} Rewards Drawer (${pendingCount} Pending)</button>
        </div>
      </div>

      <div class="kpi-grid-4">
        ${kpiCard({ label: 'Referral Partners', value: String(mockData.referrers.length), delta: '+2 this qtr', iconName: 'agents', color: 'blue' })}
        ${kpiCard({ label: 'Referred Leads', value: '200', delta: '+24.5%', iconName: 'leads', color: 'purple' })}
        ${kpiCard({ label: 'Conversion Rate', value: '28.5%', delta: 'Highest channel', iconName: 'trend', color: 'teal' })}
        ${kpiCard({ label: 'Rewards Paid', value: '$39,600', delta: `${pendingCount} pending`, deltaDir: 'muted', iconName: 'dollar', color: 'green' })}
      </div>

      <div class="grid-12">
        <div class="card col-7">
          <div class="card-header"><h2 class="card-title">Six-Month Lead Acquisition</h2></div>
          <div class="card-body">
            <svg viewBox="0 0 540 210" class="chart-svg" role="img" aria-label="Six-month referral lead bar chart">
              ${months.map((it, idx) => {
                const bw = 52;
                const gap = 30;
                const x = 42 + idx * (bw + gap);
                const h = (it.v / maxV) * 145;
                const y = 175 - h;
                return `
                  <rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="7" fill="${idx === months.length - 1 ? '#2563eb' : '#3f7eff'}" opacity="${idx === months.length - 1 ? '1' : '0.82'}"></rect>
                  <text x="${x + bw / 2}" y="${y - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--mmo-text)">${it.v}</text>
                  <text x="${x + bw / 2}" y="196" text-anchor="middle" font-size="12" fill="var(--mmo-text-muted)">${it.m}</text>`;
              }).join('')}
              <line x1="20" y1="175" x2="520" y2="175" stroke="var(--mmo-border)" />
            </svg>
          </div>
        </div>

        <div class="card col-5">
          <div class="card-header"><h2 class="card-title">Partner Leaderboard</h2></div>
          <div>
            ${mockData.referrers.map((r, i) => `
              <div class="leaderboard-row">
                <span class="rank-badge ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}">${i + 1}</span>
                <div style="flex:1;min-width:0;">
                  <div class="cell-primary">${esc(r.name)}</div>
                  <div class="cell-sub">${esc(r.tier)} Tier · ${r.leads} leads · ${esc(r.rate)} conv.</div>
                </div>
                <strong class="tabular" style="font-size:13px;color:var(--mmo-success-deep);">${esc(r.earned)}</strong>
              </div>`).join('')}
          </div>
        </div>

        <div class="card col-12">
          <div class="card-header">
            <h2 class="card-title">Reward History &amp; Approvals</h2>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead><tr><th>ID</th><th>Partner</th><th>Referred Lead</th><th>Amount</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${mockData.rewards.map((rw) => `
                  <tr>
                    <td class="mono" style="font-size:12px;">${esc(rw.id)}</td>
                    <td class="cell-primary">${esc(rw.partner)}</td>
                    <td>${esc(rw.lead)}</td>
                    <td><strong>${esc(rw.amount)}</strong></td>
                    <td>${esc(rw.date)}</td>
                    <td>${statusBadge(rw.status)}</td>
                    <td>
                      <div class="row-actions">
                        ${rw.status === 'Pending' ? `
                          <button type="button" class="btn btn-success btn-sm" data-action="reward-status" data-id="${rw.id}" data-status="Approved">Approve</button>
                          <button type="button" class="btn btn-danger btn-sm" data-action="reward-status" data-id="${rw.id}" data-status="Rejected">Reject</button>` : ''}
                        ${rw.status === 'Approved' ? `<button type="button" class="btn btn-primary btn-sm" data-action="reward-status" data-id="${rw.id}" data-status="Paid">Mark Paid</button>` : ''}
                      </div>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     16. ROUTE 09 — MARKETING AGENTS
     ------------------------------------------------------------------------ */
  function renderAgents() {
    const totalAssigned = mockData.agents.reduce((a, g) => a + g.leads, 0);
    const totalCap = mockData.agents.reduce((a, g) => a + g.capacity, 0);
    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Marketing Agents</h1>
          <p class="page-subtitle">Balance lead workload, monitor live availability, and review conversion performance by territory.</p>
        </div>
      </div>

      <div class="kpi-grid-4">
        ${kpiCard({ label: 'Active Agents', value: String(mockData.agents.length), delta: `${mockData.agents.filter((a) => a.status === 'online').length} online`, iconName: 'agents', color: 'blue' })}
        ${kpiCard({ label: 'Assigned Leads', value: String(totalAssigned), delta: `${Math.round((totalAssigned / totalCap) * 100)}% capacity`, deltaDir: 'muted', iconName: 'leads', color: 'purple' })}
        ${kpiCard({ label: 'Avg. Conversion', value: '25.3%', delta: '+2.4 pts', iconName: 'trend', color: 'teal' })}
        ${kpiCard({ label: 'Pipeline Managed', value: '$1.14M', delta: '+19.2%', iconName: 'dollar', color: 'green' })}
      </div>

      <div class="agent-grid">
        ${mockData.agents.map((a) => {
          const pct = Math.min(100, Math.round((a.leads / a.capacity) * 100));
          const initials = a.name.split(' ').map((n) => n[0]).join('').slice(0, 2);
          return `
            <article class="agent-card">
              <div class="agent-head">
                <div class="agent-avatar-wrap">
                  <div class="avatar lg ${a.avatarCls}">${esc(initials)}</div>
                  <span class="avail-dot ${a.status}" title="Status: ${a.status}" aria-label="Status: ${a.status}"></span>
                </div>
                <div style="flex:1;min-width:0;">
                  <div class="card-title">${esc(a.name)}</div>
                  <div class="cell-sub">${esc(a.role)}</div>
                  <div class="cell-sub">${esc(a.region)}</div>
                </div>
              </div>
              <div class="agent-stats">
                <div><div class="cm-label">Leads</div><div class="cm-val">${a.leads}</div></div>
                <div><div class="cm-label">Conv.</div><div class="cm-val">${esc(a.convRate)}</div></div>
                <div><div class="cm-label">Revenue</div><div class="cm-val">${esc(a.revenue)}</div></div>
              </div>
              <div>
                <div class="budget-meta"><span>Workload Capacity</span><strong>${a.leads} / ${a.capacity} (${pct}%)</strong></div>
                <div class="progress-track"><div class="progress-fill ${pct > 85 ? 'warning' : 'success'}" style="width:${pct}%;"></div></div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="badge ${a.status === 'online' ? 'badge-success' : a.status === 'busy' ? 'badge-warning' : 'badge-neutral'}">${a.status.charAt(0).toUpperCase() + a.status.slice(1)}</span>
                <button type="button" class="btn btn-soft btn-sm" data-action="open-route-drawer" data-id="${a.id}">View Route</button>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     17. ROUTE 10 — FIELD OPERATIONS (Forwarding Notice)
     ------------------------------------------------------------------------ */
  function renderFieldOperations() {
    return `
      <div class="forward-wrap">
        <div class="forward-card">
          <div class="forward-illustration" aria-hidden="true">
            <svg viewBox="0 0 300 180" width="300" height="180" fill="none">
              <rect x="20" y="20" width="260" height="140" rx="16" fill="var(--mmo-ui-soft-primary)" stroke="var(--mmo-ui-primary-border)" stroke-width="2" />
              <rect x="52" y="54" width="76" height="72" rx="10" fill="var(--mmo-surface)" stroke="var(--mmo-border-strong)" stroke-width="1.5" />
              <circle cx="90" cy="84" r="14" fill="#2563eb" opacity="0.16" />
              <path d="M90 74a7 7 0 0 1 7 7c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 7-7z" stroke="#2563eb" stroke-width="2" fill="none" />
              <line x1="136" y1="90" x2="164" y2="90" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 4" />
              <polyline points="158 83 166 90 158 97" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              <rect x="172" y="54" width="76" height="72" rx="10" fill="#0b1b3d" />
              <circle cx="210" cy="84" r="10" stroke="#7dd3fc" stroke-width="2" fill="none" />
              <circle cx="210" cy="84" r="3" fill="#10b981" />
              <rect x="188" y="104" width="44" height="6" rx="3" fill="#7dd3fc" opacity="0.7" />
            </svg>
          </div>
          <span class="badge badge-primary no-dot" style="margin-bottom:12px;">Orbytes Global Solutions · Cross-Product Handoff</span>
          <h1 class="page-title" style="font-size:22px;margin-bottom:8px;">Field Operations Moved to Manage My Time</h1>
          <p style="color:var(--mmo-text-secondary);max-width:560px;margin:0 auto 20px;">
            Real-time field attendance, GPS check-ins, and live location tracking are managed centrally inside <strong>Manage My Time — Live Location</strong> to keep telemetry accurate and privacy-compliant.
          </p>
          <div class="banner banner-info" style="text-align:left;max-width:560px;margin:0 auto 24px;">
            ${icon('info')}
            <div><div class="banner-title">No duplicate tracking inside Marketing</div>Use this module as your quick handoff. Agent territory assignments remain available in the Marketing Agents directory.</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-lg" data-action="launch-time-app">${icon('external')} Open Manage My Time Live Location</button>
            <a href="#/agent-profile" class="btn btn-secondary btn-lg">View Marketing Agents</a>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     18. ROUTE 11 — CHANNEL CONNECTIONS
     ------------------------------------------------------------------------ */
  function renderChannelConnections() {
    const list = mockData.channels.filter((g) => state.channelFilter === 'All' || g.type === state.channelFilter);
    const chMeta = {
      SMS: { ico: 'ch-sms', color: 'amber' },
      WhatsApp: { ico: 'ch-whatsapp', color: 'green' },
      Voice: { ico: 'ch-call', color: 'blue' },
    };
    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Channel Connections</h1>
          <p class="page-subtitle">Monitor messaging and voice gateways. Existing API tokens are write-only and never exposed.</p>
        </div>
        <div class="chip-group">
          ${['All', 'SMS', 'WhatsApp', 'Voice'].map((f) => `<button type="button" class="chip ${state.channelFilter === f ? 'active' : ''}" data-action="set-channel-filter" data-filter="${f}">${f}</button>`).join('')}
        </div>
      </div>

      <div class="gateway-grid">
        ${list.map((g) => {
          const m = chMeta[g.type] || { ico: 'plug', color: 'blue' };
          return `
            <article class="gateway-card">
              <div class="gateway-head">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span class="gateway-icon kpi-icon ${m.color}">${icon(m.ico)}</span>
                  <div>
                    <h2 class="card-title">${esc(g.name)}</h2>
                    <div class="cell-sub">${esc(g.provider)}</div>
                  </div>
                </div>
                ${statusBadge(g.status)}
              </div>
              <div class="gateway-meta-list">
                <div class="gateway-meta-row"><span>Channel Type</span><span>${esc(g.type)}</span></div>
                <div class="gateway-meta-row"><span>Last Verified</span><span>${esc(g.lastVerified)}</span></div>
                <div class="gateway-meta-row"><span>Usage</span><span class="tabular">${esc(g.usage)}</span></div>
                <div class="gateway-meta-row"><span>Region</span><span class="mono" style="font-size:11px;">${esc(g.region)}</span></div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-soft btn-sm" data-action="verify-gateway" data-id="${g.id}">${icon('check-circ')} Verify</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="open-replace-token" data-id="${g.id}">${icon('key')} Replace Token</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-action="toggle-gateway" data-id="${g.id}">${g.status === 'Disabled' ? 'Enable' : 'Disable'}</button>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     19. ROUTE 12 — OUTREACH TEMPLATES
     ------------------------------------------------------------------------ */
  function renderOutreachTemplates() {
    const q = state.outreachSearch.trim().toLowerCase();
    const list = mockData.outreachTemplates.filter((t) => {
      if (state.outreachChannel !== 'All' && t.channel !== state.outreachChannel) return false;
      if (q && !`${t.name} ${t.category} ${t.body}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Outreach Templates</h1>
          <p class="page-subtitle">Reusable SMS and WhatsApp templates with a live white-paper preview desk.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" data-action="open-outreach-editor">${icon('plus')} Create Template</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-box">
          ${icon('search')}
          <input type="search" id="outreachSearchInput" class="input" placeholder="Search outreach templates..." value="${esc(state.outreachSearch)}" aria-label="Search outreach templates" />
        </div>
        <div class="chip-group">
          ${['All', 'WhatsApp', 'SMS'].map((ch) => `<button type="button" class="chip ${state.outreachChannel === ch ? 'active' : ''}" data-action="set-outreach-channel" data-channel="${ch}">${ch}</button>`).join('')}
        </div>
      </div>

      <div class="template-grid">
        ${list.map((t) => `
          <article class="template-card">
            <div class="template-card-preview">
              <div class="template-mini-paper">
                <div style="font-weight:700;margin-bottom:4px;">${esc(t.title)}</div>
                <div>${esc(t.body).replace(/\n/g, '<br/>')}</div>
              </div>
            </div>
            <div class="template-card-body">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="badge ${t.channel === 'WhatsApp' ? 'badge-success' : 'badge-warning'} no-dot">${esc(t.channel)}</span>
                <span class="badge badge-neutral no-dot">${esc(t.category)}</span>
              </div>
              <h2 class="card-title">${esc(t.name)}</h2>
              <span class="cell-sub">Updated ${esc(t.updated)}</span>
              <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-action="open-outreach-editor" data-id="${t.id}">${icon('edit')} Edit</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="duplicate-outreach" data-id="${t.id}">${icon('copy')} Duplicate</button>
                <button type="button" class="btn btn-ghost btn-sm" data-action="preview-outreach" data-id="${t.id}">${icon('eye')} Preview</button>
              </div>
            </div>
          </article>`).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     20. ROUTE 13 — EMAIL TEMPLATES
     ------------------------------------------------------------------------ */
  function renderEmailTemplates() {
    const q = state.emailSearch.trim().toLowerCase();
    const list = mockData.emailTemplates.filter((t) => {
      if (state.emailCategory !== 'All' && t.category !== state.emailCategory) return false;
      if (q && !`${t.name} ${t.subject} ${t.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Email Templates</h1>
          <p class="page-subtitle">Responsive 600px marketing email templates rendered on a fixed light desk preview.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" data-action="open-email-editor">${icon('plus')} Create Template</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-box">
          ${icon('search')}
          <input type="search" id="emailSearchInput" class="input" placeholder="Search email templates..." value="${esc(state.emailSearch)}" aria-label="Search email templates" />
        </div>
        <div class="chip-group">
          ${['All', 'Onboarding', 'Event', 'Nurture'].map((cat) => `<button type="button" class="chip ${state.emailCategory === cat ? 'active' : ''}" data-action="set-email-category" data-category="${cat}">${cat}</button>`).join('')}
        </div>
      </div>

      <div class="template-grid">
        ${list.map((t) => `
          <article class="template-card">
            <div class="template-card-preview">
              <div class="template-mini-paper">
                <div style="font-size:10px;font-weight:700;color:#2563eb;text-transform:uppercase;">${esc(t.category)}</div>
                <div style="font-weight:700;margin:2px 0;">${esc(t.subject)}</div>
                <div style="color:#475569;">${esc(t.preheader)}</div>
              </div>
            </div>
            <div class="template-card-body">
              <h2 class="card-title">${esc(t.name)}</h2>
              <span class="cell-sub">Updated ${esc(t.updated)}</span>
              <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-action="open-email-editor" data-id="${t.id}">${icon('edit')} Edit</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="duplicate-email" data-id="${t.id}">${icon('copy')} Duplicate</button>
                <button type="button" class="btn btn-ghost btn-sm" data-action="preview-email" data-id="${t.id}">${icon('eye')} Preview</button>
              </div>
            </div>
          </article>`).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     21. ROUTER
     ------------------------------------------------------------------------ */
  const ROUTES = {
    '#/dashboard': renderDashboard,
    '#/leads': renderLeads,
    '#/leads/detail': renderLeadDetail,
    '#/campaigns': renderCampaigns,
    '#/campaigns/detail': renderCampaignDetail,
    '#/journeys': renderJourneys,
    '#/call-queue': renderCallQueue,
    '#/referrers': renderReferrers,
    '#/agent-profile': renderAgents,
    '#/field-operations': renderFieldOperations,
    '#/channel-connections': renderChannelConnections,
    '#/outreach-templates': renderOutreachTemplates,
    '#/email-templates': renderEmailTemplates,
  };

  function navigate(hash) {
    const target = ROUTES[hash] ? hash : '#/dashboard';
    if (location.hash !== target) {
      location.hash = target;
      return;
    }
    state.route = target;
    renderSidebar();
    renderBreadcrumbs();
    const ws = document.getElementById('workspace');
    ws.innerHTML = ROUTES[target]();
    bindRouteInputs();
    bindKanbanDnD();
    document.getElementById('appShell').classList.remove('mobile-nav-open');
    document.getElementById('sidebarScrim').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function rerender() {
    document.getElementById('workspace').innerHTML = ROUTES[state.route]();
    renderSidebar();
    bindRouteInputs();
    bindKanbanDnD();
  }

  function bindRouteInputs() {
    const leadSearch = document.getElementById('leadSearchInput');
    if (leadSearch) leadSearch.addEventListener('input', (e) => { state.leadSearch = e.target.value; state.leadPage = 1; rerender(); const el = document.getElementById('leadSearchInput'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
    const leadPri = document.getElementById('leadPrioritySelect');
    if (leadPri) leadPri.addEventListener('change', (e) => { state.leadPriorityFilter = e.target.value; state.leadPage = 1; rerender(); });
    const leadAg = document.getElementById('leadAgentSelect');
    if (leadAg) leadAg.addEventListener('change', (e) => { state.leadAgentFilter = e.target.value; state.leadPage = 1; rerender(); });
    const selAll = document.getElementById('selectAllLeads');
    if (selAll) selAll.addEventListener('change', (e) => {
      const pageRows = getFilteredLeads().slice((state.leadPage - 1) * state.leadPageSize, state.leadPage * state.leadPageSize);
      pageRows.forEach((r) => e.target.checked ? state.selectedLeadIds.add(r.id) : state.selectedLeadIds.delete(r.id));
      rerender();
    });
    document.querySelectorAll('.lead-row-check').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        e.target.checked ? state.selectedLeadIds.add(id) : state.selectedLeadIds.delete(id);
        rerender();
      });
    });

    const campSearch = document.getElementById('campaignSearchInput');
    if (campSearch) campSearch.addEventListener('input', (e) => { state.campaignSearch = e.target.value; rerender(); const el = document.getElementById('campaignSearchInput'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
    const campCh = document.getElementById('campaignChannelSelect');
    if (campCh) campCh.addEventListener('change', (e) => { state.campaignChannelFilter = e.target.value; rerender(); });

    const outSearch = document.getElementById('outreachSearchInput');
    if (outSearch) outSearch.addEventListener('input', (e) => { state.outreachSearch = e.target.value; rerender(); const el = document.getElementById('outreachSearchInput'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });

    const emSearch = document.getElementById('emailSearchInput');
    if (emSearch) emSearch.addEventListener('input', (e) => { state.emailSearch = e.target.value; rerender(); const el = document.getElementById('emailSearchInput'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
  }

  function bindKanbanDnD() {
    let draggedId = null;
    document.querySelectorAll('.kanban-card').forEach((card) => {
      card.addEventListener('dragstart', () => {
        draggedId = card.dataset.leadId;
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        document.querySelectorAll('.kanban-col').forEach((col) => col.classList.remove('drag-over'));
      });
    });
    document.querySelectorAll('.kanban-col').forEach((col) => {
      col.addEventListener('dragover', (e) => {
        e.preventDefault();
        col.classList.add('drag-over');
      });
      col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
      col.addEventListener('drop', (e) => {
        e.preventDefault();
        col.classList.remove('drag-over');
        if (!draggedId) return;
        const lead = mockData.leads.find((l) => l.id === draggedId);
        const targetStatus = col.dataset.kanbanStatus;
        if (lead && lead.status !== targetStatus) {
          lead.status = targetStatus;
          toast('Lead moved', `${lead.name} moved to ${targetStatus}.`, 'success');
          rerender();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     22. DIALOGS & DRAWERS BUILDERS
     ------------------------------------------------------------------------ */
  function openUserMetricsDrawer() {
    openDrawer({
      title: 'My Marketing Metrics',
      subtitle: 'Aarav Rajan · VP Marketing Ops',
      bodyHtml: `
        <div class="kpi-grid-4" style="grid-template-columns:1fr 1fr;margin-bottom:16px;">
          ${kpiCard({ label: 'Active Initiatives', value: '6', delta: 'On track', iconName: 'campaigns', color: 'blue' })}
          ${kpiCard({ label: 'Team Conv. Rate', value: '25.1%', delta: '+3.2 pts', iconName: 'trend', color: 'green' })}
        </div>
        <div class="card" style="margin-bottom:14px;"><div class="card-body">
          <div class="budget-meta"><span>Quarterly Pipeline Target ($1.2M)</span><strong>95%</strong></div>
          <div class="progress-track lg"><div class="progress-fill success" style="width:95%;"></div></div>
        </div></div>
        <div class="banner banner-info">${icon('info')}<div><div class="banner-title">Performance Note</div>Partner referrals and Search Ads are currently your two highest-ROI acquisition channels.</div></div>`,
      footerHtml: `<button type="button" class="btn btn-primary" data-action="close-drawer">Done</button>`,
    });
  }

  function openFlowBuilderModal(journeyId) {
    const j = mockData.journeys.find((x) => x.id === journeyId) || mockData.journeys[0];
    const draftSteps = j.steps.map((s) => ({ ...s }));

    const drawFlow = () => {
      const canvas = document.getElementById('flowBuilderCanvas');
      if (!canvas) return;
      canvas.innerHTML = draftSteps.map((s, idx) => `
        ${idx > 0 ? '<div class="flow-connector" aria-hidden="true"></div>' : ''}
        <div class="flow-node type-${s.type}">
          <div class="flow-node-info">
            <div class="flow-node-type">${esc(s.type)}</div>
            <div class="flow-node-title">${esc(s.title)}</div>
            <div class="flow-node-detail">${esc(s.detail)}</div>
          </div>
          <div class="flow-node-actions">
            ${idx > 0 && idx < draftSteps.length - 1 ? `<button type="button" class="icon-btn" style="width:28px;height:28px;" title="Move up" data-fb="up" data-idx="${idx}">${icon('chevron-up')}</button>` : ''}
            ${idx > 0 && idx < draftSteps.length - 2 ? `<button type="button" class="icon-btn" style="width:28px;height:28px;" title="Move down" data-fb="down" data-idx="${idx}">${icon('chevron-down')}</button>` : ''}
            ${s.type !== 'start' && s.type !== 'end' ? `<button type="button" class="icon-btn" style="width:28px;height:28px;color:var(--mmo-danger-strong);" title="Remove step" data-fb="del" data-idx="${idx}">${icon('delete')}</button>` : ''}
          </div>
        </div>`).join('');
    };

    openModal({
      title: `Flow Builder — ${j.name}`,
      subtitle: 'Add, reorder, or remove linear workflow steps',
      size: 'modal-lg',
      bodyHtml: `
        <div class="toolbar" style="margin-bottom:14px;">
          <div class="toolbar-group">
            <select id="newStepType" class="select" style="width:auto;" aria-label="New step type">
              <option value="action">Action Node</option>
              <option value="delay">Delay Node</option>
              <option value="condition">Condition Node</option>
            </select>
            <input type="text" id="newStepTitle" class="input" placeholder="Step title (e.g. Send SMS Nudge)" style="width:230px;" />
            <button type="button" class="btn btn-soft btn-sm" id="addFlowStepBtn">${icon('plus')} Add Step</button>
          </div>
        </div>
        <div class="flow-canvas" id="flowBuilderCanvas"></div>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
        <button type="button" class="btn btn-primary" id="saveFlowBtn">${icon('check-circ')} Save Flow</button>`,
    });
    drawFlow();

    document.getElementById('addFlowStepBtn').addEventListener('click', () => {
      const type = document.getElementById('newStepType').value;
      const titleInput = document.getElementById('newStepTitle');
      const title = titleInput.value.trim() || `New ${type.charAt(0).toUpperCase() + type.slice(1)} Step`;
      const insertAt = Math.max(1, draftSteps.length - 1);
      draftSteps.splice(insertAt, 0, { id: `st-${Date.now()}`, type, title, detail: 'Configured via Flow Builder' });
      titleInput.value = '';
      drawFlow();
    });

    document.getElementById('flowBuilderCanvas').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fb]');
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      const op = btn.dataset.fb;
      if (op === 'del') draftSteps.splice(idx, 1);
      if (op === 'up' && idx > 1) { const [m] = draftSteps.splice(idx, 1); draftSteps.splice(idx - 1, 0, m); }
      if (op === 'down' && idx < draftSteps.length - 2) { const [m] = draftSteps.splice(idx, 1); draftSteps.splice(idx + 1, 0, m); }
      drawFlow();
    });

    document.getElementById('saveFlowBtn').addEventListener('click', () => {
      j.steps = draftSteps;
      closeModal();
      toast('Flow saved', `${j.name} updated with ${draftSteps.length} steps.`, 'success');
      rerender();
    });
  }

  function openOutreachEditor(templateId) {
    const existing = mockData.outreachTemplates.find((t) => t.id === templateId);
    const tpl = existing ? { ...existing } : { id: `OT-${Date.now()}`, name: '', channel: 'WhatsApp', category: 'Follow-Up', updated: 'Just now', title: 'Hello from Orbytes', body: 'Hi {{first_name}},\n\nWrite your outreach message here...' };
    openModal({
      title: existing ? `Edit Template — ${existing.name}` : 'Create Outreach Template',
      subtitle: 'Live paper preview stays white (#ffffff) on a light desk (#eef2f9)',
      size: 'modal-xl',
      bodyHtml: `
        <div class="editor-split">
          <div class="editor-controls">
            <div class="form-group"><label class="form-label" for="otName">Template Name</label><input id="otName" class="input" type="text" value="${esc(tpl.name)}" placeholder="e.g. Demo Reminder" /></div>
            <div class="form-row">
              <div class="form-group"><label class="form-label" for="otChannel">Channel</label><select id="otChannel" class="select"><option ${tpl.channel === 'WhatsApp' ? 'selected' : ''}>WhatsApp</option><option ${tpl.channel === 'SMS' ? 'selected' : ''}>SMS</option></select></div>
              <div class="form-group"><label class="form-label" for="otCat">Category</label><input id="otCat" class="input" type="text" value="${esc(tpl.category)}" /></div>
            </div>
            <div class="form-group"><label class="form-label" for="otTitle">Card Heading</label><input id="otTitle" class="input" type="text" value="${esc(tpl.title)}" /></div>
            <div class="form-group"><label class="form-label" for="otBody">Message Body</label><textarea id="otBody" class="textarea" style="min-height:170px;">${esc(tpl.body)}</textarea></div>
          </div>
          <div class="editor-desk">
            <div class="paper-preview">
              <div style="font-size:11px;font-weight:700;color:#2563eb;text-transform:uppercase;margin-bottom:8px;" id="otPrevChannel">${esc(tpl.channel)} · ${esc(tpl.category)}</div>
              <h3 style="font-size:18px;font-weight:700;color:#0f172a;margin-bottom:12px;" id="otPrevTitle">${esc(tpl.title)}</h3>
              <div style="font-size:14px;line-height:1.65;color:#1e293b;white-space:pre-line;" id="otPrevBody">${esc(tpl.body)}</div>
              <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0 12px;" />
              <div style="font-size:11px;color:#64748b;">Orbytes Global Solutions · Manage My Marketing</div>
            </div>
          </div>
        </div>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
        <button type="button" class="btn btn-primary" id="saveOtBtn">Save Template</button>`,
    });
    const sync = () => {
      document.getElementById('otPrevChannel').textContent = `${document.getElementById('otChannel').value} · ${document.getElementById('otCat').value}`;
      document.getElementById('otPrevTitle').textContent = document.getElementById('otTitle').value || 'Untitled';
      document.getElementById('otPrevBody').textContent = document.getElementById('otBody').value;
    };
    ['otChannel', 'otCat', 'otTitle', 'otBody'].forEach((id) => document.getElementById(id).addEventListener('input', sync));
    document.getElementById('saveOtBtn').addEventListener('click', () => {
      const name = document.getElementById('otName').value.trim();
      if (!name) { toast('Validation error', 'Please enter a template name.', 'error'); return; }
      const obj = {
        id: tpl.id, name,
        channel: document.getElementById('otChannel').value,
        category: document.getElementById('otCat').value.trim() || 'General',
        title: document.getElementById('otTitle').value.trim() || name,
        body: document.getElementById('otBody').value,
        updated: 'Just now',
      };
      const idx = mockData.outreachTemplates.findIndex((t) => t.id === tpl.id);
      if (idx >= 0) mockData.outreachTemplates[idx] = obj;
      else mockData.outreachTemplates.unshift(obj);
      closeModal();
      toast('Template saved', `${obj.name} is ready for outreach.`, 'success');
      rerender();
    });
  }

  function openEmailEditor(templateId) {
    const existing = mockData.emailTemplates.find((t) => t.id === templateId);
    const tpl = existing ? { ...existing } : { id: `ET-${Date.now()}`, name: '', category: 'Onboarding', updated: 'Just now', subject: 'Welcome to Orbytes Global', preheader: 'Preview text shown in inbox', headline: 'Accelerate your pipeline', body: 'Hi {{first_name}},\n\nWrite your marketing email copy here.', ctaText: 'Get Started', ctaUrl: '#start' };
    openModal({
      title: existing ? `Edit Email — ${existing.name}` : 'Create Email Template',
      subtitle: '600px centered email card on fixed light desk (#eef2f9)',
      size: 'modal-xl',
      bodyHtml: `
        <div class="editor-split">
          <div class="editor-controls">
            <div class="form-group"><label class="form-label" for="etName">Template Name</label><input id="etName" class="input" type="text" value="${esc(tpl.name)}" placeholder="e.g. Executive Newsletter" /></div>
            <div class="form-group"><label class="form-label" for="etCat">Category</label><select id="etCat" class="select"><option ${tpl.category === 'Onboarding' ? 'selected' : ''}>Onboarding</option><option ${tpl.category === 'Event' ? 'selected' : ''}>Event</option><option ${tpl.category === 'Nurture' ? 'selected' : ''}>Nurture</option></select></div>
            <div class="form-group"><label class="form-label" for="etSubj">Subject Line</label><input id="etSubj" class="input" type="text" value="${esc(tpl.subject)}" /></div>
            <div class="form-group"><label class="form-label" for="etPre">Preheader</label><input id="etPre" class="input" type="text" value="${esc(tpl.preheader)}" /></div>
            <div class="form-group"><label class="form-label" for="etHead">Headline</label><input id="etHead" class="input" type="text" value="${esc(tpl.headline)}" /></div>
            <div class="form-group"><label class="form-label" for="etBody">Email Body</label><textarea id="etBody" class="textarea" style="min-height:130px;">${esc(tpl.body)}</textarea></div>
            <div class="form-group"><label class="form-label" for="etCta">CTA Button Label</label><input id="etCta" class="input" type="text" value="${esc(tpl.ctaText)}" /></div>
          </div>
          <div class="editor-desk">
            <div class="email-paper-preview">
              <div class="email-preview-chrome">
                <div><strong>Subject:</strong> <span id="etPrevSubj">${esc(tpl.subject)}</span></div>
                <div style="color:#64748b;margin-top:2px;" id="etPrevPre">${esc(tpl.preheader)}</div>
              </div>
              <div class="email-preview-banner">
                <div style="font-size:11px;color:#7dd3fc;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">Orbytes Global Solutions</div>
                <div style="font-size:16px;font-weight:700;margin-top:2px;">Manage My Marketing</div>
              </div>
              <div class="email-preview-body">
                <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 12px;" id="etPrevHead">${esc(tpl.headline)}</h3>
                <div style="white-space:pre-line;" id="etPrevBody">${esc(tpl.body)}</div>
                <a href="javascript:void(0)" class="email-preview-cta" id="etPrevCta">${esc(tpl.ctaText)}</a>
              </div>
              <div class="email-preview-footer">
                Orbytes Global Solutions · Enterprise Marketing Platform<br/>
                This is a simulated email preview.
              </div>
            </div>
          </div>
        </div>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
        <button type="button" class="btn btn-primary" id="saveEtBtn">Save Email Template</button>`,
    });
    const sync = () => {
      document.getElementById('etPrevSubj').textContent = document.getElementById('etSubj').value;
      document.getElementById('etPrevPre').textContent = document.getElementById('etPre').value;
      document.getElementById('etPrevHead').textContent = document.getElementById('etHead').value;
      document.getElementById('etPrevBody').textContent = document.getElementById('etBody').value;
      document.getElementById('etPrevCta').textContent = document.getElementById('etCta').value || 'Learn More';
    };
    ['etSubj', 'etPre', 'etHead', 'etBody', 'etCta'].forEach((id) => document.getElementById(id).addEventListener('input', sync));
    document.getElementById('saveEtBtn').addEventListener('click', () => {
      const name = document.getElementById('etName').value.trim();
      if (!name) { toast('Validation error', 'Please enter a template name.', 'error'); return; }
      const obj = {
        id: tpl.id, name,
        category: document.getElementById('etCat').value,
        subject: document.getElementById('etSubj').value.trim(),
        preheader: document.getElementById('etPre').value.trim(),
        headline: document.getElementById('etHead').value.trim(),
        body: document.getElementById('etBody').value,
        ctaText: document.getElementById('etCta').value.trim() || 'Learn More',
        ctaUrl: '#cta',
        updated: 'Just now',
      };
      const idx = mockData.emailTemplates.findIndex((t) => t.id === tpl.id);
      if (idx >= 0) mockData.emailTemplates[idx] = obj;
      else mockData.emailTemplates.unshift(obj);
      closeModal();
      toast('Template saved', `${obj.name} saved successfully.`, 'success');
      rerender();
    });
  }

  /* ------------------------------------------------------------------------
     23. GLOBAL EVENT DELEGATION
     ------------------------------------------------------------------------ */
  function startCallTimer(q) {
    if (state.callIntervalId) clearInterval(state.callIntervalId);
    state.activeCallId = q.id;
    state.activeCallSeconds = 0;
    state.callIntervalId = setInterval(() => {
      state.activeCallSeconds += 1;
      const d = document.getElementById('dialerTimerDisplay');
      if (d) d.textContent = formatTimer(state.activeCallSeconds);
      const md = document.getElementById('modalCallTimer');
      if (md) md.textContent = formatTimer(state.activeCallSeconds);
    }, 1000);
    toast('Call started', `Connected with ${q.name} (simulated timer).`, 'success');
    rerender();
  }

  function endActiveCall() {
    const q = mockData.callQueue.find((x) => x.id === state.activeCallId) || mockData.callQueue[0];
    const notes = document.getElementById('callNotesInput')?.value?.trim() || 'Completed simulated outbound call.';
    if (state.callIntervalId) {
      clearInterval(state.callIntervalId);
      state.callIntervalId = null;
    }
    if (q) {
      mockData.callHistory.unshift({
        id: `CH-${Date.now().toString().slice(-4)}`,
        name: q.name, company: q.company, phone: q.phone,
        duration: formatTimer(state.activeCallSeconds),
        outcome: 'Follow-up', date: 'Just now', note: notes,
      });
    }
    state.activeCallId = null;
    state.activeCallSeconds = 0;
    closeModal();
    toast('Call ended', 'Logged call duration and notes to History.', 'info');
    rerender();
  }

  document.addEventListener('click', (e) => {
    const navEl = e.target.closest('[data-nav]');
    if (navEl) {
      closeDropdowns();
      navigate(navEl.dataset.nav);
      return;
    }

    const themeEl = e.target.closest('[data-theme]');
    if (themeEl) {
      applyTheme(themeEl.dataset.theme);
      toast('Theme updated', `Switched to ${themeEl.dataset.theme} mode.`, 'info');
      return;
    }

    const actEl = e.target.closest('[data-action]');
    if (!actEl) return;
    const action = actEl.dataset.action;

    switch (action) {
      case 'close-modal': closeModal(); break;
      case 'close-drawer': closeDrawer(); break;
      case 'open-user-metrics': closeDropdowns(); openUserMetricsDrawer(); break;
      case 'set-dash-range': state.dashboardRange = actEl.dataset.range; rerender(); break;
      case 'set-lead-view': state.leadView = actEl.dataset.view; rerender(); break;
      case 'set-lead-status': state.leadStatusFilter = actEl.dataset.status; state.leadPage = 1; rerender(); break;
      case 'sort-leads': {
        const f = actEl.dataset.field;
        if (state.leadSortField === f) state.leadSortDir = state.leadSortDir === 'asc' ? 'desc' : 'asc';
        else { state.leadSortField = f; state.leadSortDir = 'asc'; }
        rerender();
        break;
      }
      case 'lead-page': state.leadPage = Math.max(1, Number(actEl.dataset.page)); rerender(); break;
      case 'clear-lead-selection': state.selectedLeadIds.clear(); rerender(); break;
      case 'open-lead':
        e.preventDefault();
        state.selectedLeadId = actEl.dataset.id;
        state.leadDetailTab = 'profile';
        navigate('#/leads/detail');
        break;
      case 'preview-lead': {
        const l = mockData.leads.find((x) => x.id === actEl.dataset.id);
        if (!l) break;
        openDrawer({
          title: l.name,
          subtitle: `${l.title} · ${l.company}`,
          bodyHtml: `
            <div style="display:flex;gap:8px;margin-bottom:16px;">${statusBadge(l.status)} ${statusBadge(l.priority)}</div>
            <div class="info-grid" style="margin-bottom:18px;">
              <div><div class="info-item-label">Email</div><div class="info-item-value">${esc(l.email)}</div></div>
              <div><div class="info-item-label">Phone</div><div class="info-item-value">${esc(l.phone)}</div></div>
              <div><div class="info-item-label">Source</div><div class="info-item-value">${esc(l.source)}</div></div>
              <div><div class="info-item-label">Agent</div><div class="info-item-value">${esc(l.agent)}</div></div>
              <div><div class="info-item-label">Est. Value</div><div class="info-item-value">$${l.value.toLocaleString()}</div></div>
              <div><div class="info-item-label">Score</div><div class="info-item-value">${l.score}/100</div></div>
            </div>
            <div class="banner banner-info">${icon('clock')}<div><div class="banner-title">Follow-Up Due</div>${esc(l.followUpDue)}</div></div>`,
          footerHtml: `
            <button type="button" class="btn btn-secondary" data-action="close-drawer">Close</button>
            <button type="button" class="btn btn-primary" data-action="open-lead" data-id="${l.id}">Open Full Detail</button>`,
        });
        break;
      }
      case 'open-due-followups': {
        const due = mockData.leads.filter((l) => l.followUpDue.includes('Today') || l.followUpDue.includes('Tomorrow'));
        openDrawer({
          title: 'Due Follow-Ups',
          subtitle: `${due.length} leads requiring outreach soon`,
          bodyHtml: due.map((l) => `
            <div class="followup-item">
              <div><div class="cell-primary">${esc(l.name)}</div><div class="cell-sub">${esc(l.company)} · ${esc(l.followUpDue)}</div></div>
              <button type="button" class="btn btn-soft btn-sm" data-action="open-lead" data-id="${l.id}">View</button>
            </div>`).join(''),
          footerHtml: `<button type="button" class="btn btn-primary" data-action="close-drawer">Done</button>`,
        });
        break;
      }
      case 'open-bulk-edit':
        openModal({
          title: `Bulk Edit (${state.selectedLeadIds.size} Leads)`,
          bodyHtml: `
            <div class="form-group"><label class="form-label" for="bulkStatus">Update Status</label><select id="bulkStatus" class="select"><option value="">— No change —</option><option>New</option><option>Contacted</option><option>Qualified</option><option>Proposal</option><option>Won</option></select></div>
            <div class="form-group"><label class="form-label" for="bulkAgent">Reassign Agent</label><select id="bulkAgent" class="select"><option value="">— No change —</option>${mockData.agents.map((a) => `<option>${esc(a.name)}</option>`).join('')}</select></div>`,
          footerHtml: `
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="applyBulkBtn">Apply Updates</button>`,
        });
        document.getElementById('applyBulkBtn').addEventListener('click', () => {
          const st = document.getElementById('bulkStatus').value;
          const ag = document.getElementById('bulkAgent').value;
          mockData.leads.forEach((l) => {
            if (state.selectedLeadIds.has(l.id)) {
              if (st) l.status = st;
              if (ag) l.agent = ag;
            }
          });
          const cnt = state.selectedLeadIds.size;
          state.selectedLeadIds.clear();
          closeModal();
          toast('Bulk edit applied', `Updated ${cnt} lead record(s).`, 'success');
          rerender();
        });
        break;
      case 'open-add-lead':
        openModal({
          title: 'Add New Lead',
          bodyHtml: `
            <div class="form-row">
              <div class="form-group"><label class="form-label" for="nlName">Full Name *</label><input id="nlName" class="input" type="text" placeholder="e.g. Aisha Kapoor" /></div>
              <div class="form-group"><label class="form-label" for="nlCo">Company *</label><input id="nlCo" class="input" type="text" placeholder="e.g. Nova Systems" /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label" for="nlEmail">Email</label><input id="nlEmail" class="input" type="email" placeholder="aisha@nova-demo.example" /></div>
              <div class="form-group"><label class="form-label" for="nlPhone">Phone</label><input id="nlPhone" class="input" type="tel" placeholder="+91 98000 00000" /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label" for="nlSrc">Source</label><select id="nlSrc" class="select"><option>Search Ads</option><option>Email</option><option>WhatsApp</option><option>Referral</option><option>Social</option></select></div>
              <div class="form-group"><label class="form-label" for="nlPri">Priority</label><select id="nlPri" class="select"><option>Hot</option><option>High</option><option selected>Medium</option><option>Low</option></select></div>
            </div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="saveNlBtn">Create Lead</button>`,
        });
        document.getElementById('saveNlBtn').addEventListener('click', () => {
          const name = document.getElementById('nlName').value.trim();
          const company = document.getElementById('nlCo').value.trim();
          if (!name || !company) { toast('Missing fields', 'Name and Company are required.', 'error'); return; }
          mockData.leads.unshift({
            id: `LD-${1013 + mockData.leads.length}`, name, company,
            email: document.getElementById('nlEmail').value.trim() || 'contact@demo.example',
            phone: document.getElementById('nlPhone').value.trim() || '+91 98000 12345',
            source: document.getElementById('nlSrc').value, status: 'New',
            priority: document.getElementById('nlPri').value, agent: 'Priya Nair',
            lastActivity: 'Just now', score: 70, value: 25000, title: 'Decision Maker',
            city: 'Bengaluru', industry: 'Enterprise', followUpDue: 'Tomorrow, 11:00 AM', utm: 'manual / ui',
          });
          closeModal();
          toast('Lead created', `${name} added to the leads workspace.`, 'success');
          rerender();
        });
        break;
      case 'export-leads':
        exportCsvSim('mmm-leads.csv', ['ID', 'Name', 'Company', 'Email', 'Source', 'Status', 'Priority', 'Agent'], getFilteredLeads().map((l) => [l.id, l.name, l.company, l.email, l.source, l.status, l.priority, l.agent]));
        break;
      case 'set-lead-tab': state.leadDetailTab = actEl.dataset.tab; rerender(); break;
      case 'open-reassign-lead': {
        const l = mockData.leads.find((x) => x.id === actEl.dataset.id);
        openModal({
          title: `Reassign Lead — ${l.name}`,
          bodyHtml: `<div class="form-group"><label class="form-label" for="reagSel">Select New Agent</label><select id="reagSel" class="select">${mockData.agents.map((a) => `<option ${a.name === l.agent ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="doReassignBtn">Confirm Reassign</button>`,
        });
        document.getElementById('doReassignBtn').addEventListener('click', () => {
          l.agent = document.getElementById('reagSel').value;
          closeModal();
          toast('Lead reassigned', `${l.name} assigned to ${l.agent}.`, 'success');
          rerender();
        });
        break;
      }
      case 'disqualify-lead': {
        const l = mockData.leads.find((x) => x.id === actEl.dataset.id);
        if (l) { l.status = 'Disqualified'; toast('Lead disqualified', `${l.name} marked as Disqualified.`, 'warning'); rerender(); }
        break;
      }
      case 'set-campaign-status': state.campaignStatusFilter = actEl.dataset.status; rerender(); break;
      case 'open-campaign':
        e.preventDefault();
        state.selectedCampaignId = actEl.dataset.id;
        state.campaignDetailTab = 'overview';
        navigate('#/campaigns/detail');
        break;
      case 'set-campaign-tab': state.campaignDetailTab = actEl.dataset.tab; rerender(); break;
      case 'export-campaigns':
        exportCsvSim('mmm-campaigns.csv', ['ID', 'Name', 'Channel', 'Status', 'Budget', 'Spent', 'ROI'], mockData.campaigns.map((c) => [c.id, c.name, c.channel, c.status, c.budget, c.spent, c.roi]));
        break;
      case 'open-import-campaigns':
        openModal({
          title: 'Import Campaigns (Simulation)',
          bodyHtml: `<div class="form-group"><label class="form-label" for="impFile">Select CSV File</label><input id="impFile" class="input" type="file" accept=".csv" /></div><div class="form-hint">Client-side simulation: clicking Import validates format and adds a sample campaign record.</div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="doImportBtn">Import CSV</button>`,
        });
        document.getElementById('doImportBtn').addEventListener('click', () => {
          closeModal();
          toast('Import simulated', 'Campaign CSV validated (0 errors).', 'success');
        });
        break;
      case 'open-create-campaign':
        openModal({
          title: 'Create Campaign',
          bodyHtml: `
            <div class="form-group"><label class="form-label" for="ncName">Campaign Name *</label><input id="ncName" class="input" type="text" placeholder="e.g. Q1 Product Launch" /></div>
            <div class="form-row">
              <div class="form-group"><label class="form-label" for="ncObj">Objective</label><input id="ncObj" class="input" type="text" value="Lead Generation" /></div>
              <div class="form-group"><label class="form-label" for="ncCh">Channel</label><select id="ncCh" class="select"><option>Email</option><option>Search Ads</option><option>WhatsApp</option><option>SMS</option><option>Social</option></select></div>
            </div>
            <div class="form-group"><label class="form-label" for="ncBud">Budget (USD)</label><input id="ncBud" class="input" type="number" value="25000" min="1000" /></div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="saveNcBtn">Create Campaign</button>`,
        });
        document.getElementById('saveNcBtn').addEventListener('click', () => {
          const name = document.getElementById('ncName').value.trim();
          if (!name) { toast('Validation error', 'Campaign name is required.', 'error'); return; }
          mockData.campaigns.unshift({
            id: `CMP-${210 + mockData.campaigns.length}`, name,
            objective: document.getElementById('ncObj').value.trim() || 'Lead Generation',
            channel: document.getElementById('ncCh').value, status: 'Scheduled',
            budget: Number(document.getElementById('ncBud').value) || 25000, spent: 0,
            leads: 0, conversions: 0, roi: '—', start: 'Jan 05, 2027', end: 'Mar 31, 2027', accent: '#2563eb',
          });
          closeModal();
          toast('Campaign created successfully', `${name} added to directory.`, 'success');
          rerender();
        });
        break;
      case 'open-channel-send':
        openModal({
          title: `Channel Send — ${actEl.dataset.channel}`,
          bodyHtml: `<div class="form-group"><label class="form-label">Audience Segment</label><select class="select"><option>All Enrolled Recipients</option><option>Hot Priority Leads</option><option>Test List (Internal)</option></select></div><div class="banner banner-info">${icon('info')}<div>This is a frontend simulation. No external messages will be dispatched.</div></div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="confirmSendBtn">Dispatch Send</button>`,
        });
        document.getElementById('confirmSendBtn').addEventListener('click', () => {
          closeModal();
          toast('Broadcast queued', `${actEl.dataset.channel} send simulated successfully.`, 'success');
        });
        break;
      case 'open-enroll-dialog':
        openModal({
          title: 'Enroll Recipients',
          bodyHtml: `<div class="form-group"><label class="form-label">Select Leads Segment</label><select class="select"><option>Qualified Leads (Unenrolled)</option><option>Q4 Webinar Attendees</option><option>Manual Selection</option></select></div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="confirmEnrollBtn">Enroll</button>`,
        });
        document.getElementById('confirmEnrollBtn').addEventListener('click', () => {
          closeModal();
          toast('Recipients enrolled', '42 matching leads added to campaign.', 'success');
        });
        break;
      case 'open-placement-drawer':
        openDrawer({
          title: 'Media Placement',
          subtitle: actEl.dataset.media,
          bodyHtml: `<div class="info-grid"><div><div class="info-item-label">Placement Slot</div><div class="info-item-value">Hero Banner / Above Fold</div></div><div><div class="info-item-label">Approval</div><div class="info-item-value">${statusBadge('Approved')}</div></div><div><div class="info-item-label">Impressions</div><div class="info-item-value">48,200</div></div><div><div class="info-item-label">Click Rate</div><div class="info-item-value">3.9%</div></div></div>`,
          footerHtml: `<button type="button" class="btn btn-primary" data-action="close-drawer">Close</button>`,
        });
        break;
      case 'open-create-journey':
        openModal({
          title: 'Create Journey',
          bodyHtml: `<div class="form-group"><label class="form-label" for="njName">Journey Name *</label><input id="njName" class="input" type="text" placeholder="e.g. Trial Onboarding Sequence" /></div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="saveNjBtn">Create &amp; Open Builder</button>`,
        });
        document.getElementById('saveNjBtn').addEventListener('click', () => {
          const name = document.getElementById('njName').value.trim();
          if (!name) { toast('Validation error', 'Journey name is required.', 'error'); return; }
          const j = {
            id: `JRN-${305 + mockData.journeys.length}`, name, status: 'Draft', enrolled: 0, active: 0, completed: 0, completionRate: 0,
            steps: [
              { id: 's1', type: 'start', title: 'Trigger: Lead Created', detail: 'All inbound sources' },
              { id: 's2', type: 'action', title: 'Send Welcome Message', detail: 'Email / WhatsApp' },
              { id: 's3', type: 'end', title: 'Exit Journey', detail: 'Complete' },
            ],
          };
          mockData.journeys.unshift(j);
          closeModal();
          rerender();
          openFlowBuilderModal(j.id);
        });
        break;
      case 'open-flow-builder': openFlowBuilderModal(actEl.dataset.id); break;
      case 'journey-page': state.journeyEnrollPage = Math.max(1, Number(actEl.dataset.page)); rerender(); break;
      case 'set-call-tab': state.callTab = actEl.dataset.tab; rerender(); break;
      case 'select-queue': state.selectedQueueId = actEl.dataset.id; rerender(); break;
      case 'quick-call': state.selectedQueueId = actEl.dataset.id; navigate('#/call-queue'); break;
      case 'nav-call-queue': navigate('#/call-queue'); break;
      case 'start-call': {
        const q = mockData.callQueue.find((x) => x.id === state.selectedQueueId) || mockData.callQueue[0];
        if (q) startCallTimer(q);
        break;
      }
      case 'end-call': endActiveCall(); break;
      case 'reschedule-call':
        toast('Call rescheduled', 'Moved to tomorrow morning queue (simulated).', 'info');
        break;
      case 'open-ongoing-call-modal': {
        const q = mockData.callQueue.find((x) => x.id === state.activeCallId) || mockData.callQueue[0];
        openModal({
          title: 'Ongoing Call Session',
          subtitle: `${q.name} · ${q.company}`,
          bodyHtml: `<div style="text-align:center;padding:24px 0;"><div class="live-pill" style="background:var(--mmo-success-bg);color:var(--mmo-success-deep);"><span class="live-dot active"></span>Live Connected</div><div class="dialer-timer" id="modalCallTimer" style="color:var(--mmo-text);margin:14px 0;">${formatTimer(state.activeCallSeconds)}</div><p style="color:var(--mmo-text-muted);">${esc(q.phone)} · ${esc(q.purpose)}</p></div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Minimize</button><button type="button" class="btn btn-danger" data-action="end-call">${icon('call-end')} End Call</button>`,
        });
        break;
      }
      case 'reward-status': {
        const rw = mockData.rewards.find((x) => x.id === actEl.dataset.id);
        if (rw) {
          rw.status = actEl.dataset.status;
          toast(`Reward ${rw.status.toLowerCase()}`, `${rw.partner} (${rw.amount}) marked as ${rw.status}.`, rw.status === 'Rejected' ? 'warning' : 'success');
          rerender();
        }
        break;
      }
      case 'open-rewards-drawer': {
        const pending = mockData.rewards.filter((r) => r.status === 'Pending');
        openDrawer({
          title: 'Pending Rewards Queue',
          subtitle: `${pending.length} awaiting action`,
          bodyHtml: pending.length ? pending.map((rw) => `
            <div class="card" style="margin-bottom:12px;"><div class="card-body">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>${esc(rw.partner)}</strong><strong>${esc(rw.amount)}</strong></div>
              <div class="cell-sub" style="margin-bottom:10px;">Lead: ${esc(rw.lead)} · ${esc(rw.date)}</div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-success btn-sm" data-action="reward-status" data-id="${rw.id}" data-status="Approved">Approve</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="reward-status" data-id="${rw.id}" data-status="Rejected">Reject</button>
              </div>
            </div></div>`).join('') : `<div class="empty-state"><h3>All caught up</h3><p>No pending referral rewards.</p></div>`,
          footerHtml: `<button type="button" class="btn btn-primary" data-action="close-drawer">Close</button>`,
        });
        break;
      }
      case 'open-route-drawer': {
        const a = mockData.agents.find((x) => x.id === actEl.dataset.id);
        if (!a) break;
        openDrawer({
          title: `Agent Route — ${a.name}`,
          subtitle: a.region,
          bodyHtml: `
            <div class="banner banner-info">${icon('field-ops')}<div>Live GPS tracking is managed in <strong>Manage My Time Live Location</strong>.</div></div>
            <div class="card"><div class="card-body">
              <div class="info-grid">
                <div><div class="info-item-label">Territory</div><div class="info-item-value">${esc(a.region)}</div></div>
                <div><div class="info-item-label">Assigned Leads</div><div class="info-item-value">${a.leads} / ${a.capacity}</div></div>
                <div><div class="info-item-label">Conversion Rate</div><div class="info-item-value">${esc(a.convRate)}</div></div>
                <div><div class="info-item-label">Availability</div><div class="info-item-value">${esc(a.status)}</div></div>
              </div>
            </div></div>`,
          footerHtml: `<a href="#/field-operations" class="btn btn-secondary" data-action="close-drawer">Field Ops Notice</a><button type="button" class="btn btn-primary" data-action="close-drawer">Close</button>`,
        });
        break;
      }
      case 'launch-time-app':
        toast('Redirect simulated', 'Would open Manage My Time Live Location in your Orbytes suite.', 'info');
        break;
      case 'set-channel-filter': state.channelFilter = actEl.dataset.filter; rerender(); break;
      case 'verify-gateway': {
        const g = mockData.channels.find((x) => x.id === actEl.dataset.id);
        if (g) { g.lastVerified = 'Just now'; if (g.status === 'Warning') g.status = 'Connected'; toast('Channel verified', `${g.name} handshake succeeded (mock).`, 'success'); rerender(); }
        break;
      }
      case 'toggle-gateway': {
        const g = mockData.channels.find((x) => x.id === actEl.dataset.id);
        if (g) { g.status = g.status === 'Disabled' ? 'Connected' : 'Disabled'; toast('Gateway updated', `${g.name} is now ${g.status}.`, 'info'); rerender(); }
        break;
      }
      case 'open-replace-token': {
        const g = mockData.channels.find((x) => x.id === actEl.dataset.id);
        openModal({
          title: `Replace Token — ${g.name}`,
          subtitle: 'Write-only security input. Existing tokens are never displayed.',
          bodyHtml: `
            <div class="banner banner-warning">${icon('shield')}<div>Enter a new credential token below. The previous value cannot be viewed or recovered.</div></div>
            <div class="form-group">
              <label class="form-label" for="newTokenInput">New API Token (Write-Only)</label>
              <input id="newTokenInput" class="input mono" type="password" autocomplete="new-password" placeholder="Paste new token..." />
            </div>`,
          footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="button" class="btn btn-primary" id="saveTokenBtn">Rotate Token</button>`,
        });
        document.getElementById('saveTokenBtn').addEventListener('click', () => {
          const val = document.getElementById('newTokenInput').value;
          if (val.length < 6) { toast('Invalid token', 'Enter at least 6 characters (simulation).', 'error'); return; }
          g.lastVerified = 'Just now';
          document.getElementById('newTokenInput').value = '';
          closeModal();
          toast('Token replaced', `Rotated write-only credential for ${g.name}.`, 'success');
          rerender();
        });
        break;
      }
      case 'set-outreach-channel': state.outreachChannel = actEl.dataset.channel; rerender(); break;
      case 'open-outreach-editor': openOutreachEditor(actEl.dataset.id); break;
      case 'duplicate-outreach': {
        const t = mockData.outreachTemplates.find((x) => x.id === actEl.dataset.id);
        if (t) { mockData.outreachTemplates.unshift({ ...t, id: `OT-${Date.now()}`, name: `${t.name} (Copy)`, updated: 'Just now' }); toast('Template duplicated', `Created copy of ${t.name}.`, 'success'); rerender(); }
        break;
      }
      case 'preview-outreach': {
        const t = mockData.outreachTemplates.find((x) => x.id === actEl.dataset.id);
        if (!t) break;
        openModal({
          title: t.name,
          subtitle: `${t.channel} · ${t.category}`,
          bodyHtml: `<div class="editor-desk" style="border-radius:10px;"><div class="paper-preview"><h3 style="font-size:18px;font-weight:700;margin-bottom:10px;">${esc(t.title)}</h3><div style="white-space:pre-line;line-height:1.65;">${esc(t.body)}</div></div></div>`,
          footerHtml: `<button type="button" class="btn btn-primary" data-action="close-modal">Close Preview</button>`,
        });
        break;
      }
      case 'set-email-category': state.emailCategory = actEl.dataset.category; rerender(); break;
      case 'open-email-editor': openEmailEditor(actEl.dataset.id); break;
      case 'duplicate-email': {
        const t = mockData.emailTemplates.find((x) => x.id === actEl.dataset.id);
        if (t) { mockData.emailTemplates.unshift({ ...t, id: `ET-${Date.now()}`, name: `${t.name} (Copy)`, updated: 'Just now' }); toast('Email duplicated', `Created copy of ${t.name}.`, 'success'); rerender(); }
        break;
      }
      case 'preview-email': {
        const t = mockData.emailTemplates.find((x) => x.id === actEl.dataset.id);
        if (!t) break;
        openModal({
          title: t.name,
          subtitle: t.subject,
          size: 'modal-lg',
          bodyHtml: `
            <div class="editor-desk" style="border-radius:10px;">
              <div class="email-paper-preview">
                <div class="email-preview-banner"><div style="font-size:11px;color:#7dd3fc;font-weight:700;">ORBYTES GLOBAL SOLUTIONS</div><div style="font-size:16px;font-weight:700;">Manage My Marketing</div></div>
                <div class="email-preview-body"><h3 style="font-size:20px;font-weight:700;margin-bottom:10px;">${esc(t.headline)}</h3><div style="white-space:pre-line;">${esc(t.body)}</div><a href="javascript:void(0)" class="email-preview-cta">${esc(t.ctaText)}</a></div>
                <div class="email-preview-footer">Manage My Marketing v0.2.0 · Simulated Email Preview</div>
              </div>
            </div>`,
          footerHtml: `<button type="button" class="btn btn-primary" data-action="close-modal">Close Preview</button>`,
        });
        break;
      }
      default: break;
    }
  });

  function closeDropdowns() {
    document.getElementById('notifDropdown').classList.remove('open');
    document.getElementById('profileDropdown').classList.remove('open');
    document.getElementById('globalSearchResults').classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     24. INITIALIZATION
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');

    const shell = document.getElementById('appShell');
    const scrim = document.getElementById('sidebarScrim');

    document.getElementById('sidebarCollapseBtn').addEventListener('click', () => {
      shell.classList.toggle('sidebar-collapsed');
    });

    document.getElementById('sidebarToggleBtn').addEventListener('click', () => {
      if (window.innerWidth < 768) {
        const open = shell.classList.toggle('mobile-nav-open');
        scrim.classList.toggle('open', open);
      } else {
        shell.classList.toggle('sidebar-collapsed');
      }
    });

    scrim.addEventListener('click', () => {
      shell.classList.remove('mobile-nav-open');
      scrim.classList.remove('open');
    });

    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('drawerCloseBtn').addEventListener('click', closeDrawer);
    document.getElementById('modalScrim').addEventListener('click', (e) => { if (e.target.id === 'modalScrim') closeModal(); });
    document.getElementById('drawerScrim').addEventListener('click', (e) => { if (e.target.id === 'drawerScrim') closeDrawer(); });

    document.getElementById('notifBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = document.getElementById('notifDropdown');
      const willOpen = !dd.classList.contains('open');
      closeDropdowns();
      dd.classList.toggle('open', willOpen);
    });

    document.getElementById('profileBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = document.getElementById('profileDropdown');
      const willOpen = !dd.classList.contains('open');
      closeDropdowns();
      dd.classList.toggle('open', willOpen);
    });

    document.getElementById('helpBtn').addEventListener('click', () => {
      openModal({
        title: 'Keyboard Shortcuts & Help',
        subtitle: 'Manage My Marketing v0.2.0',
        bodyHtml: `
          <div class="gateway-meta-list">
            <div class="gateway-meta-row"><span>Focus Global Search</span><span class="mono">/</span></div>
            <div class="gateway-meta-row"><span>Close Modal / Drawer / Menu</span><span class="mono">ESC</span></div>
            <div class="gateway-meta-row"><span>Switch Routes</span><span>Sidebar or URL Hash</span></div>
          </div>
          <p class="form-hint" style="margin-top:12px;">All operations use client-side mock data. No backend or internet connection is required.</p>`,
        footerHtml: `<button type="button" class="btn btn-primary" data-action="close-modal">Got it</button>`,
      });
    });

    // Global Search
    const gsInput = document.getElementById('globalSearchInput');
    const gsResults = document.getElementById('globalSearchResults');
    gsInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) { gsResults.classList.remove('open'); return; }
      const hits = [
        ...mockData.leads.filter((l) => `${l.name} ${l.company}`.toLowerCase().includes(q)).slice(0, 4).map((l) => ({ title: l.name, sub: `Lead · ${l.company}`, go: () => { state.selectedLeadId = l.id; navigate('#/leads/detail'); } })),
        ...mockData.campaigns.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 3).map((c) => ({ title: c.name, sub: `Campaign · ${c.channel}`, go: () => { state.selectedCampaignId = c.id; navigate('#/campaigns/detail'); } })),
        ...mockData.emailTemplates.filter((t) => t.name.toLowerCase().includes(q)).slice(0, 2).map((t) => ({ title: t.name, sub: 'Email Template', go: () => navigate('#/email-templates') })),
      ];
      gsResults.innerHTML = hits.length
        ? hits.map((h, i) => `<button type="button" class="search-result-item" data-gs-idx="${i}"><div><div class="search-result-title">${esc(h.title)}</div><div class="search-result-sub">${esc(h.sub)}</div></div></button>`).join('')
        : `<div style="padding:12px;text-align:center;font-size:12px;color:var(--mmo-text-muted);">No matching records</div>`;
      gsResults.classList.add('open');
      gsResults.querySelectorAll('[data-gs-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          hits[Number(btn.dataset.gsIdx)].go();
          gsInput.value = '';
          gsResults.classList.remove('open');
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.global-search-wrap') && !e.target.closest('.profile-menu-wrap') && !e.target.closest('#notifBtn') && !e.target.closest('#notifDropdown')) {
        closeDropdowns();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
        closeDropdowns();
        shell.classList.remove('mobile-nav-open');
        scrim.classList.remove('open');
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        gsInput.focus();
      }
    });

    const defaultRoute = document.body.dataset.initialRoute || '#/dashboard';
    window.addEventListener('hashchange', () => navigate(location.hash || defaultRoute));
    navigate(location.hash || defaultRoute);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
