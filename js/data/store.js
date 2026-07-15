// ============================================================
// CRM DASHBOARD — DATA STORE
// In-memory data for demo mode + Supabase client
// ============================================================

import CONFIG from '../config.js';

// ============================================================
// DEMO DATA (mirrors seed.sql)
// ============================================================

const USERS = [
  { id: 'u1', name: 'Sarah Chen', email: 'sarah.chen@company.com', role: 'rep', team_id: 't1', quota_monthly: 75000 },
  { id: 'u2', name: 'Marcus Johnson', email: 'marcus.j@company.com', role: 'rep', team_id: 't1', quota_monthly: 80000 },
  { id: 'u3', name: 'Elena Rodriguez', email: 'elena.r@company.com', role: 'manager', team_id: 't1', quota_monthly: 200000 },
  { id: 'u4', name: 'James Okonkwo', email: 'james.o@company.com', role: 'rep', team_id: 't2', quota_monthly: 70000 },
];

const TEAMS = [
  { id: 't1', name: 'North America Sales' },
  { id: 't2', name: 'EMEA Sales' },
];

const STAGES = [
  { id: 's1', name: 'Lead', display_order: 1, win_probability_default: 10, is_closed_won: false, is_closed_lost: false, color: '#8b5cf6' },
  { id: 's2', name: 'Qualified', display_order: 2, win_probability_default: 25, is_closed_won: false, is_closed_lost: false, color: '#3b82f6' },
  { id: 's3', name: 'Proposal', display_order: 3, win_probability_default: 50, is_closed_won: false, is_closed_lost: false, color: '#06b6d4' },
  { id: 's4', name: 'Negotiation', display_order: 4, win_probability_default: 75, is_closed_won: false, is_closed_lost: false, color: '#f59e0b' },
  { id: 's5', name: 'Closed Won', display_order: 5, win_probability_default: 100, is_closed_won: true, is_closed_lost: false, color: '#22c55e' },
  { id: 's6', name: 'Closed Lost', display_order: 6, win_probability_default: 0, is_closed_won: false, is_closed_lost: true, color: '#ef4444' },
  { id: 's7', name: 'On Hold', display_order: 7, win_probability_default: 5, is_closed_won: false, is_closed_lost: false, color: '#6b7280' },
];

const COMPANIES = [
  { id: 'co1', name: 'Acme Corp', domain: 'acme.com', industry: 'Technology', size: '201-500', country: 'United States', arr: 120000, owner_id: 'u1' },
  { id: 'co2', name: 'GlobalTech Industries', domain: 'globaltech.io', industry: 'Technology', size: '501-1000', country: 'United Kingdom', arr: 250000, owner_id: 'u2' },
  { id: 'co3', name: 'Meridian Health', domain: 'meridianhealth.com', industry: 'Healthcare', size: '1000+', country: 'United States', arr: 180000, owner_id: 'u1' },
  { id: 'co4', name: 'Pinnacle Financial', domain: 'pinnaclefin.com', industry: 'Finance', size: '201-500', country: 'Canada', arr: 95000, owner_id: 'u3' },
  { id: 'co5', name: 'Vertex Solutions', domain: 'vertexsol.com', industry: 'Consulting', size: '51-200', country: 'Germany', arr: 72000, owner_id: 'u4' },
  { id: 'co6', name: 'NovaBridge Analytics', domain: 'novabridge.ai', industry: 'Technology', size: '11-50', country: 'United States', arr: 45000, owner_id: 'u1' },
  { id: 'co7', name: 'Atlas Manufacturing', domain: 'atlasmfg.com', industry: 'Manufacturing', size: '1000+', country: 'Japan', arr: 310000, owner_id: 'u2' },
  { id: 'co8', name: 'Cedar Retail Group', domain: 'cedarretail.com', industry: 'Retail', size: '501-1000', country: 'Australia', arr: 160000, owner_id: 'u4' },
  { id: 'co9', name: 'Stratos Aerospace', domain: 'stratosaero.com', industry: 'Aerospace', size: '201-500', country: 'France', arr: 200000, owner_id: 'u1' },
  { id: 'co10', name: 'BrightPath Education', domain: 'brightpath.edu', industry: 'Education', size: '51-200', country: 'United States', arr: 38000, owner_id: 'u2' },
  { id: 'co11', name: 'Quantum Dynamics', domain: 'quantumdyn.com', industry: 'Technology', size: '11-50', country: 'Israel', arr: 28000, owner_id: 'u1' },
  { id: 'co12', name: 'Ironclad Security', domain: 'ironcladsec.com', industry: 'Cybersecurity', size: '51-200', country: 'United States', arr: 85000, owner_id: 'u4' },
  { id: 'co13', name: 'Solara Energy', domain: 'solaraenergy.com', industry: 'Energy', size: '201-500', country: 'UAE', arr: 150000, owner_id: 'u2' },
  { id: 'co14', name: 'Nexus Logistics', domain: 'nexuslog.com', industry: 'Logistics', size: '501-1000', country: 'Singapore', arr: 110000, owner_id: 'u1' },
  { id: 'co15', name: 'Cascade Media', domain: 'cascademedia.com', industry: 'Media', size: '11-50', country: 'United States', arr: 22000, owner_id: 'u4' },
];

function daysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString(); }
function hoursAgo(n) { const d = new Date(); d.setHours(d.getHours() - n); return d.toISOString(); }
function daysFromNow(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString(); }

