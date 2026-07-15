// ============================================================
// CRM DASHBOARD — ANALYTICS MODULE
// Revenue Chart · Funnel · Sales by Rep · Lead Sources
// ============================================================

import store from '../data/store.js';
import { icons } from '../utils/dom.js';
import { formatCurrency, formatPercent } from '../utils/formatters.js';

export function renderAnalytics(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Analytics</h1>
        <p class="page-subtitle">Revenue insights and performance metrics</p>
      </div>
      <div class="page-header-right">
        <select class="form-select" id="analytics-date-filter" style="width: auto; padding: 6px 32px 6px 12px; font-size: 13px;">
          <option value="6">Last 6 Months</option>
          <option value="3">Last 3 Months</option>
          <option value="12">This Year</option>
        </select>
      </div>
    </div>

    <div class="analytics-grid">
      <!-- Revenue Trend -->
      <div class="card card-elevated analytics-chart-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Revenue Trend</h3>
            <p class="card-subtitle">Closed revenue over time</p>
          </div>
        </div>
        <div class="chart-container" id="revenue-trend-container" style="height: 300px;">
          <canvas id="revenue-trend-chart"></canvas>
        </div>
      </div>

      <!-- Lead Source Attribution -->
      <div class="card card-elevated analytics-chart-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Lead Source Attribution</h3>
            <p class="card-subtitle">Contact distribution by source</p>
          </div>
        </div>
        <div class="chart-container" style="height: 300px;">
          <canvas id="lead-source-chart"></canvas>
        </div>
      </div>

      <!-- Sales Funnel -->
      <div class="card card-elevated analytics-chart-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Pipeline Funnel</h3>
            <p class="card-subtitle">Deal progression through stages</p>
          </div>
        </div>
        <div id="funnel-container" class="funnel-container" style="padding: 16px 0;"></div>
      </div>

      <!-- Sales by Rep -->
      <div class="card card-elevated analytics-chart-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Sales by Rep</h3>
            <p class="card-subtitle">Revenue comparison per rep</p>
          </div>
        </div>
        <div class="chart-container" style="height: 300px;">
          <canvas id="sales-by-rep-chart"></canvas>
        </div>
      </div>
    </div>
  `;

  // Delay chart rendering slightly for animations
  setTimeout(() => {
    renderRevenueTrendChart(6);
    renderLeadSourceChart();
    renderFunnel();
    renderSalesByRepChart();
    setupDateFilter();
  }, 200);
}

function setupDateFilter() {
  const filter = document.getElementById('analytics-date-filter');
  if (!filter) return;
  filter.addEventListener('change', (e) => {
    const months = parseInt(e.target.value, 10);
    renderRevenueTrendChart(months);
  });
}

// ============================================================
// REVENUE TREND LINE CHART
// ============================================================

function renderRevenueTrendChart(monthsCount = 6) {
  const container = document.getElementById('revenue-trend-container');
  if (!container || typeof Chart === 'undefined') return;

  // Recreate canvas to destroy old chart instance
  container.innerHTML = '<canvas id="revenue-trend-chart"></canvas>';
  const canvas = document.getElementById('revenue-trend-chart');

  const data = store.getRevenueByMonth(monthsCount);
  const style = getComputedStyle(document.documentElement);
  const textColor = style.getPropertyValue('--text-secondary').trim();
  const gridColor = style.getPropertyValue('--border-subtle').trim();
  const accentColor = style.getPropertyValue('--accent').trim() || '#3b82f6';
  const successColor = '#22c55e';

  new Chart(canvas, {
    type: 'line',
    data: {
      labels: data.map(d => d.label),
      datasets: [{
        label: 'Revenue',
        data: data.map(d => d.revenue),
        borderColor: accentColor,
        backgroundColor: accentColor + '15',
        fill: true,
        tension: 0.4,
        borderWidth: 2.5,
        pointBackgroundColor: accentColor,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: style.getPropertyValue('--bg-elevated').trim(),
          titleColor: style.getPropertyValue('--text-primary').trim(),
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
      animation: { duration: 1200, easing: 'easeOutQuart' },
    }
  });
}

// ============================================================
// LEAD SOURCE DOUGHNUT
// ============================================================

function renderLeadSourceChart() {
  const canvas = document.getElementById('lead-source-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const data = store.getLeadSourceBreakdown();
  const style = getComputedStyle(document.documentElement);
  const textColor = style.getPropertyValue('--text-secondary').trim();

  const colors = ['#3b82f6', '#22c55e', '#8b5cf6', '#f59e0b', '#06b6d4', '#ec4899', '#ef4444'];
  const sourceLabels = {
    referral: 'Referral', organic: 'Organic', paid_search: 'Paid Search',
    outbound: 'Outbound', social: 'Social', event: 'Event', partner: 'Partner', unknown: 'Unknown'
  };

  new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: data.map(d => sourceLabels[d.source] || d.source),
      datasets: [{
        data: data.map(d => d.count),
        backgroundColor: colors.slice(0, data.length),
        borderWidth: 0,
        borderRadius: 4,
        spacing: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: textColor,
            font: { family: 'Inter', size: 12 },
            padding: 14,
            usePointStyle: true,
            pointStyleWidth: 10,
          }
        },
        tooltip: {
          backgroundColor: style.getPropertyValue('--bg-elevated').trim(),
          titleColor: style.getPropertyValue('--text-primary').trim(),
          bodyColor: textColor,
          borderColor: style.getPropertyValue('--border-default').trim(),
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          titleFont: { family: 'Inter', weight: '600' },
          bodyFont: { family: 'Inter' },
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.raw} contacts`
          }
        }
      },
      animation: { animateRotate: true, duration: 1000 }
    }
  });
}

