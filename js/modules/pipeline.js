// ============================================================
// CRM DASHBOARD — PIPELINE MODULE
// Kanban Board · Drag & Drop · Deal Cards
// ============================================================

import store from '../data/store.js';
import { icons, showModal, showToast } from '../utils/dom.js';
import { formatCurrency, daysBetween, getInitials, getAvatarColor, timeAgo } from '../utils/formatters.js';
import CONFIG from '../config.js';

export function renderPipeline(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Sales Pipeline</h1>
        <p class="page-subtitle">Manage and track your deals through the pipeline</p>
      </div>
      <div class="page-header-right">
        <div class="pipeline-view-toggle">
          <button class="pipeline-view-btn active" id="view-kanban" aria-label="Kanban view">${icons.grid}</button>
          <button class="pipeline-view-btn" id="view-list" aria-label="List view">${icons.list}</button>
        </div>
        <button class="btn btn-secondary btn-sm" id="btn-filter-pipeline">${icons.filter} <span>Filter</span></button>
        <button class="btn btn-primary btn-sm" id="btn-add-deal">${icons.plus} <span>Add Deal</span></button>
      </div>
    </div>

    <!-- Kanban Board -->
    <div class="kanban-board" id="kanban-board"></div>

    <!-- List View (hidden by default) -->
    <div class="pipeline-list" id="pipeline-list"></div>
  `;

  renderKanbanBoard();
  setupViewToggle();
  setupAddDeal();
}

function setupAddDeal() {
  const showDealModal = (defaultStageId = '') => {
    const companies = store.getCompanies();
    const companyOptions = companies.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    
    const stages = store.getOpenStages();
    const stageOptions = stages.map(s => `<option value="${s.id}" ${s.id === defaultStageId ? 'selected' : ''}>${s.name}</option>`).join('');

    const formHtml = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Deal Name *</label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Value ($) *</label>
          <input type="number" name="value" class="form-input" required min="0">
        </div>
        <div class="form-group">
          <label class="form-label">Company</label>
          <select name="company_id" class="form-select">
            <option value="">None</option>
            ${companyOptions}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Stage</label>
          <select name="stage_id" class="form-select">
            ${stageOptions}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Close Date</label>
          <input type="date" name="close_date" class="form-input" value="${new Date().toISOString().split('T')[0]}">
        </div>
      </div>
    `;

    showModal('Add Deal', formHtml, async (data) => {
      await store.addDeal(data);
      showToast('Deal added successfully', 'success');
      const container = document.getElementById('page-container');
      if (container) renderPipeline(container);
    });
  };

  const btnAddDeal = document.getElementById('btn-add-deal');
  if (btnAddDeal) {
    btnAddDeal.onclick = () => showDealModal();
  }

  // Bind all quick add buttons in kanban columns
  document.querySelectorAll('.kanban-quick-add').forEach(btn => {
    btn.onclick = () => {
      const stageId = btn.dataset.stageId;
      showDealModal(stageId);
    };
  });
}

// ============================================================
// KANBAN BOARD
// ============================================================

function renderKanbanBoard() {
  const board = document.getElementById('kanban-board');
  if (!board) return;

  // Show pipeline stages (excluding closed won/lost for kanban)
  const stages = store.getStages().filter(s => !s.is_closed_won && !s.is_closed_lost);

  board.innerHTML = stages.map((stage, i) => {
    const deals = store.getDealsByStage(stage.id);
    const totalValue = deals.reduce((sum, d) => sum + d.value, 0);

    return `
      <div class="kanban-column" data-stage-id="${stage.id}" style="animation-delay: ${i * 60}ms">
        <div class="kanban-column-header">
          <div class="kanban-column-title">
            <span class="kanban-stage-dot" style="background: ${stage.color}"></span>
            <span class="kanban-stage-name">${stage.name}</span>
            <span class="kanban-stage-count">${deals.length}</span>
          </div>
          <span class="kanban-column-value">${formatCurrency(totalValue, true)}</span>
        </div>
        <div class="kanban-column-body" data-stage-id="${stage.id}">
          ${deals.map(deal => renderDealCard(deal, stage)).join('')}
        </div>
        <button class="kanban-quick-add" data-stage-id="${stage.id}">
          ${icons.plus} Add Deal
        </button>
      </div>
    `;
  }).join('');

  // Setup drag and drop
  setupDragAndDrop();
}