const CONTACTS = [
  { id: 'ct1', first_name: 'Alex', last_name: 'Thompson', email: 'alex.t@acme.com', phone: '+1-555-0101', company_id: 'co1', owner_id: 'u1', lead_score: 87, lead_source: 'referral', tags: ['enterprise','vip'], created_at: daysAgo(45), last_activity_at: hoursAgo(2) },
  { id: 'ct2', first_name: 'Priya', last_name: 'Sharma', email: 'priya.s@globaltech.io', phone: '+44-20-7946-0958', company_id: 'co2', owner_id: 'u2', lead_score: 72, lead_source: 'organic', tags: ['mid-market'], created_at: daysAgo(30), last_activity_at: daysAgo(1) },
  { id: 'ct3', first_name: 'David', last_name: 'Williams', email: 'david.w@meridianhealth.com', phone: '+1-555-0103', company_id: 'co3', owner_id: 'u1', lead_score: 93, lead_source: 'outbound', tags: ['enterprise','healthcare'], created_at: daysAgo(60), last_activity_at: hoursAgo(3) },
  { id: 'ct4', first_name: 'Sophie', last_name: 'Martin', email: 'sophie.m@pinnaclefin.com', phone: '+1-416-555-0104', company_id: 'co4', owner_id: 'u3', lead_score: 65, lead_source: 'paid_search', tags: ['finance'], created_at: daysAgo(20), last_activity_at: daysAgo(5) },
  { id: 'ct5', first_name: 'Hans', last_name: 'Mueller', email: 'hans.m@vertexsol.com', phone: '+49-30-555-0105', company_id: 'co5', owner_id: 'u4', lead_score: 45, lead_source: 'event', tags: ['emea','consulting'], created_at: daysAgo(15), last_activity_at: daysAgo(8) },
  { id: 'ct6', first_name: 'Rachel', last_name: 'Kim', email: 'rachel.k@novabridge.ai', phone: '+1-555-0106', company_id: 'co6', owner_id: 'u1', lead_score: 81, lead_source: 'referral', tags: ['startup','ai'], created_at: daysAgo(10), last_activity_at: hoursAgo(6) },
  { id: 'ct7', first_name: 'Takeshi', last_name: 'Yamamoto', email: 'takeshi.y@atlasmfg.com', phone: '+81-3-555-0107', company_id: 'co7', owner_id: 'u2', lead_score: 58, lead_source: 'partner', tags: ['apac','manufacturing'], created_at: daysAgo(90), last_activity_at: daysAgo(12) },
  { id: 'ct8', first_name: 'Emma', last_name: 'Collins', email: 'emma.c@cedarretail.com', phone: '+61-2-555-0108', company_id: 'co8', owner_id: 'u4', lead_score: 34, lead_source: 'organic', tags: ['retail'], created_at: daysAgo(5), last_activity_at: daysAgo(2) },
  { id: 'ct9', first_name: 'Pierre', last_name: 'Dubois', email: 'pierre.d@stratosaero.com', phone: '+33-1-555-0109', company_id: 'co9', owner_id: 'u1', lead_score: 76, lead_source: 'outbound', tags: ['emea','aerospace'], created_at: daysAgo(55), last_activity_at: daysAgo(1) },
  { id: 'ct10', first_name: 'Lisa', last_name: 'Park', email: 'lisa.p@brightpath.edu', phone: '+1-555-0110', company_id: 'co10', owner_id: 'u2', lead_score: 42, lead_source: 'social', tags: ['education'], created_at: daysAgo(8), last_activity_at: daysAgo(4) },
  { id: 'ct11', first_name: 'Oren', last_name: 'Levy', email: 'oren.l@quantumdyn.com', phone: '+972-3-555-0111', company_id: 'co11', owner_id: 'u1', lead_score: 89, lead_source: 'referral', tags: ['startup','deeptech'], created_at: daysAgo(25), last_activity_at: hoursAgo(5) },
  { id: 'ct12', first_name: 'Catherine', last_name: 'Brooks', email: 'cathy.b@ironcladsec.com', phone: '+1-555-0112', company_id: 'co12', owner_id: 'u4', lead_score: 67, lead_source: 'paid_search', tags: ['security'], created_at: daysAgo(35), last_activity_at: daysAgo(3) },
  { id: 'ct13', first_name: 'Ahmed', last_name: 'Al-Rashid', email: 'ahmed.r@solaraenergy.com', phone: '+971-4-555-0113', company_id: 'co13', owner_id: 'u2', lead_score: 55, lead_source: 'event', tags: ['energy'], created_at: daysAgo(40), last_activity_at: daysAgo(7) },
  { id: 'ct14', first_name: 'Wei', last_name: 'Zhang', email: 'wei.z@nexuslog.com', phone: '+65-555-0114', company_id: 'co14', owner_id: 'u1', lead_score: 71, lead_source: 'partner', tags: ['apac','logistics'], created_at: daysAgo(50), last_activity_at: daysAgo(2) },
  { id: 'ct15', first_name: 'Jordan', last_name: 'Blake', email: 'jordan.b@cascademedia.com', phone: '+1-555-0115', company_id: 'co15', owner_id: 'u4', lead_score: 28, lead_source: 'organic', tags: ['media','smb'], created_at: daysAgo(3), last_activity_at: daysAgo(1) },
  { id: 'ct16', first_name: 'Michael', last_name: "O'Brien", email: 'michael.ob@acme.com', phone: '+1-555-0116', company_id: 'co1', owner_id: 'u1', lead_score: 62, lead_source: 'outbound', tags: ['enterprise'], created_at: daysAgo(22), last_activity_at: daysAgo(4) },
  { id: 'ct17', first_name: 'Fatima', last_name: 'Nassar', email: 'fatima.n@globaltech.io', phone: '+44-20-7946-0117', company_id: 'co2', owner_id: 'u2', lead_score: 78, lead_source: 'referral', tags: ['mid-market','tech'], created_at: daysAgo(18), last_activity_at: hoursAgo(6) },
  { id: 'ct18', first_name: 'Carlos', last_name: 'Rivera', email: 'carlos.r@meridianhealth.com', phone: '+1-555-0118', company_id: 'co3', owner_id: 'u1', lead_score: 84, lead_source: 'organic', tags: ['enterprise','healthcare'], created_at: daysAgo(70), last_activity_at: daysAgo(1) },
  { id: 'ct19', first_name: 'Anna', last_name: 'Kowalski', email: 'anna.k@vertexsol.com', phone: '+49-30-555-0119', company_id: 'co5', owner_id: 'u4', lead_score: 51, lead_source: 'social', tags: ['emea'], created_at: daysAgo(12), last_activity_at: daysAgo(9) },
  { id: 'ct20', first_name: 'Ryan', last_name: 'Foster', email: 'ryan.f@novabridge.ai', phone: '+1-555-0120', company_id: 'co6', owner_id: 'u1', lead_score: 91, lead_source: 'paid_search', tags: ['startup','ai','vip'], created_at: daysAgo(7), last_activity_at: hoursAgo(0.5) },
];

