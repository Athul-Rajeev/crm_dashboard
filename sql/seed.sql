-- ============================================================
-- CRM DASHBOARD — SEED DATA
-- Realistic sample data for demo
-- ============================================================

-- ============================================================
-- TEAMS
-- ============================================================
INSERT INTO teams (id, name) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'North America Sales'),
  ('a1000000-0000-0000-0000-000000000002', 'EMEA Sales');

-- ============================================================
-- USERS
-- ============================================================
INSERT INTO users (id, name, email, role, team_id, quota_monthly) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'Sarah Chen', 'sarah.chen@company.com', 'rep', 'a1000000-0000-0000-0000-000000000001', 75000),
  ('b1000000-0000-0000-0000-000000000002', 'Marcus Johnson', 'marcus.j@company.com', 'rep', 'a1000000-0000-0000-0000-000000000001', 80000),
  ('b1000000-0000-0000-0000-000000000003', 'Elena Rodriguez', 'elena.r@company.com', 'manager', 'a1000000-0000-0000-0000-000000000001', 200000),
  ('b1000000-0000-0000-0000-000000000004', 'James Okonkwo', 'james.o@company.com', 'rep', 'a1000000-0000-0000-0000-000000000002', 70000),
  ('b1000000-0000-0000-0000-000000000005', 'Admin User', 'admin@company.com', 'admin', 'a1000000-0000-0000-0000-000000000001', 0);

-- ============================================================
-- PIPELINE STAGES
-- ============================================================
INSERT INTO pipeline_stages (id, name, display_order, win_probability_default, is_closed_won, is_closed_lost, color) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Lead', 1, 10, false, false, '#8b5cf6'),
  ('c1000000-0000-0000-0000-000000000002', 'Qualified', 2, 25, false, false, '#3b82f6'),
  ('c1000000-0000-0000-0000-000000000003', 'Proposal', 3, 50, false, false, '#06b6d4'),
  ('c1000000-0000-0000-0000-000000000004', 'Negotiation', 4, 75, false, false, '#f59e0b'),
  ('c1000000-0000-0000-0000-000000000005', 'Closed Won', 5, 100, true, false, '#22c55e'),
  ('c1000000-0000-0000-0000-000000000006', 'Closed Lost', 6, 0, false, true, '#ef4444'),
  ('c1000000-0000-0000-0000-000000000007', 'On Hold', 7, 5, false, false, '#6b7280');

