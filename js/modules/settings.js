// ============================================================
// CRM DASHBOARD — SETTINGS MODULE
// ============================================================

import store from '../data/store.js';
import { icons, showToast, showModal } from '../utils/dom.js';

export function renderSettings(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">Manage CRM configuration and team settings</p>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 200px 1fr; gap: var(--space-6); align-items: start;">
      <div class="card p-4">
        <div class="settings-nav" id="settings-nav" style="display: flex; flex-direction: column; gap: var(--space-2);">
          <button class="btn btn-ghost w-full justify-start active" data-tab="teams">Teams</button>
          <button class="btn btn-ghost w-full justify-start" data-tab="users">Users</button>
          <button class="btn btn-ghost w-full justify-start" data-tab="stages">Pipeline Stages</button>
        </div>
      </div>

      <div class="card" id="settings-content">
        <!-- Content injected here -->
      </div>
    </div>
  `;

  setupSettingsTabs();
  renderTeamsTab();
}

function setupSettingsTabs() {
  const nav = document.getElementById('settings-nav');
  if (!nav) return;

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    nav.querySelectorAll('.btn').forEach(b => b.classList.remove('active', 'btn-secondary'));
    nav.querySelectorAll('.btn').forEach(b => b.classList.add('btn-ghost'));
    
    btn.classList.remove('btn-ghost');
    btn.classList.add('active', 'btn-secondary');

    const tab = btn.dataset.tab;
    if (tab === 'teams') renderTeamsTab();
    else if (tab === 'users') renderUsersTab();
    else if (tab === 'stages') renderStagesTab();
  });
}

// ---- TEAMS ----

function renderTeamsTab() {
  const content = document.getElementById('settings-content');
  if (!content) return;

  const teams = store.getTeams();

  content.innerHTML = `
    <div class="card-header border-b pb-4 mb-4" style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h2 class="card-title">Teams</h2>
        <div class="text-sm text-muted">Manage your sales teams</div>
      </div>
      <button class="btn btn-primary btn-sm" id="btn-add-team">${icons.plus} <span>Add Team</span></button>
    </div>
    
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Team Name</th>
            <th>ID</th>
          </tr>
        </thead>
        <tbody>
          ${teams.map(team => `
            <tr>
              <td style="font-weight: 500;">${team.name}</td>
              <td class="text-muted text-sm mono">${team.id}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('btn-add-team')?.addEventListener('click', () => {
    showModal('Add Team', `
      <div class="form-group">
        <label class="form-label">Team Name *</label>
        <input type="text" name="name" class="form-input" required placeholder="e.g. APAC Sales">
      </div>
    `, async (data) => {
      try {
        await store.addTeam(data);
        renderTeamsTab();
        showToast('Team added successfully', 'success');
      } catch (err) {
        showToast('Failed to add team', 'error');
        throw err;
      }
    });
  });
}

// ---- USERS ----

function renderUsersTab() {
  const content = document.getElementById('settings-content');
  if (!content) return;

  const users = store.getUsers();

  content.innerHTML = `
    <div class="card-header border-b pb-4 mb-4" style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h2 class="card-title">Users</h2>
        <div class="text-sm text-muted">Manage system users and quotas</div>
      </div>
      <button class="btn btn-primary btn-sm" id="btn-add-user">${icons.plus} <span>Add User</span></button>
    </div>
    
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Team</th>
          </tr>
        </thead>
        <tbody>
          ${users.map(user => {
            const team = store.getTeam(user.team_id);
            return `
              <tr>
                <td style="font-weight: 500;">${user.name}</td>
                <td>${user.email}</td>
                <td><span class="badge badge-neutral capitalize">${user.role}</span></td>
                <td>${team ? team.name : '<span class="text-muted">-</span>'}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('btn-add-user')?.addEventListener('click', () => {
    const teams = store.getTeams();
    const teamOptions = teams.map(t => `<option value="${t.id}">${t.name}</option>`).join('');

    showModal('Add User', `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Full Name *</label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Email *</label>
          <input type="email" name="email" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Role</label>
          <select name="role" class="form-select">
            <option value="rep">Sales Rep</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Team</label>
          <select name="team_id" class="form-select">
            <option value="">No Team</option>
            ${teamOptions}
          </select>
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Monthly Quota ($)</label>
          <input type="number" name="quota_monthly" class="form-input" min="0" value="0">
        </div>
      </div>
    `, async (data) => {
      try {
        await store.addUser(data);
        renderUsersTab();
        showToast('User added successfully', 'success');
      } catch (err) {
        showToast('Failed to add user', 'error');
        throw err;
      }
    });
  });
}

// ---- STAGES ----

function renderStagesTab() {
  const content = document.getElementById('settings-content');
  if (!content) return;

  const stages = store.getStages();

  content.innerHTML = `
    <div class="card-header border-b pb-4 mb-4" style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h2 class="card-title">Pipeline Stages</h2>
        <div class="text-sm text-muted">Configure the steps in your sales process</div>
      </div>
      <button class="btn btn-primary btn-sm" id="btn-add-stage">${icons.plus} <span>Add Stage</span></button>
    </div>
    
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Name</th>
            <th>Win Prob.</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          ${stages.map(stage => {
            let typeBadge = '';
            if (stage.is_closed_won) typeBadge = '<span class="badge badge-success">Closed Won</span>';
            else if (stage.is_closed_lost) typeBadge = '<span class="badge badge-danger">Closed Lost</span>';
            else typeBadge = '<span class="badge badge-accent">Open</span>';

            return `
              <tr>
                <td class="text-muted">${stage.display_order}</td>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="width: 12px; height: 12px; border-radius: 50%; background: ${stage.color};"></span>
                    <span style="font-weight: 500;">${stage.name}</span>
                  </div>
                </td>
                <td>${stage.win_probability_default}%</td>
                <td>${typeBadge}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('btn-add-stage')?.addEventListener('click', () => {
    showModal('Add Pipeline Stage', `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Stage Name *</label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Display Order *</label>
          <input type="number" name="display_order" class="form-input" required min="1" value="${stages.length + 1}">
        </div>
        <div class="form-group">
          <label class="form-label">Win Probability %</label>
          <input type="number" name="win_probability_default" class="form-input" min="0" max="100" value="0">
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Stage Color (Hex)</label>
          <input type="text" name="color" class="form-input" placeholder="#8b5cf6">
        </div>
        <div class="form-group" style="grid-column: span 2; display: flex; gap: 16px;">
          <label class="checkbox">
            <input type="checkbox" name="is_closed_won" class="checkbox-input">
            <span>Is Closed Won</span>
          </label>
          <label class="checkbox">
            <input type="checkbox" name="is_closed_lost" class="checkbox-input">
            <span>Is Closed Lost</span>
          </label>
        </div>
      </div>
    `, async (data) => {
      // Convert checkbox 'on' values to boolean true, missing to false
      data.is_closed_won = data.is_closed_won === 'on';
      data.is_closed_lost = data.is_closed_lost === 'on';

      try {
        await store.addStage(data);
        renderStagesTab();
        showToast('Stage added successfully', 'success');
      } catch (err) {
        showToast('Failed to add stage', 'error');
        throw err;
      }
    });
  });
}