const DEALS = [
  // Lead
  { id: 'd1', name: 'Acme Corp - Platform License', value: 45000, stage_id: 's1', close_date: '2026-08-15', owner_id: 'u1', company_id: 'co1', probability: 10, created_at: daysAgo(5), last_activity_at: hoursAgo(2) },
  { id: 'd2', name: 'Cascade Media - Starter Plan', value: 8500, stage_id: 's1', close_date: '2026-09-01', owner_id: 'u4', company_id: 'co15', probability: 10, created_at: daysAgo(3), last_activity_at: daysAgo(1) },
  { id: 'd3', name: 'BrightPath - Academic License', value: 12000, stage_id: 's1', close_date: '2026-08-30', owner_id: 'u2', company_id: 'co10', probability: 10, created_at: daysAgo(8), last_activity_at: daysAgo(4) },
  // Qualified
  { id: 'd4', name: 'GlobalTech - Enterprise Suite', value: 120000, stage_id: 's2', close_date: '2026-08-01', owner_id: 'u2', company_id: 'co2', probability: 25, created_at: daysAgo(20), last_activity_at: daysAgo(1) },
  { id: 'd5', name: 'Vertex Solutions - Consulting Pack', value: 35000, stage_id: 's2', close_date: '2026-07-20', owner_id: 'u4', company_id: 'co5', probability: 25, created_at: daysAgo(15), last_activity_at: daysAgo(8) },
  { id: 'd6', name: 'Solara Energy - Analytics Pkg', value: 78000, stage_id: 's2', close_date: '2026-08-10', owner_id: 'u2', company_id: 'co13', probability: 30, created_at: daysAgo(25), last_activity_at: daysAgo(7) },
  // Proposal
  { id: 'd7', name: 'Meridian Health - Full Platform', value: 185000, stage_id: 's3', close_date: '2026-07-15', owner_id: 'u1', company_id: 'co3', probability: 50, created_at: daysAgo(45), last_activity_at: hoursAgo(3) },
  { id: 'd8', name: 'NovaBridge - AI Module', value: 52000, stage_id: 's3', close_date: '2026-07-25', owner_id: 'u1', company_id: 'co6', probability: 55, created_at: daysAgo(10), last_activity_at: hoursAgo(6) },
  { id: 'd9', name: 'Ironclad Security - Pro Tier', value: 42000, stage_id: 's3', close_date: '2026-07-30', owner_id: 'u4', company_id: 'co12', probability: 50, created_at: daysAgo(30), last_activity_at: daysAgo(3) },
  // Negotiation
  { id: 'd10', name: 'Atlas Manufacturing - Global Rollout', value: 310000, stage_id: 's4', close_date: '2026-07-10', owner_id: 'u2', company_id: 'co7', probability: 75, created_at: daysAgo(60), last_activity_at: daysAgo(12) },
  { id: 'd11', name: 'Stratos Aerospace - Custom Impl', value: 195000, stage_id: 's4', close_date: '2026-07-05', owner_id: 'u1', company_id: 'co9', probability: 80, created_at: daysAgo(50), last_activity_at: daysAgo(1) },
  { id: 'd12', name: 'Nexus Logistics - Platform', value: 88000, stage_id: 's4', close_date: '2026-07-12', owner_id: 'u1', company_id: 'co14', probability: 70, created_at: daysAgo(40), last_activity_at: daysAgo(2) },
  // Closed Won
  { id: 'd13', name: 'Pinnacle Financial - Annual', value: 95000, stage_id: 's5', close_date: '2026-06-20', owner_id: 'u3', company_id: 'co4', probability: 100, created_at: daysAgo(80), last_activity_at: daysAgo(7) },
  { id: 'd14', name: 'Quantum Dynamics - Dev License', value: 28000, stage_id: 's5', close_date: '2026-06-15', owner_id: 'u1', company_id: 'co11', probability: 100, created_at: daysAgo(60), last_activity_at: daysAgo(12) },
  { id: 'd15', name: 'Acme Corp - Add-on Module', value: 18000, stage_id: 's5', close_date: '2026-06-10', owner_id: 'u1', company_id: 'co1', probability: 100, created_at: daysAgo(40), last_activity_at: daysAgo(17) },
  { id: 'd16', name: 'Cedar Retail - Basic Plan', value: 24000, stage_id: 's5', close_date: '2026-06-05', owner_id: 'u4', company_id: 'co8', probability: 100, created_at: daysAgo(50), last_activity_at: daysAgo(22) },
  { id: 'd17', name: 'GlobalTech - Phase 1', value: 65000, stage_id: 's5', close_date: '2026-05-28', owner_id: 'u2', company_id: 'co2', probability: 100, created_at: daysAgo(90), last_activity_at: daysAgo(30) },
  { id: 'd21', name: 'Meridian Health - Expansion', value: 72000, stage_id: 's5', close_date: '2026-05-15', owner_id: 'u1', company_id: 'co3', probability: 100, created_at: daysAgo(100), last_activity_at: daysAgo(43) },
  { id: 'd22', name: 'Ironclad Security - Starter', value: 15000, stage_id: 's5', close_date: '2026-04-20', owner_id: 'u4', company_id: 'co12', probability: 100, created_at: daysAgo(120), last_activity_at: daysAgo(68) },
  { id: 'd23', name: 'Nexus Logistics - Pilot', value: 22000, stage_id: 's5', close_date: '2026-04-10', owner_id: 'u1', company_id: 'co14', probability: 100, created_at: daysAgo(130), last_activity_at: daysAgo(78) },
  { id: 'd24', name: 'Atlas Manufacturing - POC', value: 48000, stage_id: 's5', close_date: '2026-05-05', owner_id: 'u2', company_id: 'co7', probability: 100, created_at: daysAgo(110), last_activity_at: daysAgo(53) },
  // Closed Lost
  { id: 'd18', name: 'Vertex Solutions - Premium', value: 55000, stage_id: 's6', close_date: '2026-06-18', owner_id: 'u4', company_id: 'co5', probability: 0, created_at: daysAgo(70), last_activity_at: daysAgo(9) },
  { id: 'd19', name: 'BrightPath - Full Suite', value: 32000, stage_id: 's6', close_date: '2026-06-12', owner_id: 'u2', company_id: 'co10', probability: 0, created_at: daysAgo(65), last_activity_at: daysAgo(15) },
  { id: 'd25', name: 'Stratos Aerospace - Assessment', value: 38000, stage_id: 's6', close_date: '2026-05-20', owner_id: 'u1', company_id: 'co9', probability: 0, created_at: daysAgo(95), last_activity_at: daysAgo(38) },
  // On Hold
  { id: 'd20', name: 'Solara Energy - Phase 2', value: 125000, stage_id: 's7', close_date: '2026-09-15', owner_id: 'u2', company_id: 'co13', probability: 5, created_at: daysAgo(35), last_activity_at: daysAgo(14) },
];