-- ============================================================
-- COMPANIES
-- ============================================================
INSERT INTO companies (id, name, domain, industry, size, country, arr, owner_id) VALUES
  ('d1000000-0000-0000-0000-000000000001', 'Acme Corp', 'acme.com', 'Technology', '201-500', 'United States', 120000, 'b1000000-0000-0000-0000-000000000001'),
  ('d1000000-0000-0000-0000-000000000002', 'GlobalTech Industries', 'globaltech.io', 'Technology', '501-1000', 'United Kingdom', 250000, 'b1000000-0000-0000-0000-000000000002'),
  ('d1000000-0000-0000-0000-000000000003', 'Meridian Health', 'meridianhealth.com', 'Healthcare', '1000+', 'United States', 180000, 'b1000000-0000-0000-0000-000000000001'),
  ('d1000000-0000-0000-0000-000000000004', 'Pinnacle Financial', 'pinnaclefin.com', 'Finance', '201-500', 'Canada', 95000, 'b1000000-0000-0000-0000-000000000003'),
  ('d1000000-0000-0000-0000-000000000005', 'Vertex Solutions', 'vertexsol.com', 'Consulting', '51-200', 'Germany', 72000, 'b1000000-0000-0000-0000-000000000004'),
  ('d1000000-0000-0000-0000-000000000006', 'NovaBridge Analytics', 'novabridge.ai', 'Technology', '11-50', 'United States', 45000, 'b1000000-0000-0000-0000-000000000001'),
  ('d1000000-0000-0000-0000-000000000007', 'Atlas Manufacturing', 'atlasmfg.com', 'Manufacturing', '1000+', 'Japan', 310000, 'b1000000-0000-0000-0000-000000000002'),
  ('d1000000-0000-0000-0000-000000000008', 'Cedar Retail Group', 'cedarretail.com', 'Retail', '501-1000', 'Australia', 160000, 'b1000000-0000-0000-0000-000000000004'),
  ('d1000000-0000-0000-0000-000000000009', 'Stratos Aerospace', 'stratosaero.com', 'Aerospace', '201-500', 'France', 200000, 'b1000000-0000-0000-0000-000000000001'),
  ('d1000000-0000-0000-0000-000000000010', 'BrightPath Education', 'brightpath.edu', 'Education', '51-200', 'United States', 38000, 'b1000000-0000-0000-0000-000000000002'),
  ('d1000000-0000-0000-0000-000000000011', 'Quantum Dynamics', 'quantumdyn.com', 'Technology', '11-50', 'Israel', 28000, 'b1000000-0000-0000-0000-000000000001'),
  ('d1000000-0000-0000-0000-000000000012', 'Ironclad Security', 'ironcladsec.com', 'Cybersecurity', '51-200', 'United States', 85000, 'b1000000-0000-0000-0000-000000000004'),
  ('d1000000-0000-0000-0000-000000000013', 'Solara Energy', 'solaraenergy.com', 'Energy', '201-500', 'United Arab Emirates', 150000, 'b1000000-0000-0000-0000-000000000002'),
  ('d1000000-0000-0000-0000-000000000014', 'Nexus Logistics', 'nexuslog.com', 'Logistics', '501-1000', 'Singapore', 110000, 'b1000000-0000-0000-0000-000000000001'),
  ('d1000000-0000-0000-0000-000000000015', 'Cascade Media', 'cascademedia.com', 'Media', '11-50', 'United States', 22000, 'b1000000-0000-0000-0000-000000000004');

