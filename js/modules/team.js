// ============================================================
// CRM DASHBOARD — TEAM MODULE
// Leaderboard · Quota Attainment · Activity Summary
// ============================================================

import store from '../data/store.js';
import { icons } from '../utils/dom.js';
import { formatCurrency, formatPercent, formatNumber, getInitials, getAvatarColor } from '../utils/formatters.js';

export function renderTeam(container, monthsCount = 1) {
  const reps = store.getRevenueByRep(monthsCount);
  const totalRevenue = reps.reduce((sum, r) => sum + r.revenue, 0);
  const totalPipeline = reps.reduce((sum, r) => sum + r.pipeline, 0);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Team Performance</h1>
        <p class="page-subtitle">Monitor team metrics and quota attainment</p>
      </div>
      <div class="page-header-right">
        <select class="form-select" id="team-date-filter" style="width: auto; padding: 6px 32px 6px 12px; font-size: 13px;">
          <option value="1" ${monthsCount === 1 ? 'selected' : ''}>This Month</option>
          <option value="3" ${monthsCount === 3 ? 'selected' : ''}>This Quarter</option>
          <option value="12" ${monthsCount === 12 ? 'selected' : ''}>This Year</option>
        </select>
      </div>
    </div>

    <!-- Team KPIs -->
    <div class="kpi-grid" style="margin-bottom: 32px;">
      <div class="kpi-card" style="animation-delay: 0ms">
        <div class="kpi-card-header">
          <span class="kpi-card-label">Team Revenue</span>
          <div class="kpi-card-icon metric-icon-green">${icons.trendingUp}</div>
        </div>
        <div class="kpi-card-value">${formatCurrency(totalRevenue, true)}</div>
        <div class="kpi-card-footer">
          <span class="kpi-card-delta positive">↑ Closed won</span>
        </div>
      </div>
      <div class="kpi-card" style="animation-delay: 60ms">
        <div class="kpi-card-header">
          <span class="kpi-card-label">Open Pipeline</span>
          <div class="kpi-card-icon metric-icon-blue">${icons.dollarSign}</div>
        </div>
        <div class="kpi-card-value">${formatCurrency(totalPipeline, true)}</div>
        <div class="kpi-card-footer">
          <span class="kpi-card-delta positive">↑ Active deals</span>
        </div>
      </div>
      <div class="kpi-card" style="animation-delay: 120ms">
        <div class="kpi-card-header">
          <span class="kpi-card-label">Team Members</span>
          <div class="kpi-card-icon metric-icon-purple">${icons.users}</div>
        </div>
        <div class="kpi-card-value">${reps.length}</div>
        <div class="kpi-card-footer">
          <span class="kpi-card-period">Active reps</span>
        </div>
      </div>
      <div class="kpi-card" style="animation-delay: 180ms">
        <div class="kpi-card-header">
          <span class="kpi-card-label">Total Activities</span>
          <div class="kpi-card-icon metric-icon-cyan">${icons.activity}</div>
        </div>
        <div class="kpi-card-value">${store.getActivities().length}</div>
        <div class="kpi-card-footer">
          <span class="kpi-card-delta positive">↑ This period</span>
        </div>
      </div>
    </div>

    <div class="team-grid">
      <!-- Leaderboard -->
      <div class="card card-elevated">
        <div class="card-header">
          <div>
            <h3 class="card-title">${icons.trophy} Revenue Leaderboard</h3>
            <p class="card-subtitle">Ranked by closed revenue</p>
          </div>
        </div>
        <div id="leaderboard"></div>
      </div>

      <!-- Quota Attainment -->
      <div class="card card-elevated">
        <div class="card-header">
          <div>
            <h3 class="card-title">Quota Attainment</h3>
            <p class="card-subtitle">Monthly quota progress</p>
          </div>
        </div>
        <div id="quota-section"></div>
      </div>

      <!-- Activity Breakdown -->
      <div class="card card-elevated">
        <div class="card-header">
          <div>
            <h3 class="card-title">Activity Breakdown</h3>
            <p class="card-subtitle">Actions by rep this period</p>
          </div>
        </div>
        <div id="activity-breakdown"></div>
      </div>

      <!-- Pipeline Coverage -->
      <div class="card card-elevated">
        <div class="card-header">
          <div>
            <h3 class="card-title">Pipeline Coverage</h3>
            <p class="card-subtitle">Open pipeline vs remaining quota</p>
          </div>
        </div>
        <div id="pipeline-coverage"></div>
      </div>
    </div>
  `;

  renderLeaderboard(reps);
  renderQuotaAttainment(reps, monthsCount);
  renderActivityBreakdown(reps, monthsCount);
  renderPipelineCoverage(reps);
  setupTeamFilter(container);
}

function setupTeamFilter(container) {
  const filter = document.getElementById('team-date-filter');
  if (!filter) return;
  filter.addEventListener('change', (e) => {
    const months = parseInt(e.target.value, 10);
    renderTeam(container, months);
  });
}

function renderLeaderboard(reps) {
  const container = document.getElementById('leaderboard');
  if (!container) return;

  container.innerHTML = reps.map((rep, i) => {
    const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : 'rank-other';
    const team = store.teams?.find(t => t.id === rep.team_id);

    return `
      <div class="leaderboard-item" style="animation: fadeInUp 300ms ease ${i * 80}ms both;">
        <div class="leaderboard-rank ${rankClass}">${i + 1}</div>
        <div class="avatar avatar-md ${getAvatarColor(rep.name)}">${getInitials(rep.name)}</div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${rep.name}</div>
          <div class="leaderboard-team">${team?.name || ''} · ${rep.deals_won} deals won</div>
        </div>
        <div class="leaderboard-value">${formatCurrency(rep.revenue, true)}</div>
      </div>
    `;
  }).join('');
}

function renderQuotaAttainment(reps, monthsCount = 1) {
  const container = document.getElementById('quota-section');
  if (!container) return;

  container.innerHTML = reps.map((rep, i) => {
    const quota = (rep.quota_monthly || 0) * monthsCount;
    const pct = quota > 0 ? Math.min((rep.revenue / quota) * 100, 150) : 0;
    const pctDisplay = quota > 0 ? Math.round((rep.revenue / quota) * 100) : 0;
    const progressClass = pct >= 100 ? 'progress-success' : pct >= 70 ? 'progress-accent' : pct >= 40 ? 'progress-warning' : 'progress-danger';
    const textClass = pct >= 100 ? 'text-success' : pct >= 70 ? 'text-accent' : pct >= 40 ? 'text-warning' : 'text-danger';

    return `
      <div class="quota-item" style="animation: fadeInUp 300ms ease ${i * 80}ms both;">
        <div class="quota-info">
          <div class="quota-name">${rep.name.split(' ')[0]}</div>
          <div class="quota-values">${formatCurrency(rep.revenue, true)} / ${formatCurrency(quota, true)}</div>
        </div>
        <div class="quota-bar-wrapper">
          <div class="progress-bar" style="flex:1">
            <div class="progress-bar-fill ${progressClass}" style="width: ${Math.min(pct, 100)}%"></div>
          </div>
          <span class="quota-percentage ${textClass}">${pctDisplay}%</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderActivityBreakdown(reps, monthsCount = 1) {
  const container = document.getElementById('activity-breakdown');
  if (!container) return;

  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - monthsCount + 1, 1);
  const allActivities = store.getActivities().filter(a => new Date(a.occurred_at) >= startDate);

  container.innerHTML = `
    <div class="table-wrapper" style="border: none;">
      <table class="data-table">
        <thead>
          <tr>
            <th>Rep</th>
            <th>Calls</th>
            <th>Emails</th>
            <th>Meetings</th>
            <th>Notes</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${reps.map(rep => {
            const repActivities = allActivities.filter(a => a.user_id === rep.id);
            const calls = repActivities.filter(a => a.type === 'call').length;
            const emails = repActivities.filter(a => a.type === 'email').length;
            const meetings = repActivities.filter(a => a.type === 'meeting').length;
            const notes = repActivities.filter(a => a.type === 'note').length;
            const total = calls + emails + meetings + notes;

            return `
              <tr>
                <td>
                  <div class="flex items-center gap-2">
                    <div class="avatar avatar-xs ${getAvatarColor(rep.name)}">${getInitials(rep.name)}</div>
                    <span class="font-medium">${rep.name.split(' ')[0]}</span>
                  </div>
                </td>
                <td>${calls}</td>
                <td>${emails}</td>
                <td>${meetings}</td>
                <td>${notes}</td>
                <td><strong>${total}</strong></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderPipelineCoverage(reps) {
  const container = document.getElementById('pipeline-coverage');
  if (!container) return;

  container.innerHTML = reps.map((rep, i) => {
    const remainingQuota = Math.max(rep.quota_monthly - rep.revenue, 0);
    const coverage = remainingQuota > 0 ? (rep.pipeline / remainingQuota) : (rep.pipeline > 0 ? 999 : 0);
    const coverageDisplay = Math.min(coverage, 10).toFixed(1);
    const barWidth = Math.min((coverage / 5) * 100, 100); // 5x is max
    const coverageClass = coverage >= 3 ? 'progress-success' : coverage >= 2 ? 'progress-accent' : coverage >= 1 ? 'progress-warning' : 'progress-danger';
    const textClass = coverage >= 3 ? 'text-success' : coverage >= 2 ? 'text-accent' : coverage >= 1 ? 'text-warning' : 'text-danger';

    return `
      <div class="quota-item" style="animation: fadeInUp 300ms ease ${i * 80}ms both;">
        <div class="quota-info">
          <div class="quota-name">${rep.name.split(' ')[0]}</div>
          <div class="quota-values">Pipeline: ${formatCurrency(rep.pipeline, true)}</div>
        </div>
        <div class="quota-bar-wrapper">
          <div class="progress-bar" style="flex:1">
            <div class="progress-bar-fill ${coverageClass}" style="width: ${barWidth}%"></div>
          </div>
          <span class="quota-percentage ${textClass}">${coverageDisplay}x</span>
        </div>
      </div>
    `;
  }).join('');
}