const ACTIVITIES = [
  { id: 'a1', type: 'call', subject: 'Discovery call with Alex', body: 'Discussed platform requirements and current pain points. Interested in automation features.', direction: 'outbound', duration_seconds: 1800, contact_id: 'ct1', deal_id: 'd1', user_id: 'u1', occurred_at: hoursAgo(2) },
  { id: 'a2', type: 'email', subject: 'Follow-up: Proposal sent', body: 'Sent comprehensive proposal including pricing tiers and implementation timeline.', direction: 'outbound', duration_seconds: 0, contact_id: 'ct3', deal_id: 'd7', user_id: 'u1', occurred_at: hoursAgo(3) },
  { id: 'a3', type: 'meeting', subject: 'Product demo - GlobalTech', body: 'Live demo of enterprise features. CTO and VP Engineering attended. Very engaged.', direction: 'outbound', duration_seconds: 3600, contact_id: 'ct2', deal_id: 'd4', user_id: 'u2', occurred_at: daysAgo(1) },
  { id: 'a4', type: 'note', subject: 'Internal: Deal strategy', body: 'Atlas deal is high priority. Need to schedule executive alignment meeting next week.', direction: null, duration_seconds: 0, contact_id: null, deal_id: 'd10', user_id: 'u2', occurred_at: daysAgo(1) },
  { id: 'a5', type: 'call', subject: 'Negotiation update - Stratos', body: 'Discussed contract terms. They want multi-year discount. Checking with finance.', direction: 'inbound', duration_seconds: 2400, contact_id: 'ct9', deal_id: 'd11', user_id: 'u1', occurred_at: daysAgo(1) },
  { id: 'a6', type: 'email', subject: 'Intro: NovaBridge AI Module', body: 'Initial outreach about our AI analytics module. Highlighted case studies.', direction: 'outbound', duration_seconds: 0, contact_id: 'ct6', deal_id: 'd8', user_id: 'u1', occurred_at: hoursAgo(6) },
  { id: 'a7', type: 'meeting', subject: 'Quarterly review - Pinnacle', body: 'QBR with Pinnacle Financial. Renewal confirmed for next year. Upsell opportunity identified.', direction: 'outbound', duration_seconds: 5400, contact_id: 'ct4', deal_id: 'd13', user_id: 'u3', occurred_at: daysAgo(2) },
  { id: 'a8', type: 'call', subject: 'Cold call - Cedar Retail', body: 'Initial outreach. Spoke with procurement. They have budget cycle in Q3.', direction: 'outbound', duration_seconds: 900, contact_id: 'ct8', deal_id: null, user_id: 'u4', occurred_at: daysAgo(2) },
  { id: 'a9', type: 'email', subject: 'Contract review - Nexus', body: 'Sent updated contract with revised SLA terms per their legal feedback.', direction: 'outbound', duration_seconds: 0, contact_id: 'ct14', deal_id: 'd12', user_id: 'u1', occurred_at: daysAgo(2) },
  { id: 'a10', type: 'call', subject: 'Pricing discussion - Ironclad', body: 'Reviewed Pro tier pricing. They want to add 50 more seats. Updating proposal.', direction: 'inbound', duration_seconds: 1200, contact_id: 'ct12', deal_id: 'd9', user_id: 'u4', occurred_at: daysAgo(3) },
  { id: 'a11', type: 'meeting', subject: 'Technical deep-dive - Quantum', body: 'Technical evaluation with engineering team. Integration requirements documented.', direction: 'outbound', duration_seconds: 7200, contact_id: 'ct11', deal_id: 'd14', user_id: 'u1', occurred_at: daysAgo(5) },
  { id: 'a12', type: 'note', subject: 'Competitor intel - Vertex', body: 'Lost to competitor on pricing. They went with cheaper option. May revisit in 6 months.', direction: null, duration_seconds: 0, contact_id: 'ct5', deal_id: 'd18', user_id: 'u4', occurred_at: daysAgo(9) },
  { id: 'a13', type: 'email', subject: 'Thank you - Ahmed', body: 'Thank you email after event meeting. Shared product overview deck.', direction: 'outbound', duration_seconds: 0, contact_id: 'ct13', deal_id: 'd6', user_id: 'u2', occurred_at: daysAgo(7) },
  { id: 'a14', type: 'call', subject: 'Check-in call - Ryan', body: 'Quick status check on NovaBridge evaluation. They are in final review.', direction: 'outbound', duration_seconds: 600, contact_id: 'ct20', deal_id: 'd8', user_id: 'u1', occurred_at: hoursAgo(0.5) },
];