function renderDealCard(deal, stage) {
  const company = store.getCompany(deal.company_id);
  const owner = store.getUser(deal.owner_id);
  const daysInStage = daysBetween(deal.last_activity_at);
  const isStale = daysInStage >= CONFIG.STALE_DAYS;

  return `
    <div class="deal-card ${isStale ? 'stale' : ''}" draggable="true" data-deal-id="${deal.id}">
      <div class="deal-card-name">${deal.name}</div>
      <div class="deal-card-company">${company?.name || 'Unknown'}</div>
      <div class="deal-card-value">${formatCurrency(deal.value, true)}</div>
      <div class="deal-card-footer">
        <div class="deal-card-owner">
          <div class="avatar avatar-xs ${getAvatarColor(owner?.name || '')}">${getInitials(owner?.name || '')}</div>
          <span class="text-xs text-secondary">${owner?.name?.split(' ')[0] || ''}</span>
        </div>
        <div class="deal-card-days ${isStale ? 'text-warning' : ''}">
          ${icons.clock}
          ${daysInStage}d
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// DRAG & DROP
// ============================================================

function setupDragAndDrop() {
  const board = document.getElementById('kanban-board');
  if (!board) return;

  let draggedCard = null;

  board.addEventListener('dragstart', (e) => {
    const card = e.target.closest('.deal-card');
    if (!card) return;
    draggedCard = card;
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', card.dataset.dealId);
  });

  board.addEventListener('dragend', (e) => {
    const card = e.target.closest('.deal-card');
    if (card) card.classList.remove('dragging');
    draggedCard = null;
    // Remove all drag-over states
    board.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
  });

  board.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const columnBody = e.target.closest('.kanban-column-body');
    if (columnBody) {
      // Remove other drag-over states
      board.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      columnBody.classList.add('drag-over');
    }
  });

  board.addEventListener('dragleave', (e) => {
    const columnBody = e.target.closest('.kanban-column-body');
    if (columnBody && !columnBody.contains(e.relatedTarget)) {
      columnBody.classList.remove('drag-over');
    }
  });

  board.addEventListener('drop', async (e) => {
    e.preventDefault();
    const columnBody = e.target.closest('.kanban-column-body');
    if (!columnBody || !draggedCard) return;

    columnBody.classList.remove('drag-over');

    const dealId = draggedCard.dataset.dealId;
    const newStageId = columnBody.dataset.stageId;
    const oldStageId = draggedCard.closest('.kanban-column-body').dataset.stageId;

    if (newStageId === oldStageId) return;

    // Move card in DOM
    columnBody.appendChild(draggedCard);
    draggedCard.classList.remove('dragging');
    updateColumnHeaders();

    try {
      // Update data store
      await store.updateDealStage(dealId, newStageId);

      // Show toast
      const stage = store.getStage(newStageId);
      const deal = store.getDeal(dealId);
      if (stage && deal) {
        import('../utils/dom.js').then(({ showToast }) => {
          showToast(`${deal.name} moved to ${stage.name}`, 'success', 'Deal Updated');
        });
      }
    } catch (err) {
      console.error('Failed to move deal', err);
      // Revert DOM
      const oldColumn = document.querySelector(`.kanban-column-body[data-stage-id="${oldStageId}"]`);
      if (oldColumn) oldColumn.appendChild(draggedCard);
      updateColumnHeaders();
      import('../utils/dom.js').then(({ showToast }) => {
        showToast(`Failed to update deal: ${err.message}`, 'error');
      });
    }
  });
}

function updateColumnHeaders() {
  const columns = document.querySelectorAll('.kanban-column');
  columns.forEach(column => {
    const stageId = column.dataset.stageId;
    const deals = store.getDealsByStage(stageId);
    const totalValue = deals.reduce((sum, d) => sum + d.value, 0);
    
    const countEl = column.querySelector('.kanban-stage-count');
    const valueEl = column.querySelector('.kanban-column-value');
    if (countEl) countEl.textContent = deals.length;
    if (valueEl) valueEl.textContent = formatCurrency(totalValue, true);
  });
}

// ============================================================
// VIEW TOGGLE
// ============================================================

function setupViewToggle() {
  const kanbanBtn = document.getElementById('view-kanban');
  const listBtn = document.getElementById('view-list');
  const kanbanBoard = document.getElementById('kanban-board');
  const listView = document.getElementById('pipeline-list');

  if (!kanbanBtn || !listBtn) return;

  kanbanBtn.addEventListener('click', () => {
    kanbanBtn.classList.add('active');
    listBtn.classList.remove('active');
    if (kanbanBoard) kanbanBoard.classList.remove('hidden-view');
    if (listView) listView.classList.remove('active');
  });

  listBtn.addEventListener('click', () => {
    listBtn.classList.add('active');
    kanbanBtn.classList.remove('active');
    if (kanbanBoard) kanbanBoard.classList.add('hidden-view');
    if (listView) {
      listView.classList.add('active');
      renderListView();
    }
  });
}

function renderListView() {
  const container = document.getElementById('pipeline-list');
  if (!container) return;

  const deals = store.getDeals().sort((a, b) => b.value - a.value);

  container.innerHTML = `
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Deal Name</th>
            <th>Company</th>
            <th>Value</th>
            <th>Stage</th>
            <th>Owner</th>
            <th>Close Date</th>
            <th>Probability</th>
          </tr>
        </thead>
        <tbody>
          ${deals.map(deal => {
            const company = store.getCompany(deal.company_id);
            const stage = store.getStage(deal.stage_id);
            const owner = store.getUser(deal.owner_id);
            return `
              <tr class="clickable">
                <td><strong>${deal.name}</strong></td>
                <td class="text-secondary">${company?.name || '—'}</td>
                <td><strong>${formatCurrency(deal.value)}</strong></td>
                <td><span class="badge" style="background: ${stage?.color}20; color: ${stage?.color}">${stage?.name || '—'}</span></td>
                <td>
                  <div class="flex items-center gap-2">
                    <div class="avatar avatar-xs ${getAvatarColor(owner?.name || '')}">${getInitials(owner?.name || '')}</div>
                    <span class="text-sm">${owner?.name || '—'}</span>
                  </div>
                </td>
                <td class="text-secondary">${deal.close_date ? new Date(deal.close_date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '—'}</td>
                <td><span class="text-sm font-medium">${deal.probability}%</span></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}
