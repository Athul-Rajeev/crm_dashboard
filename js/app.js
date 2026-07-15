// ============================================================
// CRM DASHBOARD — APP.JS
// Router · Navigation · Module Loading · Init
// ============================================================

import store from './data/store.js';
import { $, $$, icons, showToast } from './utils/dom.js';
import { getInitials, getAvatarColor } from './utils/formatters.js';
import { renderDashboard } from './modules/dashboard.js';
import { renderPipeline } from './modules/pipeline.js';
import { renderContacts, renderContactDetail } from './modules/contacts.js';
import { renderTasks } from './modules/tasks.js';
import { renderAnalytics } from './modules/analytics.js';
import { renderTeam } from './modules/team.js';
import { setupGlobalSearch } from './modules/search.js';
import { renderCompanies } from './modules/companies.js';
import { renderSettings } from './modules/settings.js';
// ============================================================
// ROUTE CONFIG
// ============================================================

const ROUTES = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview & KPIs', render: renderDashboard, icon: 'home' },
  pipeline:  { title: 'Pipeline', subtitle: 'Sales Pipeline', render: renderPipeline, icon: 'kanban' },
  contacts:  { title: 'Contacts', subtitle: 'Contact Directory', render: renderContacts, icon: 'users' },
  companies: { title: 'Companies', subtitle: 'Target Accounts', render: renderCompanies, icon: 'building' },
  tasks:     { title: 'Tasks', subtitle: 'Task Management', render: renderTasks, icon: 'checkSquare' },
  analytics: { title: 'Analytics', subtitle: 'Reports & Charts', render: renderAnalytics, icon: 'barChart' },
  team:      { title: 'Team', subtitle: 'Team Performance', render: renderTeam, icon: 'trophy' },
  settings:  { title: 'Settings', subtitle: 'CRM Configuration', render: renderSettings, icon: 'settings' },
};

let currentRoute = 'dashboard';

// ============================================================
// INITIALIZATION
// ============================================================

export async function initApp() {
  await store.init();

  renderSidebar();
  renderTopbar();
  setupRouter();
  setupThemeToggle();
  setupSidebarToggle();
  setupGlobalSearch();
  setupNotifications();

  // Show login or app based on demo mode
  const loginScreen = $('#login-screen');
  const appLayout = $('#app');

  if (loginScreen) loginScreen.classList.add('hidden');
  if (appLayout) appLayout.classList.remove('hidden');

  // Navigate to initial route
  const hash = window.location.hash.slice(1) || 'dashboard';
  navigateTo(hash);
}

// ============================================================
// ROUTER
// ============================================================

function setupRouter() {
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.slice(1) || 'dashboard';
    navigateTo(hash);
  });
}

function navigateTo(route) {
  // Handle contact detail: contact/ct1
  let contactId = null;
  if (route.startsWith('contact/')) {
    contactId = route.split('/')[1];
    route = 'contact-detail';
  }

  // Validate route
  if (route !== 'contact-detail' && !ROUTES[route]) {
    route = 'dashboard';
  }

  currentRoute = route;

  // Update nav active state
  $$('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.route === route || (route === 'contact-detail' && item.dataset.route === 'contacts'));
  });

  // Update topbar title
  const topbarTitle = $('#topbar-title');
  if (topbarTitle) {
    if (route === 'contact-detail') {
      const contact = store.getContact(contactId);
      topbarTitle.textContent = contact ? `${contact.first_name} ${contact.last_name}` : 'Contact';
    } else {
      topbarTitle.textContent = ROUTES[route]?.title || 'Dashboard';
    }
  }

  // Render page content
  const container = $('#page-container');
  if (!container) return;

  // Animate out
  container.style.opacity = '0';
  container.style.transform = 'translateY(8px)';

  setTimeout(() => {
    container.innerHTML = '';
    
    if (route === 'contact-detail') {
      renderContactDetail(container, contactId);
    } else {
      ROUTES[route].render(container);
    }

    // Animate in
    requestAnimationFrame(() => {
      container.style.transition = 'opacity 300ms ease, transform 300ms ease';
      container.style.opacity = '1';
      container.style.transform = 'translateY(0)';
    });
  }, 150);
}

// ============================================================
// SIDEBAR RENDERING
// ============================================================

function renderSidebar() {
  const sidebar = $('#sidebar');
  if (!sidebar) return;

  const navItems = [
    { route: 'dashboard', icon: icons.home, label: 'Dashboard' },
    { route: 'pipeline', icon: icons.kanban, label: 'Pipeline' },
    { route: 'contacts', icon: icons.users, label: 'Contacts' },
    { route: 'companies', icon: icons.building, label: 'Companies' },
    { route: 'tasks', icon: icons.checkSquare, label: 'Tasks', badge: store.getOverdueTasks().length },
    { route: 'analytics', icon: icons.barChart, label: 'Analytics' },
    { route: 'team', icon: icons.trophy, label: 'Team' },
    { route: 'settings', icon: icons.settings, label: 'Settings' },
  ];

  const currentUser = store.getUsers()[0] || { name: 'Guest', role: 'user' }; // Default if empty

  sidebar.innerHTML = `
    <div class="sidebar-header">
      <a class="sidebar-logo" href="#dashboard">
        <div class="sidebar-logo-icon">${icons.zap}</div>
        <span class="sidebar-logo-text">Nexus<span>CRM</span></span>
      </a>
    </div>
    <nav class="sidebar-nav">
      <div class="sidebar-section-label">Main Menu</div>
      ${navItems.map(item => `
        <a class="nav-item${item.route === 'dashboard' ? ' active' : ''}" data-route="${item.route}" href="#${item.route}">
          <span class="nav-item-icon">${item.icon}</span>
          <span class="nav-item-label">${item.label}</span>
          ${item.badge ? `<span class="nav-item-badge">${item.badge}</span>` : ''}
        </a>
      `).join('')}
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user" id="sidebar-user">
        <div class="avatar avatar-sm ${getAvatarColor(currentUser.name)}">
          ${getInitials(currentUser.name)}
        </div>
        <div class="sidebar-user-info">
          <div class="sidebar-user-name">${currentUser.name}</div>
          <div class="sidebar-user-role">${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}</div>
        </div>
      </div>
    </div>
    <button class="sidebar-toggle" id="sidebar-toggle" aria-label="Toggle sidebar">
      ${icons.chevronLeft}
    </button>
  `;
}

