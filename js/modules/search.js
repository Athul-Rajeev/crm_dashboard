import store from '../data/store.js';
import { icons } from '../utils/dom.js';

export function setupGlobalSearch() {
  const input = document.getElementById('global-search');
  if (!input) return;

  const wrapper = input.closest('.search-input-wrapper');
  
  // Create dropdown container
  const dropdown = document.createElement('div');
  dropdown.className = 'search-dropdown hidden';
  wrapper.appendChild(dropdown);

  input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length < 2) {
      dropdown.classList.add('hidden');
      return;
    }

    const results = performSearch(query);
    renderResults(results, dropdown);
    dropdown.classList.remove('hidden');
  });

  // Hide on click outside
  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });

  // Show on focus if has query
  input.addEventListener('focus', () => {
    if (input.value.trim().length >= 2) {
      dropdown.classList.remove('hidden');
    }
  });
}

function performSearch(query) {
  const contacts = store.getContacts().filter(c => 
    `${c.first_name} ${c.last_name}`.toLowerCase().includes(query) ||
    (c.email || '').toLowerCase().includes(query)
  ).slice(0, 3);

  const deals = store.getDeals().filter(d => 
    d.name.toLowerCase().includes(query)
  ).slice(0, 3);

  const companies = store.getCompanies().filter(c => 
    c.name.toLowerCase().includes(query)
  ).slice(0, 3);

  return { contacts, deals, companies };
}

function renderResults(results, container) {
  const { contacts, deals, companies } = results;
  
  if (contacts.length === 0 && deals.length === 0 && companies.length === 0) {
    container.innerHTML = `<div class="search-empty" style="padding: 16px; text-align: center; color: var(--text-muted);">No results found</div>`;
    return;
  }

  let html = '';

  if (contacts.length > 0) {
    html += `<div class="search-section-label" style="padding: 8px 16px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); font-weight: 600;">Contacts</div>`;
    html += contacts.map(c => `
      <a href="#contact/${c.id}" class="search-result-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 16px; text-decoration: none; color: var(--text-primary); transition: background 0.2s;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='transparent'" onclick="document.getElementById('global-search').value = ''; this.parentElement.classList.add('hidden');">
        <div style="color: var(--text-secondary); display: flex;">${icons.userCircle}</div>
        <span>${c.first_name} ${c.last_name}</span>
      </a>
    `).join('');
  }

  if (deals.length > 0) {
    html += `<div class="search-section-label" style="padding: 8px 16px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); font-weight: 600; margin-top: 8px;">Deals</div>`;
    html += deals.map(d => `
      <a href="#pipeline" class="search-result-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 16px; text-decoration: none; color: var(--text-primary); transition: background 0.2s;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='transparent'" onclick="document.getElementById('global-search').value = ''; this.parentElement.classList.add('hidden');">
        <div style="color: var(--accent); display: flex;">${icons.dollarSign}</div>
        <span>${d.name}</span>
      </a>
    `).join('');
  }

  if (companies.length > 0) {
    html += `<div class="search-section-label" style="padding: 8px 16px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); font-weight: 600; margin-top: 8px;">Companies</div>`;
    html += companies.map(c => `
      <a href="#contacts" class="search-result-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 16px; text-decoration: none; color: var(--text-primary); transition: background 0.2s;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='transparent'" onclick="document.getElementById('global-search').value = ''; this.parentElement.classList.add('hidden');">
        <div style="color: var(--text-secondary); display: flex;">${icons.building}</div>
        <span>${c.name}</span>
      </a>
    `).join('');
  }

  container.innerHTML = html;
}