const now = new Date();
const TASKS = [
  // Overdue
  { id: 'tk1', title: 'Follow up with Atlas Manufacturing on contract', due_at: daysAgo(2), priority: 'high', status: 'overdue', contact_id: 'ct7', deal_id: 'd10', owner_id: 'u2', created_at: daysAgo(10) },
  { id: 'tk2', title: 'Send revised pricing to Vertex Solutions', due_at: daysAgo(1), priority: 'high', status: 'overdue', contact_id: 'ct5', deal_id: 'd5', owner_id: 'u4', created_at: daysAgo(5) },
  { id: 'tk3', title: 'Update CRM records for Q2 closed deals', due_at: daysAgo(3), priority: 'medium', status: 'overdue', contact_id: null, deal_id: null, owner_id: 'u3', created_at: daysAgo(7) },
  // Due today
  { id: 'tk4', title: 'Call Rachel Kim - NovaBridge demo feedback', due_at: now.toISOString(), priority: 'high', status: 'open', contact_id: 'ct6', deal_id: 'd8', owner_id: 'u1', created_at: daysAgo(2) },
  { id: 'tk5', title: 'Prepare Meridian Health proposal revision', due_at: now.toISOString(), priority: 'high', status: 'open', contact_id: 'ct3', deal_id: 'd7', owner_id: 'u1', created_at: daysAgo(3) },
  { id: 'tk6', title: 'Schedule team pipeline review meeting', due_at: now.toISOString(), priority: 'medium', status: 'open', contact_id: null, deal_id: null, owner_id: 'u3', created_at: daysAgo(1) },
  { id: 'tk7', title: 'Send contract to Stratos legal team', due_at: now.toISOString(), priority: 'high', status: 'open', contact_id: 'ct9', deal_id: 'd11', owner_id: 'u1', created_at: daysAgo(2) },
  // Upcoming
  { id: 'tk8', title: 'Quarterly forecast report for leadership', due_at: daysFromNow(1), priority: 'high', status: 'open', contact_id: null, deal_id: null, owner_id: 'u3', created_at: daysAgo(5) },
  { id: 'tk9', title: 'Research Ironclad Security competitors', due_at: daysFromNow(2), priority: 'medium', status: 'open', contact_id: 'ct12', deal_id: 'd9', owner_id: 'u4', created_at: daysAgo(4) },
  { id: 'tk10', title: 'Prepare GlobalTech enterprise demo environment', due_at: daysFromNow(3), priority: 'high', status: 'open', contact_id: 'ct2', deal_id: 'd4', owner_id: 'u2', created_at: daysAgo(1) },
  { id: 'tk11', title: 'Check in with Pierre Dubois re: timeline', due_at: daysFromNow(4), priority: 'low', status: 'open', contact_id: 'ct9', deal_id: 'd11', owner_id: 'u1', created_at: daysAgo(2) },
  { id: 'tk12', title: 'Review Nexus Logistics SLA requirements', due_at: daysFromNow(5), priority: 'medium', status: 'open', contact_id: 'ct14', deal_id: 'd12', owner_id: 'u1', created_at: daysAgo(3) },
  // Completed
  { id: 'tk13', title: 'Send Pinnacle Financial renewal docs', due_at: daysAgo(5), priority: 'high', status: 'complete', contact_id: 'ct4', deal_id: 'd13', owner_id: 'u3', created_at: daysAgo(12) },
  { id: 'tk14', title: 'Onboard Quantum Dynamics account', due_at: daysAgo(10), priority: 'medium', status: 'complete', contact_id: 'ct11', deal_id: 'd14', owner_id: 'u1', created_at: daysAgo(15) },
  { id: 'tk15', title: 'Update team on Acme add-on closure', due_at: daysAgo(15), priority: 'low', status: 'complete', contact_id: 'ct1', deal_id: 'd15', owner_id: 'u1', created_at: daysAgo(20) },
];