-- ============================================================
-- CONTACTS
-- ============================================================
INSERT INTO contacts (id, first_name, last_name, email, phone, company_id, owner_id, lead_score, lead_source, tags, created_at, last_activity_at) VALUES
  ('e1000000-0000-0000-0000-000000000001', 'Alex', 'Thompson', 'alex.t@acme.com', '+1-555-0101', 'd1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 87, 'referral', ARRAY['enterprise','vip'], now() - interval '45 days', now() - interval '2 hours'),
  ('e1000000-0000-0000-0000-000000000002', 'Priya', 'Sharma', 'priya.s@globaltech.io', '+44-20-7946-0958', 'd1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002', 72, 'organic', ARRAY['mid-market'], now() - interval '30 days', now() - interval '1 day'),
  ('e1000000-0000-0000-0000-000000000003', 'David', 'Williams', 'david.w@meridianhealth.com', '+1-555-0103', 'd1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000001', 93, 'outbound', ARRAY['enterprise','healthcare'], now() - interval '60 days', now() - interval '3 hours'),
  ('e1000000-0000-0000-0000-000000000004', 'Sophie', 'Martin', 'sophie.m@pinnaclefin.com', '+1-416-555-0104', 'd1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000003', 65, 'paid_search', ARRAY['finance'], now() - interval '20 days', now() - interval '5 days'),
  ('e1000000-0000-0000-0000-000000000005', 'Hans', 'Mueller', 'hans.m@vertexsol.com', '+49-30-555-0105', 'd1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000004', 45, 'event', ARRAY['emea','consulting'], now() - interval '15 days', now() - interval '8 days'),
  ('e1000000-0000-0000-0000-000000000006', 'Rachel', 'Kim', 'rachel.k@novabridge.ai', '+1-555-0106', 'd1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000001', 81, 'referral', ARRAY['startup','ai'], now() - interval '10 days', now() - interval '6 hours'),
  ('e1000000-0000-0000-0000-000000000007', 'Takeshi', 'Yamamoto', 'takeshi.y@atlasmfg.com', '+81-3-555-0107', 'd1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000002', 58, 'partner', ARRAY['apac','manufacturing'], now() - interval '90 days', now() - interval '12 days'),
  ('e1000000-0000-0000-0000-000000000008', 'Emma', 'Collins', 'emma.c@cedarretail.com', '+61-2-555-0108', 'd1000000-0000-0000-0000-000000000008', 'b1000000-0000-0000-0000-000000000004', 34, 'organic', ARRAY['retail'], now() - interval '5 days', now() - interval '2 days'),
  ('e1000000-0000-0000-0000-000000000009', 'Pierre', 'Dubois', 'pierre.d@stratosaero.com', '+33-1-555-0109', 'd1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000001', 76, 'outbound', ARRAY['emea','aerospace'], now() - interval '55 days', now() - interval '1 day'),
  ('e1000000-0000-0000-0000-000000000010', 'Lisa', 'Park', 'lisa.p@brightpath.edu', '+1-555-0110', 'd1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000002', 42, 'social', ARRAY['education'], now() - interval '8 days', now() - interval '4 days'),
  ('e1000000-0000-0000-0000-000000000011', 'Oren', 'Levy', 'oren.l@quantumdyn.com', '+972-3-555-0111', 'd1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000001', 89, 'referral', ARRAY['startup','deeptech'], now() - interval '25 days', now() - interval '5 hours'),
  ('e1000000-0000-0000-0000-000000000012', 'Catherine', 'Brooks', 'cathy.b@ironcladsec.com', '+1-555-0112', 'd1000000-0000-0000-0000-000000000012', 'b1000000-0000-0000-0000-000000000004', 67, 'paid_search', ARRAY['security'], now() - interval '35 days', now() - interval '3 days'),
  ('e1000000-0000-0000-0000-000000000013', 'Ahmed', 'Al-Rashid', 'ahmed.r@solaraenergy.com', '+971-4-555-0113', 'd1000000-0000-0000-0000-000000000013', 'b1000000-0000-0000-0000-000000000002', 55, 'event', ARRAY['energy','menat'], now() - interval '40 days', now() - interval '7 days'),
  ('e1000000-0000-0000-0000-000000000014', 'Wei', 'Zhang', 'wei.z@nexuslog.com', '+65-555-0114', 'd1000000-0000-0000-0000-000000000014', 'b1000000-0000-0000-0000-000000000001', 71, 'partner', ARRAY['apac','logistics'], now() - interval '50 days', now() - interval '2 days'),
  ('e1000000-0000-0000-0000-000000000015', 'Jordan', 'Blake', 'jordan.b@cascademedia.com', '+1-555-0115', 'd1000000-0000-0000-0000-000000000015', 'b1000000-0000-0000-0000-000000000004', 28, 'organic', ARRAY['media','smb'], now() - interval '3 days', now() - interval '1 day'),
  -- Additional contacts for richer data
  ('e1000000-0000-0000-0000-000000000016', 'Michael', 'O''Brien', 'michael.ob@acme.com', '+1-555-0116', 'd1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 62, 'outbound', ARRAY['enterprise'], now() - interval '22 days', now() - interval '4 days'),
  ('e1000000-0000-0000-0000-000000000017', 'Fatima', 'Nassar', 'fatima.n@globaltech.io', '+44-20-7946-0117', 'd1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002', 78, 'referral', ARRAY['mid-market','tech'], now() - interval '18 days', now() - interval '6 hours'),
  ('e1000000-0000-0000-0000-000000000018', 'Carlos', 'Rivera', 'carlos.r@meridianhealth.com', '+1-555-0118', 'd1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000001', 84, 'organic', ARRAY['enterprise','healthcare'], now() - interval '70 days', now() - interval '1 day'),
  ('e1000000-0000-0000-0000-000000000019', 'Anna', 'Kowalski', 'anna.k@vertexsol.com', '+49-30-555-0119', 'd1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000004', 51, 'social', ARRAY['emea'], now() - interval '12 days', now() - interval '9 days'),
  ('e1000000-0000-0000-0000-000000000020', 'Ryan', 'Foster', 'ryan.f@novabridge.ai', '+1-555-0120', 'd1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000001', 91, 'paid_search', ARRAY['startup','ai','vip'], now() - interval '7 days', now() - interval '30 minutes');

-- ============================================================
-- DEALS
-- ============================================================
INSERT INTO deals (id, name, value, stage_id, close_date, owner_id, company_id, probability, created_at, last_activity_at) VALUES
  -- Lead stage
  ('f1000000-0000-0000-0000-000000000001', 'Acme Corp - Platform License', 45000, 'c1000000-0000-0000-0000-000000000001', '2026-08-15', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000001', 10, now() - interval '5 days', now() - interval '2 hours'),
  ('f1000000-0000-0000-0000-000000000002', 'Cascade Media - Starter Plan', 8500, 'c1000000-0000-0000-0000-000000000001', '2026-09-01', 'b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000015', 10, now() - interval '3 days', now() - interval '1 day'),
  ('f1000000-0000-0000-0000-000000000003', 'BrightPath - Academic License', 12000, 'c1000000-0000-0000-0000-000000000001', '2026-08-30', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000010', 10, now() - interval '8 days', now() - interval '4 days'),
  -- Qualified stage
  ('f1000000-0000-0000-0000-000000000004', 'GlobalTech - Enterprise Suite', 120000, 'c1000000-0000-0000-0000-000000000002', '2026-08-01', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000002', 25, now() - interval '20 days', now() - interval '1 day'),
  ('f1000000-0000-0000-0000-000000000005', 'Vertex Solutions - Consulting Pack', 35000, 'c1000000-0000-0000-0000-000000000002', '2026-07-20', 'b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000005', 25, now() - interval '15 days', now() - interval '8 days'),
  ('f1000000-0000-0000-0000-000000000006', 'Solara Energy - Analytics Pkg', 78000, 'c1000000-0000-0000-0000-000000000002', '2026-08-10', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000013', 30, now() - interval '25 days', now() - interval '7 days'),
  -- Proposal stage
  ('f1000000-0000-0000-0000-000000000007', 'Meridian Health - Full Platform', 185000, 'c1000000-0000-0000-0000-000000000003', '2026-07-15', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000003', 50, now() - interval '45 days', now() - interval '3 hours'),
  ('f1000000-0000-0000-0000-000000000008', 'NovaBridge - AI Module', 52000, 'c1000000-0000-0000-0000-000000000003', '2026-07-25', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000006', 55, now() - interval '10 days', now() - interval '6 hours'),
  ('f1000000-0000-0000-0000-000000000009', 'Ironclad Security - Pro Tier', 42000, 'c1000000-0000-0000-0000-000000000003', '2026-07-30', 'b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000012', 50, now() - interval '30 days', now() - interval '3 days'),
  -- Negotiation stage
  ('f1000000-0000-0000-0000-000000000010', 'Atlas Manufacturing - Global Rollout', 310000, 'c1000000-0000-0000-0000-000000000004', '2026-07-10', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000007', 75, now() - interval '60 days', now() - interval '12 days'),
  ('f1000000-0000-0000-0000-000000000011', 'Stratos Aerospace - Custom Impl', 195000, 'c1000000-0000-0000-0000-000000000004', '2026-07-05', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000009', 80, now() - interval '50 days', now() - interval '1 day'),
  ('f1000000-0000-0000-0000-000000000012', 'Nexus Logistics - Platform', 88000, 'c1000000-0000-0000-0000-000000000004', '2026-07-12', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000014', 70, now() - interval '40 days', now() - interval '2 days'),
  -- Closed Won
  ('f1000000-0000-0000-0000-000000000013', 'Pinnacle Financial - Annual', 95000, 'c1000000-0000-0000-0000-000000000005', '2026-06-20', 'b1000000-0000-0000-0000-000000000003', 'd1000000-0000-0000-0000-000000000004', 100, now() - interval '80 days', now() - interval '7 days'),
  ('f1000000-0000-0000-0000-000000000014', 'Quantum Dynamics - Dev License', 28000, 'c1000000-0000-0000-0000-000000000005', '2026-06-15', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000011', 100, now() - interval '60 days', now() - interval '12 days'),
  ('f1000000-0000-0000-0000-000000000015', 'Acme Corp - Add-on Module', 18000, 'c1000000-0000-0000-0000-000000000005', '2026-06-10', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000001', 100, now() - interval '40 days', now() - interval '17 days'),
  ('f1000000-0000-0000-0000-000000000016', 'Cedar Retail - Basic Plan', 24000, 'c1000000-0000-0000-0000-000000000005', '2026-06-05', 'b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000008', 100, now() - interval '50 days', now() - interval '22 days'),
  ('f1000000-0000-0000-0000-000000000017', 'GlobalTech - Phase 1', 65000, 'c1000000-0000-0000-0000-000000000005', '2026-05-28', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000002', 100, now() - interval '90 days', now() - interval '30 days'),
  -- Closed Lost
  ('f1000000-0000-0000-0000-000000000018', 'Vertex Solutions - Premium', 55000, 'c1000000-0000-0000-0000-000000000006', '2026-06-18', 'b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000005', 0, now() - interval '70 days', now() - interval '9 days'),
  ('f1000000-0000-0000-0000-000000000019', 'BrightPath - Full Suite', 32000, 'c1000000-0000-0000-0000-000000000006', '2026-06-12', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000010', 0, now() - interval '65 days', now() - interval '15 days'),
  -- On Hold
  ('f1000000-0000-0000-0000-000000000020', 'Solara Energy - Phase 2', 125000, 'c1000000-0000-0000-0000-000000000007', '2026-09-15', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000013', 5, now() - interval '35 days', now() - interval '14 days'),
  -- More deals for better analytics
  ('f1000000-0000-0000-0000-000000000021', 'Meridian Health - Expansion', 72000, 'c1000000-0000-0000-0000-000000000005', '2026-05-15', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000003', 100, now() - interval '100 days', now() - interval '43 days'),
  ('f1000000-0000-0000-0000-000000000022', 'Ironclad Security - Starter', 15000, 'c1000000-0000-0000-0000-000000000005', '2026-04-20', 'b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000012', 100, now() - interval '120 days', now() - interval '68 days'),
  ('f1000000-0000-0000-0000-000000000023', 'Nexus Logistics - Pilot', 22000, 'c1000000-0000-0000-0000-000000000005', '2026-04-10', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000014', 100, now() - interval '130 days', now() - interval '78 days'),
  ('f1000000-0000-0000-0000-000000000024', 'Atlas Manufacturing - POC', 48000, 'c1000000-0000-0000-0000-000000000005', '2026-05-05', 'b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000007', 100, now() - interval '110 days', now() - interval '53 days'),
  ('f1000000-0000-0000-0000-000000000025', 'Stratos Aerospace - Assessment', 38000, 'c1000000-0000-0000-0000-000000000006', '2026-05-20', 'b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000009', 0, now() - interval '95 days', now() - interval '38 days');

-- ============================================================
-- DEAL-CONTACT JUNCTION
-- ============================================================
INSERT INTO deal_contacts (deal_id, contact_id) VALUES
  ('f1000000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001'),
  ('f1000000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000016'),
  ('f1000000-0000-0000-0000-000000000004', 'e1000000-0000-0000-0000-000000000002'),
  ('f1000000-0000-0000-0000-000000000004', 'e1000000-0000-0000-0000-000000000017'),
  ('f1000000-0000-0000-0000-000000000007', 'e1000000-0000-0000-0000-000000000003'),
  ('f1000000-0000-0000-0000-000000000007', 'e1000000-0000-0000-0000-000000000018'),
  ('f1000000-0000-0000-0000-000000000008', 'e1000000-0000-0000-0000-000000000006'),
  ('f1000000-0000-0000-0000-000000000008', 'e1000000-0000-0000-0000-000000000020'),
  ('f1000000-0000-0000-0000-000000000010', 'e1000000-0000-0000-0000-000000000007'),
  ('f1000000-0000-0000-0000-000000000011', 'e1000000-0000-0000-0000-000000000009'),
  ('f1000000-0000-0000-0000-000000000012', 'e1000000-0000-0000-0000-000000000014'),
  ('f1000000-0000-0000-0000-000000000013', 'e1000000-0000-0000-0000-000000000004');

-- ============================================================
-- ACTIVITIES
-- ============================================================
INSERT INTO activities (id, type, subject, body, direction, duration_seconds, contact_id, deal_id, user_id, occurred_at) VALUES
  ('a2000000-0000-0000-0000-000000000001', 'call', 'Discovery call with Alex', 'Discussed platform requirements and current pain points. Interested in automation features.', 'outbound', 1800, 'e1000000-0000-0000-0000-000000000001', 'f1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', now() - interval '2 hours'),
  ('a2000000-0000-0000-0000-000000000002', 'email', 'Follow-up: Proposal sent', 'Sent comprehensive proposal including pricing tiers and implementation timeline.', 'outbound', 0, 'e1000000-0000-0000-0000-000000000003', 'f1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000001', now() - interval '3 hours'),
  ('a2000000-0000-0000-0000-000000000003', 'meeting', 'Product demo - GlobalTech', 'Live demo of enterprise features. CTO and VP Engineering attended. Very engaged.', 'outbound', 3600, 'e1000000-0000-0000-0000-000000000002', 'f1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000002', now() - interval '1 day'),
  ('a2000000-0000-0000-0000-000000000004', 'note', 'Internal: Deal strategy', 'Atlas deal is high priority. Need to schedule executive alignment meeting next week.', null, 0, null, 'f1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000002', now() - interval '1 day'),
  ('a2000000-0000-0000-0000-000000000005', 'call', 'Negotiation update - Stratos', 'Discussed contract terms. They want multi-year discount. Checking with finance.', 'inbound', 2400, 'e1000000-0000-0000-0000-000000000009', 'f1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000001', now() - interval '1 day'),
  ('a2000000-0000-0000-0000-000000000006', 'email', 'Intro: NovaBridge AI Module', 'Initial outreach about our AI analytics module. Highlighted case studies.', 'outbound', 0, 'e1000000-0000-0000-0000-000000000006', 'f1000000-0000-0000-0000-000000000008', 'b1000000-0000-0000-0000-000000000001', now() - interval '6 hours'),
  ('a2000000-0000-0000-0000-000000000007', 'meeting', 'Quarterly review - Pinnacle', 'QBR with Pinnacle Financial. Renewal confirmed for next year. Upsell opportunity identified.', 'outbound', 5400, 'e1000000-0000-0000-0000-000000000004', 'f1000000-0000-0000-0000-000000000013', 'b1000000-0000-0000-0000-000000000003', now() - interval '2 days'),
  ('a2000000-0000-0000-0000-000000000008', 'call', 'Cold call - Cedar Retail', 'Initial outreach. Spoke with procurement. They have budget cycle in Q3.', 'outbound', 900, 'e1000000-0000-0000-0000-000000000008', null, 'b1000000-0000-0000-0000-000000000004', now() - interval '2 days'),
  ('a2000000-0000-0000-0000-000000000009', 'email', 'Contract review - Nexus', 'Sent updated contract with revised SLA terms per their legal feedback.', 'outbound', 0, 'e1000000-0000-0000-0000-000000000014', 'f1000000-0000-0000-0000-000000000012', 'b1000000-0000-0000-0000-000000000001', now() - interval '2 days'),
  ('a2000000-0000-0000-0000-000000000010', 'call', 'Pricing discussion - Ironclad', 'Reviewed Pro tier pricing. They want to add 50 more seats. Updating proposal.', 'inbound', 1200, 'e1000000-0000-0000-0000-000000000012', 'f1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000004', now() - interval '3 days'),
  ('a2000000-0000-0000-0000-000000000011', 'meeting', 'Technical deep-dive - Quantum', 'Technical evaluation with engineering team. Integration requirements documented.', 'outbound', 7200, 'e1000000-0000-0000-0000-000000000011', 'f1000000-0000-0000-0000-000000000014', 'b1000000-0000-0000-0000-000000000001', now() - interval '5 days'),
  ('a2000000-0000-0000-0000-000000000012', 'note', 'Competitor intel - Vertex', 'Lost to competitor on pricing. They went with cheaper option. May revisit in 6 months.', null, 0, 'e1000000-0000-0000-0000-000000000005', 'f1000000-0000-0000-0000-000000000018', 'b1000000-0000-0000-0000-000000000004', now() - interval '9 days'),
  ('a2000000-0000-0000-0000-000000000013', 'email', 'Thank you - Ahmed', 'Thank you email after event meeting. Shared product overview deck.', 'outbound', 0, 'e1000000-0000-0000-0000-000000000013', 'f1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000002', now() - interval '7 days'),
  ('a2000000-0000-0000-0000-000000000014', 'call', 'Check-in call - Ryan', 'Quick status check on NovaBridge evaluation. They are in final review.', 'outbound', 600, 'e1000000-0000-0000-0000-000000000020', 'f1000000-0000-0000-0000-000000000008', 'b1000000-0000-0000-0000-000000000001', now() - interval '30 minutes'),
  ('a2000000-0000-0000-0000-000000000015', 'meeting', 'Legal review - Atlas', 'Reviewed MSA with Atlas legal team. Minor redlines on data processing agreement.', 'outbound', 5400, 'e1000000-0000-0000-0000-000000000007', 'f1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000002', now() - interval '12 days'),
  ('a2000000-0000-0000-0000-000000000016', 'email', 'Re: Implementation timeline', 'Meridian requested accelerated implementation. Discussing with PS team.', 'inbound', 0, 'e1000000-0000-0000-0000-000000000003', 'f1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000001', now() - interval '4 hours'),
  ('a2000000-0000-0000-0000-000000000017', 'call', 'Intro call - Jordan Blake', 'Initial discussion with Cascade Media. Small team, limited budget.', 'outbound', 1500, 'e1000000-0000-0000-0000-000000000015', 'f1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000004', now() - interval '1 day'),
  ('a2000000-0000-0000-0000-000000000018', 'note', 'Deal risk: Atlas stalling', 'Atlas has been slow to respond for 2 weeks. Need to escalate internally.', null, 0, null, 'f1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000003', now() - interval '10 days'),
  ('a2000000-0000-0000-0000-000000000019', 'email', 'Case study shared', 'Shared healthcare case study with Meridian team per their request.', 'outbound', 0, 'e1000000-0000-0000-0000-000000000018', 'f1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000001', now() - interval '1 day'),
  ('a2000000-0000-0000-0000-000000000020', 'meeting', 'Executive alignment - Stratos', 'VP-level meeting. Aligned on value proposition and next steps for signing.', 'outbound', 3600, 'e1000000-0000-0000-0000-000000000009', 'f1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000001', now() - interval '3 days');

-- ============================================================
-- TASKS
-- ============================================================
INSERT INTO tasks (id, title, due_at, priority, status, contact_id, deal_id, owner_id, created_at) VALUES
  -- Overdue
  ('e2000000-0000-0000-0000-000000000001', 'Follow up with Atlas Manufacturing on contract', now() - interval '2 days', 'high', 'overdue', 'e1000000-0000-0000-0000-000000000007', 'f1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000002', now() - interval '10 days'),
  ('e2000000-0000-0000-0000-000000000002', 'Send revised pricing to Vertex Solutions', now() - interval '1 day', 'high', 'overdue', 'e1000000-0000-0000-0000-000000000005', 'f1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000004', now() - interval '5 days'),
  ('e2000000-0000-0000-0000-000000000003', 'Update CRM records for Q2 closed deals', now() - interval '3 days', 'medium', 'overdue', null, null, 'b1000000-0000-0000-0000-000000000003', now() - interval '7 days'),
  -- Due today
  ('e2000000-0000-0000-0000-000000000004', 'Call Rachel Kim - NovaBridge demo feedback', now(), 'high', 'open', 'e1000000-0000-0000-0000-000000000006', 'f1000000-0000-0000-0000-000000000008', 'b1000000-0000-0000-0000-000000000001', now() - interval '2 days'),
  ('e2000000-0000-0000-0000-000000000005', 'Prepare Meridian Health proposal revision', now(), 'high', 'open', 'e1000000-0000-0000-0000-000000000003', 'f1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000001', now() - interval '3 days'),
  ('e2000000-0000-0000-0000-000000000006', 'Schedule team pipeline review meeting', now(), 'medium', 'open', null, null, 'b1000000-0000-0000-0000-000000000003', now() - interval '1 day'),
  ('e2000000-0000-0000-0000-000000000007', 'Send contract to Stratos legal team', now(), 'high', 'open', 'e1000000-0000-0000-0000-000000000009', 'f1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000001', now() - interval '2 days'),
  -- Upcoming
  ('e2000000-0000-0000-0000-000000000008', 'Quarterly forecast report for leadership', now() + interval '1 day', 'high', 'open', null, null, 'b1000000-0000-0000-0000-000000000003', now() - interval '5 days'),
  ('e2000000-0000-0000-0000-000000000009', 'Research Ironclad Security competitors', now() + interval '2 days', 'medium', 'open', 'e1000000-0000-0000-0000-000000000012', 'f1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000004', now() - interval '4 days'),
  ('e2000000-0000-0000-0000-000000000010', 'Prepare GlobalTech enterprise demo environment', now() + interval '3 days', 'high', 'open', 'e1000000-0000-0000-0000-000000000002', 'f1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000002', now() - interval '1 day'),
  ('e2000000-0000-0000-0000-000000000011', 'Check in with Pierre Dubois re: timeline', now() + interval '4 days', 'low', 'open', 'e1000000-0000-0000-0000-000000000009', 'f1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000001', now() - interval '2 days'),
  ('e2000000-0000-0000-0000-000000000012', 'Review Nexus Logistics SLA requirements', now() + interval '5 days', 'medium', 'open', 'e1000000-0000-0000-0000-000000000014', 'f1000000-0000-0000-0000-000000000012', 'b1000000-0000-0000-0000-000000000001', now() - interval '3 days'),
  -- Completed
  ('e2000000-0000-0000-0000-000000000013', 'Send Pinnacle Financial renewal docs', now() - interval '5 days', 'high', 'complete', 'e1000000-0000-0000-0000-000000000004', 'f1000000-0000-0000-0000-000000000013', 'b1000000-0000-0000-0000-000000000003', now() - interval '12 days'),
  ('e2000000-0000-0000-0000-000000000014', 'Onboard Quantum Dynamics account', now() - interval '10 days', 'medium', 'complete', 'e1000000-0000-0000-0000-000000000011', 'f1000000-0000-0000-0000-000000000014', 'b1000000-0000-0000-0000-000000000001', now() - interval '15 days'),
  ('e2000000-0000-0000-0000-000000000015', 'Update team on Acme add-on closure', now() - interval '15 days', 'low', 'complete', 'e1000000-0000-0000-0000-000000000001', 'f1000000-0000-0000-0000-000000000015', 'b1000000-0000-0000-0000-000000000001', now() - interval '20 days');

-- ============================================================
-- Enable RLS on all tables
-- ============================================================
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE pipeline_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Allow public read access for demo (open RLS)
CREATE POLICY "Allow public read" ON teams FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON users FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON pipeline_stages FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON companies FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON contacts FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON deals FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON deal_contacts FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON activities FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON tasks FOR SELECT USING (true);

-- Allow public insert/update/delete for demo
CREATE POLICY "Allow public write" ON deals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public write" ON tasks FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public write" ON activities FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public write" ON contacts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public write" ON companies FOR ALL USING (true) WITH CHECK (true);