// ============================================================
// PIPELINE FUNNEL (CSS-based)
// ============================================================

function renderFunnel() {
  const container = document.getElementById('funnel-container');
  if (!container) return;

  const funnelData = store.getFunnelData();
  const maxValue = Math.max(...funnelData.map(d => d.value), 1);

  container.innerHTML = funnelData.map((stage, i) => {
    const width = Math.max((stage.value / maxValue) * 100, 8);
    return `
      <div class="funnel-stage" style="animation: fadeInLeft 400ms ease ${i * 100}ms both;">
        <span class="funnel-stage-name">${stage.name}</span>
        <div class="funnel-bar-wrapper">
          <div class="funnel-bar" style="width: ${width}%; background: ${stage.color}; --target-width: ${width}%">
            <span class="funnel-bar-label">${formatCurrency(stage.value, true)} · ${stage.count} deals</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// SALES BY REP BAR CHART
// ============================================================

function renderSalesByRepChart() {
  const canvas = document.getElementById('sales-by-rep-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const data = store.getRevenueByRep();
  const style = getComputedStyle(document.documentElement);
  const textColor = style.getPropertyValue('--text-secondary').trim();
  const gridColor = style.getPropertyValue('--border-subtle').trim();

  const colors = ['#3b82f6', '#22c55e', '#8b5cf6', '#f59e0b'];

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: data.map(d => d.name.split(' ')[0]),
      datasets: [
        {
          label: 'Closed Revenue',
          data: data.map(d => d.revenue),
          backgroundColor: colors.map(c => c + 'cc'),
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Open Pipeline',
          data: data.map(d => d.pipeline),
          backgroundColor: colors.map(c => c + '40'),
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: textColor,
            font: { family: 'Inter', size: 11 },
            usePointStyle: true,
            pointStyleWidth: 10,
          }
        },
        tooltip: {
          backgroundColor: style.getPropertyValue('--bg-elevated').trim(),
          titleColor: style.getPropertyValue('--text-primary').trim(),
          bodyColor: textColor,
          borderColor: gridColor,
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          titleFont: { family: 'Inter', weight: '600' },
          bodyFont: { family: 'Inter' },
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${formatCurrency(ctx.raw, true)}`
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
      animation: { duration: 1000, easing: 'easeOutQuart' },
    }
  });
}