// ============================================================
// DATA STORE API
// ============================================================

class DataStore {
  constructor() {
    this.users = [...USERS];
    this.teams = [...TEAMS];
    this.stages = [...STAGES];
    this.companies = [...COMPANIES];
    this.contacts = [...CONTACTS];
    this.deals = [...DEALS];
    this.activities = [...ACTIVITIES];
    this.tasks = [...TASKS];
    this.supabase = null;
  }

  async init() {
    if (CONFIG.DEMO_MODE) {
      console.log('CRM initialized in Demo Mode (Mock Data)');
      return;
    }

    console.log('Initializing Supabase connection...');
    const { createClient } = window.supabase;
    const supabase = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
    this.supabase = supabase;

    try {
      console.log('Fetching data from Supabase...');
      const [
        { data: users, error: errUsers },
        { data: teams, error: errTeams },
        { data: stages, error: errStages },
        { data: companies, error: errCompanies },
        { data: contacts, error: errContacts },
        { data: deals, error: errDeals },
        { data: activities, error: errActivities },
        { data: tasks, error: errTasks }
      ] = await Promise.all([
        supabase.from('users').select('*'),
        supabase.from('teams').select('*'),
        supabase.from('pipeline_stages').select('*'),
        supabase.from('companies').select('*'),
        supabase.from('contacts').select('*'),
        supabase.from('deals').select('*'),
        supabase.from('activities').select('*'),
        supabase.from('tasks').select('*')
      ]);

      const errors = [errUsers, errTeams, errStages, errCompanies, errContacts, errDeals, errActivities, errTasks].filter(Boolean);
      if (errors.length > 0) {
        console.error('Errors fetching from Supabase:', errors);
      }

      this.users = users || [];
      this.teams = teams || [];
      this.stages = stages || [];
      this.companies = companies || [];
      this.contacts = contacts || [];
      this.deals = deals || [];
      this.activities = activities || [];
      this.tasks = tasks || [];

      console.log('====================================');
      console.log('SUPABASE DATA LOADED SUCCESSFULLY');
      console.log('====================================');
      console.log(`Users:           ${this.users.length}`);
      console.log(`Teams:           ${this.teams.length}`);
      console.log(`Pipeline Stages: ${this.stages.length}`);
      console.log(`Companies:       ${this.companies.length}`);
      console.log(`Contacts:        ${this.contacts.length}`);
      console.log(`Deals:           ${this.deals.length}`);
      console.log(`Activities:      ${this.activities.length}`);
      console.log(`Tasks:           ${this.tasks.length}`);
      console.log('====================================');

    } catch (error) {
      console.error('Error fetching from Supabase:', error);
      alert('Failed to connect to Supabase. Check the console and ensure your config.js has the right keys.');
    }
  }

  // ---- Users ----
  getUsers() { return this.users; }
  getUser(id) { return this.users.find(u => u.id === id); }
  getUserName(id) { return this.getUser(id)?.name || 'Unknown'; }

