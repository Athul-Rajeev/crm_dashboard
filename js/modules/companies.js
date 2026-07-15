// ============================================================
// CRM DASHBOARD — COMPANIES MODULE
// ============================================================

import store from '../data/store.js';
import { icons, showToast, showModal } from '../utils/dom.js';
import { formatCurrency, getInitials, getAvatarColor } from '../utils/formatters.js';

export function renderCompanies(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Companies</h1>
        <p class="page-subtitle">Manage your accounts and target organizations</p>
      </div>
      <div class="page-header-right">
        <button class="btn btn-primary btn-sm" id="btn-add-company">${icons.plus} <span>Add Company</span></button>
      </div>
    </div>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Industry</th>
            <th>Size</th>
            <th>Country</th>
            <th>ARR</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody id="companies-table-body">
        </tbody>
      </table>
    </div>
  `;

  renderCompaniesTable();
  setupAddCompany();
}

function renderCompaniesTable() {
  const tbody = document.getElementById('companies-table-body');
  if (!tbody) return;

  const companies = store.getCompanies();
  
  if (companies.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: var(--space-8);">
          <div class="empty-state">
            <h3 class="empty-state-title">No companies found</h3>
            <p class="empty-state-desc">Get started by adding your first company.</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = companies.map(company => {
    const owner = store.getUser(company.owner_id);
    return `
      <tr class="clickable">
        <td>
          <div style="display: flex; align-items: center; gap: var(--space-3);">
            <div class="avatar avatar-sm avatar-blue">${getInitials(company.name)}</div>
            <div>
              <div style="font-weight: 500;">${company.name}</div>
              <div class="text-xs text-muted">${company.domain || 'N/A'}</div>
            </div>
          </div>
        </td>
        <td>
          ${company.industry ? `<span class="badge badge-neutral">${company.industry}</span>` : '<span class="text-muted">-</span>'}
        </td>
        <td>${company.size || '<span class="text-muted">-</span>'}</td>
        <td>${company.country || '<span class="text-muted">-</span>'}</td>
        <td style="font-weight: 500;">${company.arr ? formatCurrency(company.arr, true) : '<span class="text-muted">-</span>'}</td>
        <td>
          <div style="display: flex; align-items: center; gap: var(--space-2);">
            <div class="avatar avatar-xs ${getAvatarColor(owner?.name || '')}" title="${owner?.name || ''}">
              ${getInitials(owner?.name || '')}
            </div>
            <span class="text-sm">${owner?.name || 'Unassigned'}</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function setupAddCompany() {
  const btn = document.getElementById('btn-add-company');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const formHtml = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Company Name *</label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Domain (Website)</label>
          <input type="text" name="domain" class="form-input" placeholder="e.g. acme.com">
        </div>
        <div class="form-group">
          <label class="form-label">Industry</label>
          <input type="text" name="industry" class="form-input" placeholder="e.g. Technology">
        </div>
        <div class="form-group">
          <label class="form-label">Company Size</label>
          <select name="size" class="form-select">
            <option value="">Select size...</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="501-1000">501-1000 employees</option>
            <option value="1000+">1000+ employees</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Country</label>
          <input type="text" name="country" class="form-input" placeholder="e.g. United States">
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Annual Recurring Revenue (ARR)</label>
          <input type="number" name="arr" class="form-input" placeholder="e.g. 50000" min="0">
        </div>
      </div>
    `;

    showModal('Add Company', formHtml, async (data) => {
      try {
        const newCompany = await store.addCompany(data);
        renderCompaniesTable();
        showToast(`${newCompany.name} added successfully`, 'success');
      } catch (err) {
        console.error('Error adding company:', err);
        showToast('Failed to add company', 'error');
        throw err; // Prevent modal from closing if failed
      }
    });
  });
}
