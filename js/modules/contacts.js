// ============================================================
// CRM DASHBOARD — CONTACTS MODULE
// Contact List · Search · Detail View
// ============================================================

import store from '../data/store.js';
import { icons, getActivityIcon, getActivityIconClass, showModal, showToast } from '../utils/dom.js';
import { formatCurrency, formatDate, timeAgo, getInitials, getAvatarColor, getScoreClass, truncate } from '../utils/formatters.js';

export function renderContacts(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Contacts</h1>
        <p class="page-subtitle">${store.getContacts().length} total contacts</p>
      </div>
      <div class="page-header-right">
        <button class="btn btn-secondary btn-sm" id="btn-filter-contacts">${icons.filter} <span>Filter</span></button>
        <button class="btn btn-primary btn-sm" id="btn-add-contact">${icons.plus} <span>Add Contact</span></button>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="contacts-toolbar">
      <div class="contacts-search">
        <div class="search-input-wrapper">
          <span class="search-icon">${icons.search}</span>
          <input type="text" class="search-input" id="contacts-search" placeholder="Search by name, email, company..." aria-label="Search contacts">
        </div>
      </div>
      <div class="contacts-filters">
        <select class="form-select" id="source-filter" style="width: auto; padding: 6px 32px 6px 12px; font-size: 13px;">
          <option value="">All Sources</option>
          <option value="referral">Referral</option>
          <option value="organic">Organic</option>
          <option value="paid_search">Paid Search</option>
          <option value="outbound">Outbound</option>
          <option value="social">Social</option>
          <option value="event">Event</option>
          <option value="partner">Partner</option>
        </select>
      </div>
    </div>

    <!-- Contact Table -->
    <div class="table-wrapper" id="contacts-table-wrapper">
      <table class="data-table" id="contacts-table">
        <thead>
          <tr>
            <th data-sort="name">Name <span class="sort-icon">↕</span></th>
            <th data-sort="company">Company <span class="sort-icon">↕</span></th>
            <th data-sort="score">Lead Score <span class="sort-icon">↕</span></th>
            <th data-sort="source">Source</th>
            <th data-sort="activity">Last Activity <span class="sort-icon">↕</span></th>
            <th data-sort="owner">Owner</th>
          </tr>
        </thead>
        <tbody id="contacts-tbody"></tbody>
      </table>
    </div>
  `;

  renderContactsTable(store.getContacts());
  setupContactSearch();
  setupContactSort();
  setupAddContact();
}

function renderContactsTable(contacts) {
  const tbody = document.getElementById('contacts-tbody');
  if (!tbody) return;

  tbody.innerHTML = contacts.map(contact => {
    const company = store.getCompany(contact.company_id);
    const owner = store.getUser(contact.owner_id);
    const scoreClass = getScoreClass(contact.lead_score);
    const sourceLabels = {
      referral: 'Referral', organic: 'Organic', paid_search: 'Paid Search',
      outbound: 'Outbound', social: 'Social', event: 'Event', partner: 'Partner'
    };

    return `
      <tr class="clickable" data-contact-id="${contact.id}" onclick="window.location.hash='contact/${contact.id}'">
        <td>
          <div class="contact-name-cell">
            <div class="avatar avatar-sm ${getAvatarColor(contact.first_name + ' ' + contact.last_name)}">
              ${getInitials(contact.first_name + ' ' + contact.last_name)}
            </div>
            <div>
              <div class="contact-name-text">${contact.first_name} ${contact.last_name}</div>
              <div class="contact-email">${contact.email || ''}</div>
            </div>
          </div>
        </td>
        <td class="text-secondary">${company?.name || '—'}</td>
        <td>
          <div class="lead-score ${scoreClass}">
            <div class="lead-score-bar">
              <div class="lead-score-fill" style="width: ${contact.lead_score}%"></div>
            </div>
            <span class="lead-score-value">${contact.lead_score}</span>
          </div>
        </td>
        <td><span class="badge badge-neutral">${sourceLabels[contact.lead_source] || contact.lead_source || '—'}</span></td>
        <td class="text-secondary text-sm">${timeAgo(contact.last_activity_at)}</td>
        <td>
          <div class="flex items-center gap-2">
            <div class="avatar avatar-xs ${getAvatarColor(owner?.name || '')}">${getInitials(owner?.name || '')}</div>
            <span class="text-sm">${owner?.name?.split(' ')[0] || '—'}</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function setupContactSearch() {
  const input = document.getElementById('contacts-search');
  const sourceFilter = document.getElementById('source-filter');
  if (!input) return;

  const filterContacts = () => {
    const query = input.value.toLowerCase().trim();
    const source = sourceFilter?.value || '';

    let filtered = store.getContacts();

    if (query) {
      filtered = filtered.filter(c => {
        const fullName = `${c.first_name} ${c.last_name}`.toLowerCase();
        const company = store.getCompanyName(c.company_id).toLowerCase();
        const email = (c.email || '').toLowerCase();
        return fullName.includes(query) || company.includes(query) || email.includes(query);
      });
    }

    if (source) {
      filtered = filtered.filter(c => c.lead_source === source);
    }

    renderContactsTable(filtered);
  };

  input.addEventListener('input', filterContacts);
  if (sourceFilter) sourceFilter.addEventListener('change', filterContacts);
  
  const filterBtn = document.getElementById('btn-filter-contacts');
  if (filterBtn) {
    filterBtn.onclick = () => {
      const filtersDiv = document.querySelector('.contacts-filters');
      if (filtersDiv) {
        filtersDiv.style.display = filtersDiv.style.display === 'none' ? 'flex' : 'none';
      }
    };
  }
}

function setupAddContact() {
  const btn = document.getElementById('btn-add-contact');
  if (!btn) return;
  btn.onclick = () => {
    const companies = store.getCompanies();
    const companyOptions = companies.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    
    const formHtml = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div class="form-group">
          <label class="form-label">First Name *</label>
          <input type="text" name="first_name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Last Name *</label>
          <input type="text" name="last_name" class="form-input" required>
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Email</label>
          <input type="email" name="email" class="form-input">
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Phone</label>
          <input type="tel" name="phone" class="form-input">
        </div>
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Company</label>
          <select name="company_id" class="form-select">
            <option value="">None</option>
            ${companyOptions}
          </select>
        </div>
      </div>
    `;

    showModal('Add Contact', formHtml, async (data) => {
      await store.addContact(data);
      showToast('Contact added successfully', 'success');
      const container = document.getElementById('page-container');
      if (container) renderContacts(container);
    });
  };
}

function setupContactSort() {
  const table = document.getElementById('contacts-table');
  if (!table) return;

  let sortField = null;
  let sortDir = 'asc';

  table.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const field = th.dataset.sort;
      if (sortField === field) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortField = field;
        sortDir = 'asc';
      }

      // Update sort indicators
      table.querySelectorAll('th').forEach(h => h.classList.remove('sorted'));
      th.classList.add('sorted');

      let contacts = [...store.getContacts()];
      contacts.sort((a, b) => {
        let va, vb;
        switch (field) {
          case 'name': va = a.first_name + a.last_name; vb = b.first_name + b.last_name; break;
          case 'company': va = store.getCompanyName(a.company_id); vb = store.getCompanyName(b.company_id); break;
          case 'score': va = a.lead_score; vb = b.lead_score; break;
          case 'activity': va = new Date(a.last_activity_at); vb = new Date(b.last_activity_at); break;
          case 'owner': va = store.getUserName(a.owner_id); vb = store.getUserName(b.owner_id); break;
          default: return 0;
        }
        if (va < vb) return sortDir === 'asc' ? -1 : 1;
        if (va > vb) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });

      renderContactsTable(contacts);
    });
  });
}

// ============================================================
// CONTACT DETAIL
// ============================================================

export function renderContactDetail(container, contactId) {
  const contact = store.getContact(contactId);
  if (!contact) {
    container.innerHTML = '<div class="empty-state"><h3 class="empty-state-title">Contact not found</h3></div>';
    return;
  }

  const company = store.getCompany(contact.company_id);
  const owner = store.getUser(contact.owner_id);
  const activities = store.getActivitiesByContact(contactId);
  const deals = store.getDeals().filter(d => d.company_id === contact.company_id);
  const scoreClass = getScoreClass(contact.lead_score);

  container.innerHTML = `
    <!-- Back button -->
    <a href="#contacts" class="btn btn-ghost btn-sm mb-4">${icons.arrowLeft} Back to Contacts</a>

    <!-- Contact Header -->
    <div class="contact-detail-header">
      <div class="contact-detail-avatar avatar-xl ${getAvatarColor(contact.first_name + ' ' + contact.last_name)}">
        ${getInitials(contact.first_name + ' ' + contact.last_name)}
      </div>
      <div class="contact-detail-info">
        <h1 class="contact-detail-name">${contact.first_name} ${contact.last_name}</h1>
        <p class="contact-detail-company">${company?.name || '—'} · ${company?.industry || ''}</p>
        <div class="contact-detail-meta">
          <span class="contact-detail-meta-item">${icons.mail} ${contact.email || '—'}</span>
          <span class="contact-detail-meta-item">${icons.phone} ${contact.phone || '—'}</span>
          <span class="contact-detail-meta-item">${icons.mapPin} ${company?.country || '—'}</span>
        </div>
      </div>
      <div class="page-header-right">
        <button class="btn btn-secondary btn-sm" id="btn-email-contact">${icons.mail} Email</button>
        <button class="btn btn-primary btn-sm" id="btn-call-contact">${icons.phone} Call</button>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="contact-detail-body">
      <!-- Left: Timeline -->
      <div>
        <div class="card card-elevated mb-6">
          <div class="card-header">
            <h3 class="card-title">Activity Timeline</h3>
            <button class="btn btn-ghost btn-xs" id="btn-log-activity">${icons.plus} Log Activity</button>
          </div>
          <div class="timeline" id="contact-timeline">
            ${activities.length > 0 ? activities.map(act => {
              const user = store.getUser(act.user_id);
              return `
                <div class="timeline-item">
                  <div class="timeline-icon ${getActivityIconClass(act.type)}">
                    ${getActivityIcon(act.type)}
                  </div>
                  <div class="timeline-content">
                    <div class="timeline-header">
                      <span class="timeline-title">${act.subject}</span>
                      <span class="timeline-time">${timeAgo(act.occurred_at)}</span>
                    </div>
                    <p class="timeline-body">${act.body || ''}</p>
                    <span class="text-xs text-muted mt-1" style="display:block">By ${user?.name || 'Unknown'}</span>
                  </div>
                </div>
              `;
            }).join('') : '<div class="empty-state" style="padding: 32px"><p class="text-muted">No activities yet</p></div>'}
          </div>
        </div>
      </div>

      <!-- Right: Sidebar Info -->
      <div class="detail-sidebar">
        <!-- Lead Score -->
        <div class="detail-sidebar-section">
          <h4 class="detail-sidebar-title">Lead Score</h4>
          <div class="flex items-center gap-4 mb-3">
            <div class="text-3xl font-bold ${scoreClass === 'score-hot' ? 'text-success' : scoreClass === 'score-warm' ? 'text-warning' : 'text-danger'}">${contact.lead_score}</div>
            <span class="badge ${scoreClass === 'score-hot' ? 'badge-success' : scoreClass === 'score-warm' ? 'badge-warning' : 'badge-danger'}">${scoreClass === 'score-hot' ? 'Hot' : scoreClass === 'score-warm' ? 'Warm' : 'Cold'}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-bar-fill ${scoreClass === 'score-hot' ? 'progress-success' : scoreClass === 'score-warm' ? 'progress-warning' : 'progress-danger'}" style="width: ${contact.lead_score}%"></div>
          </div>
        </div>

        <!-- Details -->
        <div class="detail-sidebar-section">
          <h4 class="detail-sidebar-title">Details</h4>
          <div class="detail-field"><span class="detail-field-label">Source</span><span class="detail-field-value">${contact.lead_source || '—'}</span></div>
          <div class="detail-field"><span class="detail-field-label">Owner</span><span class="detail-field-value">${owner?.name || '—'}</span></div>
          <div class="detail-field"><span class="detail-field-label">Created</span><span class="detail-field-value">${formatDate(contact.created_at)}</span></div>
          <div class="detail-field"><span class="detail-field-label">Last Active</span><span class="detail-field-value">${timeAgo(contact.last_activity_at)}</span></div>
          <div class="detail-field"><span class="detail-field-label">Company Size</span><span class="detail-field-value">${company?.size || '—'}</span></div>
        </div>

        <!-- Tags -->
        <div class="detail-sidebar-section">
          <h4 class="detail-sidebar-title">Tags</h4>
          <div class="flex flex-wrap gap-2">
            ${(contact.tags || []).map(tag => `<span class="tag">${tag}</span>`).join('')}
            ${(!contact.tags || contact.tags.length === 0) ? '<span class="text-muted text-sm">No tags</span>' : ''}
          </div>
        </div>

        <!-- Related Deals -->
        <div class="detail-sidebar-section">
          <h4 class="detail-sidebar-title">Deals</h4>
          ${deals.length > 0 ? deals.slice(0, 5).map(deal => {
            const stage = store.getStage(deal.stage_id);
            return `
              <div class="detail-field" style="flex-direction: column; align-items: flex-start; gap: 4px;">
                <span class="detail-field-value" style="font-size: 13px;">${truncate(deal.name, 30)}</span>
                <div class="flex items-center gap-2">
                  <span class="badge" style="background: ${stage?.color}20; color: ${stage?.color}; font-size: 10px;">${stage?.name}</span>
                  <span class="text-xs font-semibold text-accent">${formatCurrency(deal.value, true)}</span>
                </div>
              </div>
            `;
          }).join('') : '<p class="text-muted text-sm">No deals</p>'}
        </div>
      </div>
    </div>
  `;
  
  setupContactDetailInteractions(contactId);
}

function setupContactDetailInteractions(contactId) {
  const contact = store.getContact(contactId);

  const logActivityBtn = document.getElementById('btn-log-activity');
  if (logActivityBtn) {
    logActivityBtn.onclick = () => {
      const formHtml = `
        <div class="form-group" style="margin-bottom: 16px;">
          <label class="form-label">Type *</label>
          <select name="type" class="form-select" required>
            <option value="call">Call</option>
            <option value="email">Email</option>
            <option value="meeting">Meeting</option>
            <option value="note">Note</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom: 16px;">
          <label class="form-label">Subject *</label>
          <input type="text" name="subject" class="form-input" required>
        </div>
        <div class="form-group" style="margin-bottom: 16px;">
          <label class="form-label">Notes</label>
          <textarea name="body" class="form-textarea" rows="4"></textarea>
        </div>
      `;
      showModal('Log Activity', formHtml, async (data) => {
        data.contact_id = contactId;
        await store.addActivity(data);
        showToast('Activity logged', 'success');
        const container = document.getElementById('page-container');
        if (container) renderContactDetail(container, contactId);
      });
    };
  }

  const emailBtn = document.getElementById('btn-email-contact');
  if (emailBtn) {
    emailBtn.onclick = () => {
      if (contact.email) {
        window.location.href = `mailto:${contact.email}`;
        showToast('Opening email client...', 'info');
      } else {
        showToast('No email address for this contact', 'warning');
      }
    };
  }

  const callBtn = document.getElementById('btn-call-contact');
  if (callBtn) {
    callBtn.onclick = () => {
      if (contact.phone) {
        window.location.href = `tel:${contact.phone}`;
        showToast('Opening phone dialer...', 'info');
      } else {
        showToast('No phone number for this contact', 'warning');
      }
    };
  }
}