  async addUser(data) {
    const newUser = {
      id: `u${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role || 'rep',
      team_id: data.team_id || null,
      quota_monthly: parseInt(data.quota_monthly, 10) || 0
    };
    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newUser.id;
      const { data: inserted, error } = await this.supabase.from('users').insert([newUser]).select().single();
      if (error) throw error;
      this.users.push(inserted);
      return inserted;
    } else {
      this.users.push(newUser);
      return newUser;
    }
  }

  // ---- Teams ----
  getTeams() { return this.teams; }
  getTeam(id) { return this.teams.find(t => t.id === id); }
  
  async addTeam(data) {
    const newTeam = {
      id: `t${Date.now()}`,
      name: data.name
    };
    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newTeam.id;
      const { data: inserted, error } = await this.supabase.from('teams').insert([newTeam]).select().single();
      if (error) throw error;
      this.teams.push(inserted);
      return inserted;
    } else {
      this.teams.push(newTeam);
      return newTeam;
    }
  }

  // ---- Stages ----
  getStages() { return this.stages.sort((a, b) => a.display_order - b.display_order); }
  getOpenStages() { return this.getStages().filter(s => !s.is_closed_won && !s.is_closed_lost); }
  getStage(id) { return this.stages.find(s => s.id === id); }
  getStageName(id) { return this.getStage(id)?.name || 'Unknown'; }

  async addStage(data) {
    const newStage = {
      id: `s${Date.now()}`,
      name: data.name,
      display_order: parseInt(data.display_order, 10) || this.stages.length + 1,
      win_probability_default: parseInt(data.win_probability_default, 10) || 0,
      is_closed_won: data.is_closed_won || false,
      is_closed_lost: data.is_closed_lost || false,
      color: data.color || '#8b5cf6'
    };
    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newStage.id;
      const { data: inserted, error } = await this.supabase.from('pipeline_stages').insert([newStage]).select().single();
      if (error) throw error;
      this.stages.push(inserted);
      return inserted;
    } else {
      this.stages.push(newStage);
      return newStage;
    }
  }

  // ---- Companies ----
  getCompanies() { return this.companies; }
  getCompany(id) { return this.companies.find(c => c.id === id); }
  getCompanyName(id) { return this.getCompany(id)?.name || 'Unknown'; }

  async addCompany(data) {
    const newCompany = {
      id: `co${Date.now()}`,
      name: data.name,
      domain: data.domain || '',
      industry: data.industry || '',
      size: data.size || '',
      country: data.country || '',
      arr: parseInt(data.arr, 10) || 0,
      owner_id: this.users[0]?.id || null,
      created_at: new Date().toISOString()
    };
    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newCompany.id;
      const { data: inserted, error } = await this.supabase.from('companies').insert([newCompany]).select().single();
      if (error) throw error;
      this.companies.unshift(inserted);
      return inserted;
    } else {
      this.companies.unshift(newCompany);
      return newCompany;
    }
  }

  // ---- Contacts ----
  getContacts() { return this.contacts; }
  getContact(id) { return this.contacts.find(c => c.id === id); }
  getContactName(id) { const c = this.getContact(id); return c ? `${c.first_name} ${c.last_name}` : 'Unknown'; }
  getContactsByCompany(companyId) { return this.contacts.filter(c => c.company_id === companyId); }

  async addContact(data) {
    const newContact = {
      id: `ct${Date.now()}`,
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      phone: data.phone || '',
      company_id: data.company_id || null,
      owner_id: this.users[0].id,
      lead_score: Math.floor(Math.random() * 100),
      lead_source: data.lead_source || 'organic',
      tags: [],
      created_at: new Date().toISOString(),
      last_activity_at: new Date().toISOString()
    };

    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newContact.id;
      const { data: inserted, error } = await this.supabase.from('contacts').insert([newContact]).select().single();
      if (error) throw error;
      this.contacts.unshift(inserted);
      return inserted;
    } else {
      this.contacts.unshift(newContact);
      return newContact;
    }
  }

  // ---- Deals ----
  getDeals() { return this.deals; }
  getDeal(id) { return this.deals.find(d => d.id === id); }
  getDealsByStage(stageId) { return this.deals.filter(d => d.stage_id === stageId); }
  getOpenDeals() { return this.deals.filter(d => { const s = this.getStage(d.stage_id); return s && !s.is_closed_won && !s.is_closed_lost; }); }
  getClosedWonDeals() { return this.deals.filter(d => { const s = this.getStage(d.stage_id); return s && s.is_closed_won; }); }
  getClosedLostDeals() { return this.deals.filter(d => { const s = this.getStage(d.stage_id); return s && s.is_closed_lost; }); }

  async updateDealStage(dealId, newStageId) {
    const deal = this.getDeal(dealId);
    if (deal) {
      deal.stage_id = newStageId;
      deal.last_activity_at = new Date().toISOString();
      const stage = this.getStage(newStageId);
      if (stage) deal.probability = stage.win_probability_default;
      
      if (!CONFIG.DEMO_MODE && this.supabase) {
        const { error } = await this.supabase
          .from('deals')
          .update({ 
            stage_id: deal.stage_id, 
            last_activity_at: deal.last_activity_at,
            probability: deal.probability
          })
          .eq('id', deal.id);
        if (error) throw error;
      }
    }
    return deal;
  }

  async addDeal(data) {
    const newDeal = {
      id: `d${Date.now()}`,
      name: data.name,
      value: parseInt(data.value, 10) || 0,
      stage_id: data.stage_id || this.stages[0].id,
      close_date: data.close_date || new Date().toISOString(),
      owner_id: this.users[0].id,
      company_id: data.company_id || null,
      probability: this.getStage(data.stage_id || this.stages[0].id)?.win_probability_default || 10,
      created_at: new Date().toISOString(),
      last_activity_at: new Date().toISOString()
    };
    
    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newDeal.id;
      const { data: inserted, error } = await this.supabase.from('deals').insert([newDeal]).select().single();
      if (error) throw error;
      this.deals.unshift(inserted);
      return inserted;
    } else {
      this.deals.unshift(newDeal);
      return newDeal;
    }
  }

  // ---- Activities ----
  getActivities() { return this.activities.sort((a, b) => new Date(b.occurred_at) - new Date(a.occurred_at)); }
  getActivitiesByContact(contactId) { return this.getActivities().filter(a => a.contact_id === contactId); }
  getActivitiesByDeal(dealId) { return this.getActivities().filter(a => a.deal_id === dealId); }
  getRecentActivities(limit = 10) { return this.getActivities().slice(0, limit); }

  async addActivity(data) {
    const newActivity = {
      id: `a${Date.now()}`,
      type: data.type || 'note',
      subject: data.subject,
      body: data.body || '',
      direction: data.direction || 'outbound',
      duration_seconds: 0,
      contact_id: data.contact_id || null,
      deal_id: data.deal_id || null,
      user_id: this.users[0].id,
      occurred_at: new Date().toISOString()
    };

    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newActivity.id;
      const { data: inserted, error } = await this.supabase.from('activities').insert([newActivity]).select().single();
      if (error) throw error;
      this.activities.unshift(inserted);
      return inserted;
    } else {
      this.activities.unshift(newActivity);
      return newActivity;
    }
  }

  // ---- Tasks ----
  getTasks() { return this.tasks; }
  getOverdueTasks() { return this.tasks.filter(t => t.status === 'overdue'); }
  getTodayTasks() { return this.tasks.filter(t => t.status === 'open' && isToday(t.due_at)); }
  getUpcomingTasks() { return this.tasks.filter(t => t.status === 'open' && !isToday(t.due_at) && new Date(t.due_at) > new Date()); }
  getCompletedTasks() { return this.tasks.filter(t => t.status === 'complete'); }

  async toggleTaskComplete(taskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = task.status === 'complete' ? 'open' : 'complete';
      
      if (!CONFIG.DEMO_MODE && this.supabase) {
        const { error } = await this.supabase
          .from('tasks')
          .update({ status: task.status })
          .eq('id', task.id);
        if (error) throw error;
      }
    }
    return task;
  }

  async addTask(data) {
    const newTask = {
      id: `tk${Date.now()}`,
      title: data.title,
      due_at: data.due_at || new Date().toISOString(),
      priority: data.priority || 'medium',
      status: 'open',
      contact_id: data.contact_id || null,
      deal_id: data.deal_id || null,
      owner_id: this.users[0].id,
      created_at: new Date().toISOString()
    };
    
    if (!CONFIG.DEMO_MODE && this.supabase) {
      delete newTask.id;
      const { data: inserted, error } = await this.supabase.from('tasks').insert([newTask]).select().single();
      if (error) throw error;
      this.tasks.unshift(inserted);
      return inserted;
    } else {
      this.tasks.unshift(newTask);
      return newTask;
    }
  }

  // ---- KPI Calculations ----
  getTotalPipelineValue() {
    return this.getOpenDeals().reduce((sum, d) => sum + d.value, 0);
  }

  getRevenueMTD() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return this.getClosedWonDeals()
      .filter(d => new Date(d.close_date) >= startOfMonth)
      .reduce((sum, d) => sum + d.value, 0);
  }

  getRevenuePreviousMonth() {
    const now = new Date();
    const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    return this.getClosedWonDeals()
      .filter(d => { const cd = new Date(d.close_date); return cd >= startOfPrevMonth && cd <= endOfPrevMonth; })
      .reduce((sum, d) => sum + d.value, 0);
  }

  getLeadsMTD() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return this.contacts.filter(c => new Date(c.created_at) >= startOfMonth).length;
  }

  getConversionRate() {
    const won = this.getClosedWonDeals().length;
    const total = this.getClosedWonDeals().length + this.getClosedLostDeals().length;
    return total > 0 ? (won / total) * 100 : 0;
  }

  getAvgDealCycleTime() {
    const wonDeals = this.getClosedWonDeals();
    if (wonDeals.length === 0) return 0;
    const totalDays = wonDeals.reduce((sum, d) => {
      return sum + Math.floor((new Date(d.close_date) - new Date(d.created_at)) / (1000 * 60 * 60 * 24));
    }, 0);
    return Math.round(totalDays / wonDeals.length);
  }

  getAtRiskDealsCount() {
    const staleDays = CONFIG.STALE_DAYS;
    const now = new Date();
    return this.getOpenDeals().filter(d => {
      const daysSince = Math.floor((now - new Date(d.last_activity_at)) / (1000 * 60 * 60 * 24));
      const isPastDue = d.close_date && new Date(d.close_date) < now;
      return daysSince >= staleDays || isPastDue;
    }).length;
  }

  // ---- Revenue by month (for chart) ----
  getRevenueByMonth(monthsCount = 6) {
    const months = [];
    const now = new Date();
    for (let i = monthsCount - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const revenue = this.getClosedWonDeals()
        .filter(deal => { const cd = new Date(deal.close_date); return cd >= d && cd <= end; })
        .reduce((sum, deal) => sum + deal.value, 0);
      months.push({ label, revenue });
    }
    return months;
  }

  // ---- Revenue by rep ----
  getRevenueByRep(monthsCount = 1) {
    const reps = this.users.filter(u => u.role === 'rep');
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth() - monthsCount + 1, 1);

    return reps.map(rep => {
      const closed = this.getClosedWonDeals().filter(d => {
        if (d.owner_id !== rep.id) return false;
        const cd = new Date(d.close_date);
        return cd >= startDate;
      });
      const revenue = closed.reduce((sum, d) => sum + d.value, 0);
      const pipeline = this.getOpenDeals().filter(d => d.owner_id === rep.id).reduce((sum, d) => sum + d.value, 0);
      const activities = this.activities.filter(a => {
        if (a.user_id !== rep.id) return false;
        return new Date(a.occurred_at) >= startDate;
      }).length;
      return { ...rep, revenue, pipeline, activities, deals_won: closed.length };
    }).sort((a, b) => b.revenue - a.revenue);
  }

  // ---- Lead sources ----
  getLeadSourceBreakdown() {
    const sources = {};
    this.contacts.forEach(c => {
      const src = c.lead_source || 'unknown';
      sources[src] = (sources[src] || 0) + 1;
    });
    return Object.entries(sources).map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count);
  }

  // ---- Funnel data ----
  getFunnelData() {
    const openStages = this.getStages().filter(s => !s.is_closed_won && !s.is_closed_lost);
    return openStages.map(stage => {
      const deals = this.getDealsByStage(stage.id);
      return { name: stage.name, count: deals.length, value: deals.reduce((s, d) => s + d.value, 0), color: stage.color };
    });
  }
}

function isToday(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

// Singleton
const store = new DataStore();
export default store;
