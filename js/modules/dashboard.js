// ============================================================
// CRM DASHBOARD — DASHBOARD MODULE
// KPI Cards · Activity Feed · Charts
// ============================================================

import store from '../data/store.js';
import { icons, getActivityIcon, getActivityIconClass, showModal, showToast } from '../utils/dom.js';
import { formatCurrency, formatNumber, formatPercent, timeAgo, getInitials, getAvatarColor } from '../utils/formatters.js';
import { animateCounter } from '../app.js';

export function renderDashboard(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Welcome back, Sarah. Here's what's happening today.</p>
      </div>
      <div class="page-header-right">
        <button class="btn btn-secondary btn-sm" id="btn-filter-dashboard">${icons.filter} <span>Filter</span></button>
        <button class="btn btn-primary btn-sm" id="btn-quick-add">${icons.plus} <span>Quick Add</span></button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="kpi-grid" id="kpi-grid"></div>

    <!-- Dashboard Content Grid -->
    <div class="dashboard-grid">
      <!-- Pipeline Summary Chart -->
      <div class="card card-elevated analytics-chart-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Pipeline Overview</h3>
            <p class="card-subtitle">Deal distribution by stage</p>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="pipeline-chart"></canvas>
        </div>
      </div>

      <!-- Revenue Trend Mini -->
      <div class="card card-elevated analytics-chart-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Revenue Trend</h3>
            <p class="card-subtitle">Closed revenue over 6 months</p>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="revenue-mini-chart"></canvas>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="card card-elevated">
        <div class="card-header">
          <div>
            <h3 class="card-title">Recent Activity</h3>
            <p class="card-subtitle">Latest interactions</p>
          </div>
          <a href="#analytics" class="btn btn-ghost btn-xs">View All</a>
        </div>
        <div class="activity-feed" id="activity-feed"></div>
      </div>

      <!-- Upcoming Tasks -->
      <div class="card card-elevated">
        <div class="card-header">
          <div>
            <h3 class="card-title">Upcoming Tasks</h3>
            <p class="card-subtitle">${store.getOverdueTasks().length} overdue</p>
          </div>
          <a href="#tasks" class="btn btn-ghost btn-xs">View All</a>
        </div>
        <div id="upcoming-tasks"></div>
      </div>
    </div>
  `;

  renderKPICards();
  renderActivityFeed();
  renderUpcomingTasks();
  renderPipelineChart();
  renderRevenueMiniChart();
  setupQuickAdd();
}

function setupQuickAdd() {
  const btn = document.getElementById('btn-quick-add');
  if (!btn) return;

  btn.onclick = () => {
    const contacts = store.getContacts();
    const contactOptions = contacts.map(c => `<option value="${c.id}">${c.first_name} ${c.last_name}</option>`).join('');
    
    const formHtml = `
      <div style="display: grid; grid-template-columns: 1fr; gap: 16px;">
        <div class="form-group">
          <label class="form-label">Task Title *</label>
          <input type="text" name="title" class="form-input" placeholder="E.g., Call CEO" required>
        </div>
        <div class="form-group">
          <label class="form-label">Related Contact</label>
          <select name="contact_id" class="form-select">
            <option value="">None</option>
            ${contactOptions}
          </select>
        </div>
      </div>
    `;

    showModal('Quick Add Task', formHtml, async (data) => {
      data.priority = 'medium';
      data.due_at = new Date().toISOString();
      await store.addTask(data);
      showToast('Task added successfully', 'success');
      const container = document.getElementById('page-container');
      if (container) renderDashboard(container);
    });
  };
}

// ============================================================
// KPI CARDS
// ============================================================

function renderKPICards() {
  const grid = document.getElementById('kpi-grid');
  if (!grid) return;

  const totalPipeline = store.getTotalPipelineValue();
  const revenueMTD = store.getRevenueMTD();
  const revenuePrev = store.getRevenuePreviousMonth();
  const leadsMTD = store.getLeadsMTD();
  const convRate = store.getConversionRate();
  const avgCycle = store.getAvgDealCycleTime();
  const atRisk = store.getAtRiskDealsCount();

  const revenueDelta = revenuePrev > 0 ? ((revenueMTD - revenuePrev) / revenuePrev * 100) : 0;

  const kpis = [
    { label: 'Total Pipeline', value: totalPipeline, format: 'currency', icon: icons.dollarSign, iconClass: 'metric-icon-blue', delta: '+12.5%', deltaType: 'positive', period: 'vs last month' },
    { label: 'Revenue MTD', value: revenueMTD, format: 'currency', icon: icons.trendingUp, iconClass: 'metric-icon-green', delta: revenueDelta >= 0 ? `+${revenueDelta.toFixed(1)}%` : `${revenueDelta.toFixed(1)}%`, deltaType: revenueDelta >= 0 ? 'positive' : 'negative', period: 'vs last month' },
    { label: 'Leads This Month', value: leadsMTD, format: 'number', icon: icons.users, iconClass: 'metric-icon-purple', delta: '+8', deltaType: 'positive', period: 'new contacts' },
    { label: 'Conversion Rate', value: convRate, format: 'percent', icon: icons.target, iconClass: 'metric-icon-cyan', delta: '+2.3%', deltaType: 'positive', period: 'rolling 90d' },
    { label: 'Avg Cycle Time', value: avgCycle, format: 'days', icon: icons.clock, iconClass: 'metric-icon-warning', delta: '-4 days', deltaType: 'positive', period: 'vs last quarter' },
    { label: 'At-Risk Deals', value: atRisk, format: 'number', icon: icons.alertTriangle, iconClass: 'metric-icon-danger', delta: atRisk > 0 ? 'Needs attention' : 'All clear', deltaType: atRisk > 0 ? 'negative' : 'positive', period: '14+ days stale' },
  ];

  grid.innerHTML = kpis.map((kpi, i) => `
    <div class="kpi-card" style="animation-delay: ${i * 60}ms">
      <div class="kpi-card-header">
        <span class="kpi-card-label">${kpi.label}</span>
        <div class="kpi-card-icon ${kpi.iconClass}">${kpi.icon}</div>
      </div>
      <div class="kpi-card-value" data-target="${kpi.value}" data-format="${kpi.format}">—</div>
      <div class="kpi-card-footer">
        <span class="kpi-card-delta ${kpi.deltaType}">${kpi.deltaType === 'positive' ? '↑' : '↓'} ${kpi.delta}</span>
        <span class="kpi-card-period">${kpi.period}</span>
      </div>
    </div>
  `).join('');

  // Animate counters after a brief delay
  setTimeout(() => {
    grid.querySelectorAll('.kpi-card-value').forEach(el => {
      const target = parseFloat(el.dataset.target);
      const format = el.dataset.format;
      let prefix = '', suffix = '';
      if (format === 'currency') prefix = '$';
      if (format === 'percent') suffix = '%';
      if (format === 'days') suffix = ' days';
      animateCounter(el, target, 1200, prefix, suffix);
    });
  }, 300);
}

// ============================================================
// ACTIVITY FEED
// ============================================================

function renderActivityFeed() {
  const feed = document.getElementById('activity-feed');
  if (!feed) return;

  const activities = store.getRecentActivities(8);

  feed.innerHTML = activities.map(act => {
    const user = store.getUser(act.user_id);
    const contact = act.contact_id ? store.getContact(act.contact_id) : null;
    const contactName = contact ? `${contact.first_name} ${contact.last_name}` : '';

    return `
      <div class="activity-feed-item">
        <div class="activity-feed-icon ${getActivityIconClass(act.type)}">
          ${getActivityIcon(act.type)}
        </div>
        <div class="activity-feed-content">
          <div class="activity-feed-text">
            <strong>${user?.name || 'Unknown'}</strong> ${getActivityVerb(act.type)} ${contactName ? `with <strong>${contactName}</strong>` : ''}
            — ${act.subject}
          </div>
          <div class="activity-feed-time">${timeAgo(act.occurred_at)}</div>
        </div>
      </div>
    `;
  }).join('');
}

function getActivityVerb(type) {
  switch (type) {
    case 'call': return 'had a call';
    case 'email': return 'sent an email';
    case 'meeting': return 'had a meeting';
    case 'note': return 'added a note';
    default: return 'logged activity';
  }
}

// ============================================================
// UPCOMING TASKS WIDGET
// ============================================================

function renderUpcomingTasks() {
  const container = document.getElementById('upcoming-tasks');
  if (!container) return;

  const overdue = store.getOverdueTasks();
  const today = store.getTodayTasks();
  const upcoming = store.getUpcomingTasks().slice(0, 3);
  const allTasks = [...overdue, ...today, ...upcoming].slice(0, 6);

  container.innerHTML = allTasks.map(task => {
    const contact = task.contact_id ? store.getContact(task.contact_id) : null;
    const isOverdue = task.status === 'overdue';
    const isToday = !isOverdue && task.status === 'open' && new Date(task.due_at).toDateString() === new Date().toDateString();

    return `
      <div class="upcoming-task-item">
        <div class="upcoming-task-check ${task.status === 'complete' ? 'completed' : ''}" data-task-id="${task.id}">
          ${task.status === 'complete' ? icons.check : ''}
        </div>
        <div class="upcoming-task-info">
          <div class="upcoming-task-title">${task.title}</div>
          <div class="upcoming-task-meta">
            ${contact ? contact.first_name + ' ' + contact.last_name : ''}
            ${isOverdue ? ' · <span class="text-danger">Overdue</span>' : isToday ? ' · <span class="text-accent">Today</span>' : ''}
          </div>
        </div>
        <span class="upcoming-task-priority" style="background: var(--${task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'success'})"></span>
      </div>
    `;
  }).join('');
}

// ============================================================
// CHARTS (using Chart.js)
// ============================================================

function renderPipelineChart() {
  const canvas = document.getElementById('pipeline-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const funnelData = store.getFunnelData();

  new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: funnelData.map(d => d.name),
      datasets: [{
        data: funnelData.map(d => d.value),
        backgroundColor: funnelData.map(d => d.color),
        borderWidth: 0,
        borderRadius: 4,
        spacing: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
            font: { family: 'Inter', size: 12 },
            padding: 16,
            usePointStyle: true,
            pointStyleWidth: 10,
          }
        },
        tooltip: {
          backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-elevated').trim(),
          titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
          bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
          borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-default').trim(),
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          titleFont: { family: 'Inter', weight: '600' },
          bodyFont: { family: 'Inter' },
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${formatCurrency(ctx.raw, true)}`
          }
        }
      },
      animation: {
        animateRotate: true,
        duration: 1000,
      }
    }
  });
}

function renderRevenueMiniChart() {
  const canvas = document.getElementById('revenue-mini-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const data = store.getRevenueByMonth();
  const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim();
  const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--border-subtle').trim();
  const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#3b82f6';

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: data.map(d => d.label),
      datasets: [{
        data: data.map(d => d.revenue),
        backgroundColor: data.map((_, i) => i === data.length - 1 ? accentColor : accentColor + '60'),
        borderRadius: 6,
        borderSkipped: false,
        barThickness: 32,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-elevated').trim(),
          titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
          bodyColor: textColor,
          borderColor: gridColor,
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          titleFont: { family: 'Inter', weight: '600' },
          bodyFont: { family: 'Inter' },
          callbacks: {
            label: (ctx) => ` Revenue: ${formatCurrency(ctx.raw, true)}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: textColor, font: { family: 'Inter', size: 11 } },
          border: { display: false },
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            font: { family: 'Inter', size: 11 },
            callback: (v) => formatCurrency(v, true),
          },
          border: { display: false },
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeOutQuart',
      }
    }
  });
}