// ============================================================
// TOPBAR RENDERING
// ============================================================

function renderTopbar() {
  const topbar = $('#topbar');
  if (!topbar) return;

  topbar.innerHTML = `
    <div class="topbar-left">
      <span class="topbar-title" id="topbar-title">Dashboard</span>
    </div>
    <div class="topbar-center">
      <div class="search-input-wrapper">
        <span class="search-icon">${icons.search}</span>
        <input type="text" class="search-input" id="global-search" placeholder="Search contacts, deals, companies..." aria-label="Search">
      </div>
    </div>
    <div class="topbar-right">
      <button class="topbar-icon-btn theme-toggle" id="theme-toggle" aria-label="Toggle theme">
        <span class="theme-toggle-icon">${icons.moon}</span>
      </button>
      <button class="topbar-icon-btn" id="notifications-btn" aria-label="Notifications" style="position:relative;">
        ${icons.bell}
        <span class="notification-badge">3</span>
      </button>
    </div>
  `;
}

// ============================================================
// THEME TOGGLE
// ============================================================

function setupThemeToggle() {
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('#theme-toggle');
    if (!toggle) return;

    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);

    const iconSpan = toggle.querySelector('.theme-toggle-icon');
    if (iconSpan) {
      iconSpan.innerHTML = next === 'dark' ? icons.moon : icons.sun;
    }

    localStorage.setItem('crm-theme', next);
  });

  // Load saved theme
  const saved = localStorage.getItem('crm-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const iconSpan = document.querySelector('#theme-toggle .theme-toggle-icon');
    if (iconSpan) {
      iconSpan.innerHTML = saved === 'dark' ? icons.moon : icons.sun;
    }
  }
}

// ============================================================
// SIDEBAR COLLAPSE TOGGLE
// ============================================================

function setupSidebarToggle() {
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('#sidebar-toggle');
    if (!toggle) return;

    const app = $('#app');
    if (app) {
      app.classList.toggle('sidebar-collapsed');
    }
  });
}

// ============================================================
// GLOBAL SEARCH
// ============================================================

// Search logic is handled in modules/search.js

// ============================================================
// NOTIFICATIONS
// ============================================================



function setupNotifications() {
  const btn = document.getElementById('notifications-btn');
  if (!btn) return;
  
  const wrapper = btn.parentElement;
  const dropdown = document.createElement('div');
  dropdown.className = 'notifications-dropdown hidden';
  // inline styles for the dropdown to avoid making a new css file
  dropdown.style.cssText = 'position: absolute; top: 100%; right: 0; width: 320px; background: var(--bg-elevated); border: 1px solid var(--border-default); border-radius: 8px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3); z-index: 100; margin-top: 8px;';
  wrapper.appendChild(dropdown);

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('hidden');
    renderNotifications(dropdown);
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });
}

function renderNotifications(container) {
  const overdueTasks = store.getOverdueTasks().slice(0, 2);
  
  let bodyHtml = '';
  
  if (overdueTasks.length > 0) {
    bodyHtml += overdueTasks.map(t => `
      <div class="notification-item" style="padding: 10px 12px; border-radius: 6px; font-size: 13px; margin-bottom: 4px; transition: background 0.2s; cursor: pointer;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='transparent'">
        <strong style="color: var(--danger)">Overdue:</strong> ${t.title}
        <div style="color: var(--text-muted); font-size: 11px; margin-top: 4px;">Due ${new Date(t.due_at).toLocaleDateString()}</div>
      </div>
    `).join('');
  } else {
    bodyHtml = '<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px;">No new notifications</div>';
  }

  container.innerHTML = `
    <div class="notifications-header" style="padding: 12px 16px; border-bottom: 1px solid var(--border-subtle); font-weight: 600; display: flex; justify-content: space-between; align-items: center;">
      <span>Notifications</span>
    </div>
    <div class="notifications-body" style="padding: 8px; max-height: 300px; overflow-y: auto;">
      ${bodyHtml}
    </div>
    <div class="notifications-footer" style="padding: 10px 16px; text-align: center; border-top: 1px solid var(--border-subtle);">
      <a href="#" style="font-size: 12px; color: var(--accent); text-decoration: none;" onclick="event.preventDefault(); this.closest('.notifications-dropdown').classList.add('hidden'); document.querySelector('.notification-badge').style.display='none';">Mark all as read</a>
    </div>
  `;
}

// ============================================================
// COUNTER ANIMATION
// ============================================================

export function animateCounter(element, target, duration = 1200, prefix = '', suffix = '') {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    
    if (prefix === '$') {
      element.textContent = '$' + current.toLocaleString() + suffix;
    } else {
      element.textContent = prefix + current.toLocaleString() + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ============================================================
// BOOT
// ============================================================

document.addEventListener('DOMContentLoaded', initApp);
