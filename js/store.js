(function () {
  window.MMM = window.MMM || {};
  const STORAGE_KEY = 'ssme_marketing_demo_v1';

  function createInitialState() {
    const now = new Date();
    const ago = (hrs) => new Date(now.getTime() - hrs * 3600 * 1000).toISOString();
    const ahead = (days) => new Date(now.getTime() + days * 86400 * 1000).toISOString().slice(0, 10);

    return {
      settings: {
        organization: 'Orbytes Global Solutions',
        workspace: 'SSME',
        currency: 'INR',
        theme: 'light',
        apiBaseUrl: 'https://api.orbytes.local/ssme/v1',
        dashboardWidgets: {
          kpis: true,
          revenueChart: true,
          leadAcqChart: true,
          pipelineChart: true,
          sourcesChart: true,
          campaignChart: true,
          channelChart: true
        }
      },
      integrations: [
        {
          id: 'email',
          name: 'Email Senders',
          category: 'Email',
          platforms: ['Gmail', 'Outlook', 'SMTP'],
          description: 'Configure verified SMTP, Gmail, or Outlook senders with warmup and domain authentication.',
          status: 'Connected',
          features: ['Sender Configuration', 'Email Warmup Settings', 'Sender Verification', 'Email Delivery Settings', 'Domain Authentication Status', 'Sender Management'],
          config: {
            senderName: 'Orbytes Growth Desk',
            emailAddress: 'growth@orbytesglobal.com',
            provider: 'SMTP',
            smtpHost: 'smtp.orbytesglobal.com',
            smtpPort: '587',
            username: 'growth@orbytesglobal.com',
            spfStatus: 'Verified',
            dkimStatus: 'Verified'
          },
          updatedAt: ago(18)
        },
        {
          id: 'whatsapp',
          name: 'WhatsApp Business',
          category: 'Messaging',
          platforms: ['WhatsApp Cloud'],
          description: 'Connect your official WhatsApp Business number for template messaging and unified inbox replies.',
          status: 'Connected',
          features: ['Business Number', 'Display Name', 'Message Templates', 'Messaging Configuration', 'Business Profile', 'Reply Management'],
          config: {
            businessName: 'Orbytes Global Solutions',
            phoneNumber: '9876543210',
            countryCode: '+91',
            businessId: 'WABA-SSME-49021',
            connectionStatus: 'Verified Business Account'
          },
          updatedAt: ago(12)
        },
        {
          id: 'voice',
          name: 'Voice Call Configuration',
          category: 'Voice',
          platforms: ['Cloud Telephony'],
          description: 'Set up outbound calling numbers, business calling hours, and regional language preferences.',
          status: 'Attention Required',
          features: ['Calling Number', 'Calling Hours', 'Language Preference', 'Call Scheduling', 'Call History', 'Provider Settings'],
          config: {
            callingNumber: '+91 80 4567 8900',
            callingHours: '09:30 AM - 06:30 PM IST',
            language: 'English',
            provider: 'Exotel Enterprise',
            recordingConsent: 'Enabled'
          },
          updatedAt: ago(8)
        },
        {
          id: 'linkedin',
          name: 'LinkedIn',
          category: 'Social',
          platforms: ['LinkedIn Pages'],
          description: 'Publish B2B thought leadership, manage sponsored campaigns, and track social analytics.',
          status: 'Connected',
          features: ['Business Profile', 'Publishing Settings', 'Campaign Management', 'Social Analytics'],
          config: {
            pageName: 'Orbytes Global Solutions',
            pageId: 'LI-ORBYTES-8821',
            autoPublish: 'Enabled'
          },
          updatedAt: ago(24)
        },
        {
          id: 'instagram',
          name: 'Instagram',
          category: 'Social',
          platforms: ['Instagram Business'],
          description: 'Schedule reels and carousels, monitor DMs in Unified Inbox, and track engagement.',
          status: 'Not Connected',
          features: ['Business Account', 'Publishing Settings', 'Content Management', 'Account Status'],
          config: {
            handle: '',
            accountId: '',
            publishingMode: 'Manual Review'
          },
          updatedAt: ago(72)
        },
        {
          id: 'facebook',
          name: 'Facebook',
          category: 'Social',
          platforms: ['Facebook Pages'],
          description: 'Connect your enterprise Facebook Page for scheduled posts and lead ad synchronization.',
          status: 'Not Connected',
          features: ['Page Connection', 'Publishing Configuration', 'Campaign Settings'],
          config: {
            pageName: '',
            pageId: ''
          },
          updatedAt: ago(72)
        },
        {
          id: 'youtube',
          name: 'YouTube',
          category: 'Social',
          platforms: ['YouTube Studio'],
          description: 'Manage product demo video releases, channel metadata, and campaign attribution.',
          status: 'Not Connected',
          features: ['Channel Information', 'Publishing Configuration', 'Video Management'],
          config: {
            channelName: '',
            channelId: ''
          },
          updatedAt: ago(96)
        },
        {
          id: 'sms',
          name: 'SMS Gateway',
          category: 'Messaging',
          platforms: ['DLT / SMPP'],
          description: 'Configure DLT-compliant transactional and promotional SMS sender IDs and delivery routes.',
          status: 'Connected',
          features: ['Sender ID', 'Message Configuration', 'Provider Information', 'Delivery Status'],
          config: {
            senderId: 'ORBYTE',
            provider: 'MSG91 Enterprise',
            dltEntityId: '1101598230000412',
            deliveryStatus: 'Operational (99.2%)'
          },
          updatedAt: ago(6)
        }
      ],
      activityLogs: [
        { id: 'log_1', action: 'Configuration updated', target: 'Email Senders (SMTP)', detail: 'Verified SPF & DKIM records for orbytesglobal.com', timestamp: ago(18) },
        { id: 'log_2', action: 'Connection created', target: 'WhatsApp Business', detail: 'Connected +91 9876543210 (WABA-SSME-49021)', timestamp: ago(12) },
        { id: 'log_3', action: 'Settings changed', target: 'Voice Call Configuration', detail: 'Calling hours updated; provider webhook pending verification', timestamp: ago(8) },
        { id: 'log_4', action: 'Connection created', target: 'SMS Gateway', detail: 'DLT Sender ID ORBYTE activated', timestamp: ago(6) }
      ],
      leads: [
        { id: 'lead_1', name: 'Rohan Mehta', company: 'FinEdge Technologies', email: 'rohan@finedge.in', phone: '+91 98201 44120', stage: 'Qualified', priority: 'High', score: 88, value: 420000, source: 'LinkedIn', owner: 'Aarav Kapoor', lastContact: ago(4), notes: 'Interested in multi-channel enterprise rollout.' },
        { id: 'lead_2', name: 'Priya Nair', company: 'Kaveri Logistics', email: 'priya.nair@kaverilogistics.com', phone: '+91 98450 22910', stage: 'Proposal', priority: 'High', score: 92, value: 680000, source: 'Email', owner: 'Neha Sharma', lastContact: ago(9), notes: 'Requested Q1 pricing proposal for 120 seats.' },
        { id: 'lead_3', name: 'Vikram Singh', company: 'Apex Retail Group', email: 'vikram@apexretail.in', phone: '+91 98111 77432', stage: 'New', priority: 'Medium', score: 65, value: 250000, source: 'WhatsApp', owner: 'Aarav Kapoor', lastContact: ago(2), notes: 'Inbound WhatsApp inquiry from product webinar.' },
        { id: 'lead_4', name: 'Ananya Iyer', company: 'Veda Health Systems', email: 'ananya@vedahealth.org', phone: '+91 99002 18455', stage: 'Negotiation', priority: 'High', score: 95, value: 940000, source: 'Referral', owner: 'Siddharth Rao', lastContact: ago(16), notes: 'Legal review of MSA in progress.' },
        { id: 'lead_5', name: 'Karthik Verma', company: 'NovaBuild Infra', email: 'k.verma@novabuild.co', phone: '+91 97654 31009', stage: 'Contacted', priority: 'Low', score: 54, value: 180000, source: 'Instagram', owner: 'Neha Sharma', lastContact: ago(30), notes: 'Follow-up scheduled next week.' },
        { id: 'lead_6', name: 'Meera Krishnan', company: 'BluePeak SaaS', email: 'meera@bluepeaksaas.io', phone: '+91 98804 55321', stage: 'Converted', priority: 'High', score: 98, value: 750000, source: 'LinkedIn', owner: 'Aarav Kapoor', lastContact: ago(48), notes: 'Signed annual SSME Enterprise plan.' }
      ],
      approvals: [
        {
          id: 'appr_1',
          leadId: 'lead_6',
          leadName: 'Meera Krishnan',
          status: 'Completed',
          createdAt: ago(52),
          steps: [
            { id: 'st_1', title: 'Lead Approved', done: true, completedAt: ago(52) },
            { id: 'st_2', title: 'Welcome Message', done: true, completedAt: ago(51) },
            { id: 'st_3', title: 'Introduction Call', done: true, completedAt: ago(50) },
            { id: 'st_4', title: 'Qualification', done: true, completedAt: ago(49) },
            { id: 'st_5', title: 'Conversion', done: true, completedAt: ago(48) }
          ]
        }
      ],
      customers: [
        { id: 'cust_1', name: 'Meera Krishnan', company: 'BluePeak SaaS', email: 'meera@bluepeaksaas.io', phone: '+91 98804 55321', tier: 'Enterprise', status: 'Active', ltv: 750000, joinedAt: ago(48) },
        { id: 'cust_2', name: 'Devansh Kulkarni', company: 'Sahyadri Foods', email: 'devansh@sahyadrifoods.in', phone: '+91 98220 91823', tier: 'Growth', status: 'Active', ltv: 410000, joinedAt: ago(400) },
        { id: 'cust_3', name: 'Shruti Joshi', company: 'Orbit EduTech', email: 'shruti@orbitedu.com', phone: '+91 97112 64501', tier: 'Enterprise', status: 'Active', ltv: 890000, joinedAt: ago(720) }
      ],
      campaigns: [
        { id: 'camp_1', name: 'Q4 Enterprise Growth Summit', channel: 'Email', status: 'Active', scheduleDate: ahead(2), recipients: 2400, sent: 2400, delivered: 2352, opened: 1410, clicked: 486, conversions: 64 },
        { id: 'camp_2', name: 'WhatsApp Product Walkthrough', channel: 'WhatsApp', status: 'Active', scheduleDate: ahead(1), recipients: 850, sent: 850, delivered: 842, opened: 730, clicked: 312, conversions: 49 },
        { id: 'camp_3', name: 'LinkedIn B2B CFO Outreach', channel: 'LinkedIn', status: 'Paused', scheduleDate: ahead(5), recipients: 1200, sent: 620, delivered: 615, opened: 290, clicked: 94, conversions: 18 },
        { id: 'camp_4', name: 'Festival Renewal SMS Blast', channel: 'SMS', status: 'Completed', scheduleDate: ago(72).slice(0, 10), recipients: 3100, sent: 3100, delivered: 3069, opened: 2400, clicked: 520, conversions: 72 }
      ],
      conversations: [
        { id: 'conv_1', contactName: 'Rohan Mehta', company: 'FinEdge Technologies', channel: 'WhatsApp', stage: 'Qualified', unread: 2, archived: false, notes: 'Prefers afternoon calls.', lastMessageAt: ago(1) },
        { id: 'conv_2', contactName: 'Priya Nair', company: 'Kaveri Logistics', channel: 'Email', stage: 'Proposal', unread: 0, archived: false, notes: 'Sent enterprise deck v3.', lastMessageAt: ago(5) },
        { id: 'conv_3', contactName: 'Vikram Singh', company: 'Apex Retail Group', channel: 'LinkedIn', stage: 'New', unread: 1, archived: false, notes: 'Connected via webinar.', lastMessageAt: ago(2) }
      ],
      messages: [
        { id: 'msg_1', conversationId: 'conv_1', sender: 'inbound', text: 'Hi team, can you share the SSME onboarding timeline?', timestamp: ago(2) },
        { id: 'msg_2', conversationId: 'conv_1', sender: 'outbound', text: 'Hello Rohan! Typical enterprise onboarding takes 5 business days.', timestamp: ago(1.5) },
        { id: 'msg_3', conversationId: 'conv_1', sender: 'inbound', text: 'Great, let us schedule a call for Thursday at 3 PM.', timestamp: ago(1) },
        { id: 'msg_4', conversationId: 'conv_2', sender: 'outbound', text: 'Hi Priya, please find the updated proposal attached.', timestamp: ago(5) },
        { id: 'msg_5', conversationId: 'conv_3', sender: 'inbound', text: 'Interested in learning more about Manage My Marketing.', timestamp: ago(2) }
      ],
      journeys: [
        {
          id: 'jrn_1',
          name: 'Enterprise Lead Welcome Flow',
          status: 'Active',
          runs: 148,
          nodes: [
            { id: 'n1', type: 'Trigger', label: 'New Lead Created' },
            { id: 'n2', type: 'Email', label: 'Send Welcome Email' },
            { id: 'n3', type: 'Wait', label: 'Wait 2 Days' },
            { id: 'n4', type: 'Condition', label: 'Opened Email?' },
            { id: 'n5', type: 'WhatsApp', label: 'Send WhatsApp Follow-up' },
            { id: 'n6', type: 'Assign Manager', label: 'Assign Regional AE' },
            { id: 'n7', type: 'End', label: 'Journey Complete' }
          ],
          history: [
            { timestamp: ago(3), summary: 'Executed rule-based simulation for 12 leads' },
            { timestamp: ago(24), summary: 'Activated journey by Aarav Kapoor' }
          ]
        },
        {
          id: 'jrn_2',
          name: 'Proposal Follow-up Sequence',
          status: 'Paused',
          runs: 64,
          nodes: [
            { id: 'n1', type: 'Trigger', label: 'Stage = Proposal' },
            { id: 'n2', type: 'Wait', label: 'Wait 3 Days' },
            { id: 'n3', type: 'Update Lead', label: 'Increase Score +10' },
            { id: 'n4', type: 'End', label: 'End' }
          ],
          history: [
            { timestamp: ago(48), summary: 'Paused for Q1 template refresh' }
          ]
        }
      ],
      calls: [
        { id: 'call_1', contactName: 'Rohan Mehta', phone: '+91 98201 44120', purpose: 'Discovery & Demo', language: 'English', schedule: ahead(1) + ' 15:00', priority: 'High', status: 'Queued', durationSec: 0, notes: 'Confirm team size and CRM integration needs.' },
        { id: 'call_2', contactName: 'Ananya Iyer', phone: '+91 99002 18455', purpose: 'Contract Review', language: 'Hinglish', schedule: ahead(0) + ' 17:30', priority: 'High', status: 'Queued', durationSec: 0, notes: 'Discuss SLA terms.' },
        { id: 'call_3', contactName: 'Meera Krishnan', phone: '+91 98804 55321', purpose: 'Onboarding Kickoff', language: 'Tamil', schedule: ago(24).slice(0, 16).replace('T', ' '), priority: 'Medium', status: 'Completed', durationSec: 425, notes: 'Kickoff completed, access provisioned.' }
      ],
      referrers: [
        { id: 'ref_1', name: 'Arjun Deshmukh', company: 'ScaleUp Advisory', email: 'arjun@scaleup.in', code: 'ORBYTES-ARJUN', clicks: 412, signups: 38, conversions: 11, rewardPerConv: 15000, paidAmount: 120000, pendingPayout: 45000, status: 'Active' },
        { id: 'ref_2', name: 'Sneha Patel', company: 'GrowthCraft Partners', email: 'sneha@growthcraft.co', code: 'ORBYTES-SNEHA', clicks: 295, signups: 24, conversions: 7, rewardPerConv: 15000, paidAmount: 75000, pendingPayout: 30000, status: 'Active' },
        { id: 'ref_3', name: 'Kabir Malhotra', company: 'Nexus Consulting', email: 'kabir@nexusconsult.in', code: 'ORBYTES-KABIR', clicks: 180, signups: 14, conversions: 4, rewardPerConv: 15000, paidAmount: 60000, pendingPayout: 0, status: 'Paid' }
      ],
      tasks: [
        { id: 'task_1', title: 'Finalize Q1 Email Warmup Schedule', assignee: 'Neha Sharma', category: 'Campaign', priority: 'High', deadline: ahead(2), status: 'In Progress', history: ['Created by Aarav Kapoor', 'Assigned to Neha Sharma'] },
        { id: 'task_2', title: 'Publish LinkedIn Case Study Carousel', assignee: 'Riya Sen', category: 'Social Media', priority: 'Medium', deadline: ahead(3), status: 'Pending', history: ['Created by Aarav Kapoor'] },
        { id: 'task_3', title: 'Follow up with Kaveri Logistics Proposal', assignee: 'Siddharth Rao', category: 'Lead Follow-up', priority: 'High', deadline: ahead(1), status: 'Pending', history: ['Linked to Lead: Priya Nair'] },
        { id: 'task_4', title: 'Monthly Attribution & ROI Deck', assignee: 'Aarav Kapoor', category: 'Reporting', priority: 'Medium', deadline: ahead(5), status: 'Completed', history: ['Completed ahead of schedule'] }
      ],
      templates: [
        { id: 'tpl_1', kind: 'email', name: 'Enterprise Welcome Email', category: 'Onboarding', subject: 'Welcome to Orbytes SSME, {{first_name}}!', body: 'Hi {{first_name}},\n\nThank you for connecting with Orbytes Global Solutions on behalf of {{company}}. Your dedicated workspace is ready.\n\nWe will reach out via {{email}} or {{phone}} shortly.\n\nBest regards,\nSSME Growth Team' },
        { id: 'tpl_2', kind: 'email', name: 'Proposal Follow-Up', category: 'Sales', subject: 'Quick follow-up on {{company}} marketing proposal', body: 'Hi {{first_name}},\n\nJust checking in regarding the proposal sent to {{company}}. Let us know if you would like a walkthrough.\n\nRegards,\nOrbytes Global Solutions' },
        { id: 'tpl_3', kind: 'outreach', name: 'WhatsApp Intro Message', category: 'WhatsApp', subject: 'WhatsApp Greeting', body: 'Hello {{first_name}}! Thanks for your interest from {{company}}. Would you like a 15-min SSME demo? Reply YES to schedule on {{phone}}.' },
        { id: 'tpl_4', kind: 'outreach', name: 'LinkedIn Executive Connect', category: 'LinkedIn', subject: 'LinkedIn Connection Note', body: 'Hi {{first_name}}, great connecting with leaders at {{company}}. Happy to share how Orbytes SSME unifies multi-channel marketing.' }
      ],
      socialPosts: [
        { id: 'soc_1', platform: 'LinkedIn', title: '2026 Enterprise Omnichannel Benchmark', content: 'How Orbytes SSME teams unify Email, WhatsApp, and Voice.', date: ahead(1), time: '10:30', status: 'Scheduled' },
        { id: 'soc_2', platform: 'Instagram', title: 'Behind the Scenes: SSME Product Launch', content: 'Swipe through our 2026 Enterprise Edition UI highlights.', date: ahead(3), time: '14:00', status: 'Scheduled' },
        { id: 'soc_3', platform: 'YouTube', title: 'Channel Connections Walkthrough (4 min)', content: 'Step-by-step guide to connecting Email, WhatsApp & SMS.', date: ahead(0), time: '11:00', status: 'Published' },
        { id: 'soc_4', platform: 'X', title: 'New Release: Unified Inbox 2.0', content: 'Manage WhatsApp, Email & LinkedIn DMs in one place.', date: ahead(5), time: '16:00', status: 'Draft' }
      ],
      notifications: [
        { id: 'notif_1', title: 'Voice Call Configuration needs attention', message: 'Webhook verification pending for +91 80 4567 8900', time: ago(2), read: false, route: 'integrations' },
        { id: 'notif_2', title: 'New high-score lead: Ananya Iyer (95)', message: 'Veda Health Systems moved to Negotiation stage', time: ago(5), read: false, route: 'leads' },
        { id: 'notif_3', title: 'Q4 Enterprise Growth Summit active', message: '2,352 simulated deliveries recorded', time: ago(12), read: true, route: 'campaigns' }
      ]
    };
  }

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = createInitialState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
        return init;
      }
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to parse localStorage, resetting to initial state.', e);
      return createInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to persist state:', e);
    }
    listeners.forEach((fn) => {
      try { fn(state); } catch (err) { console.error(err); }
    });
  }

  const Store = {
    STORAGE_KEY,
    getState() {
      return state;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    update(mutator) {
      mutator(state);
      saveState();
    },
    resetDemoData() {
      state = createInitialState();
      saveState();
    },
    addActivityLog(action, target, detail) {
      Store.update((s) => {
        s.activityLogs.unshift({
          id: window.MMM.Utils.uid('log'),
          action,
          target,
          detail,
          timestamp: new Date().toISOString()
        });
        s.activityLogs = s.activityLogs.slice(0, 40);
      });
    },
    addNotification(title, message, route = 'dashboard') {
      Store.update((s) => {
        s.notifications.unshift({
          id: window.MMM.Utils.uid('notif'),
          title,
          message,
          time: new Date().toISOString(),
          read: false,
          route
        });
        s.notifications = s.notifications.slice(0, 25);
      });
    }
  };

  window.MMM.Store = Store;
})();
