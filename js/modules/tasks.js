// ============================================================
// CRM DASHBOARD — TASKS MODULE
// Today View · Task Management
// ============================================================

import store from '../data/store.js';
import { icons, showToast, showModal } from '../utils/dom.js';
import { formatDate, timeAgo, getInitials, getAvatarColor } from '../utils/formatters.js';

export function renderTasks(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Tasks</h1>
        <p class="page-subtitle">Manage your daily to-do list</p>
      </div>
      <div class="page-header-right">
        <div class="pill-tabs" id="task-filter-tabs">
          <button class="pill-tab active" data-filter="active">Active</button>
          <button class="pill-tab" data-filter="all">All</button>
          <button class="pill-tab" data-filter="completed">Completed</button>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-add-task">${icons.plus} <span>Add Task</span></button>
      </div>
    </div>

    <div class="tasks-sections" id="tasks-container"></div>
  `;

  renderTaskSections('active');
  setupTaskFilters();
  setupTaskActions();
  setupAddTask();
}

function renderTaskSections(filter = 'active') {
  const container = document.getElementById('tasks-container');
  if (!container) return;

  const overdue = store.getOverdueTasks();
  const today = store.getTodayTasks();
  const upcoming = store.getUpcomingTasks();
  const completed = store.getCompletedTasks();

  let html = '';

  if (filter === 'active' || filter === 'all') {
    if (overdue.length > 0) {
      html += renderTaskSection('Overdue', overdue, 'danger');
    }
    if (today.length > 0) {
      html += renderTaskSection('Due Today', today, 'accent');
    }
    if (upcoming.length > 0) {
      html += renderTaskSection('Upcoming', upcoming, 'secondary');
    }
  }

  if (filter === 'completed' || filter === 'all') {
    if (completed.length > 0) {
      html += renderTaskSection('Completed', completed, 'muted');
    }
  }

  if (!html) {
    html = `
      <div class="empty-state">
        <div class="empty-state-icon">${icons.checkSquare}</div>
        <h3 class="empty-state-title">All caught up!</h3>
        <p class="empty-state-desc">No tasks to show for this filter.</p>
      </div>
    `;
  }

  container.innerHTML = html;
}

function renderTaskSection(title, tasks, colorType) {
  return `
    <div class="task-section">
      <div class="task-section-header">
        <span class="status-dot status-dot-${colorType === 'accent' ? 'accent' : colorType === 'danger' ? 'danger' : colorType === 'muted' ? 'muted' : 'accent'} ${colorType === 'danger' ? 'status-dot-pulse' : ''}"></span>
        <h3 class="task-section-title">${title}</h3>
        <span class="task-section-count">${tasks.length}</span>
      </div>
      <div class="task-list">
        ${tasks.map(task => renderTaskItem(task, colorType)).join('')}
      </div>
    </div>
  `;
}

function renderTaskItem(task, colorType) {
  const contact = task.contact_id ? store.getContact(task.contact_id) : null;
  const deal = task.deal_id ? store.getDeal(task.deal_id) : null;
  const owner = store.getUser(task.owner_id);
  const isComplete = task.status === 'complete';
  const isOverdue = task.status === 'overdue';

  const dueLabel = isOverdue ? 'Overdue' :
    (new Date(task.due_at).toDateString() === new Date().toDateString() ? 'Today' : formatDate(task.due_at));

  const dueBadgeClass = isOverdue ? 'task-due-overdue' :
    (dueLabel === 'Today' ? 'task-due-today' : 'task-due-upcoming');

  return `
    <div class="task-item ${isOverdue ? 'overdue' : ''} ${isComplete ? 'completed' : ''}" data-task-id="${task.id}">
      <button class="task-check ${isComplete ? 'checked' : ''}" data-task-id="${task.id}" aria-label="Toggle task completion">
        ${isComplete ? icons.check : ''}
      </button>
      <div class="task-item-content">
        <div class="task-item-title">${task.title}</div>
        <div class="task-item-meta">
          ${contact ? `${icons.userCircle} ${contact.first_name} ${contact.last_name}` : ''}
          ${deal ? `· ${deal.name}` : ''}
        </div>
      </div>
      <div class="task-item-right">
        <span class="task-due-badge ${dueBadgeClass}">${dueLabel}</span>
        <span class="badge badge-${task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'success'}">${task.priority}</span>
        <div class="avatar avatar-xs ${getAvatarColor(owner?.name || '')}" title="${owner?.name || ''}">${getInitials(owner?.name || '')}</div>
      </div>
    </div>
  `;
}

function setupTaskFilters() {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.pill-tab[data-filter]');
    if (!tab) return;

    const filterTabs = document.getElementById('task-filter-tabs');
    if (!filterTabs) return;

    filterTabs.querySelectorAll('.pill-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    renderTaskSections(tab.dataset.filter);
  });
}

function setupTaskActions() {
  document.addEventListener('click', async (e) => {
    const checkBtn = e.target.closest('.task-check');
    if (!checkBtn) return;

    const taskId = checkBtn.dataset.taskId;
    const taskItem = checkBtn.closest('.task-item');
    const wasComplete = checkBtn.classList.contains('checked');
    const isNowComplete = !wasComplete;

    // Optimistic UI update
    checkBtn.classList.toggle('checked', isNowComplete);
    checkBtn.innerHTML = isNowComplete ? icons.check : '';
    if (taskItem) {
      taskItem.classList.toggle('completed', isNowComplete);
    }

    try {
      const task = await store.toggleTaskComplete(taskId);
      if (!task) throw new Error('Task not found');
      
      // Re-render after a brief animation delay
      setTimeout(() => {
        const activeTab = document.querySelector('#task-filter-tabs .pill-tab.active');
        renderTaskSections(activeTab?.dataset.filter || 'active');
      }, 500);

      showToast(
        isNowComplete ? `"${task.title}" completed` : `"${task.title}" reopened`,
        isNowComplete ? 'success' : 'info',
        isNowComplete ? 'Task Complete' : 'Task Reopened'
      );
    } catch (err) {
      console.error('Failed to toggle task', err);
      // Revert UI update
      checkBtn.classList.toggle('checked', wasComplete);
      checkBtn.innerHTML = wasComplete ? icons.check : '';
      if (taskItem) {
        taskItem.classList.toggle('completed', wasComplete);
      }
      showToast(`Failed to update task: ${err.message}`, 'error');
    }
  });
}

function setupAddTask() {
  const btnAddTask = document.getElementById('btn-add-task');
  if (!btnAddTask) return;

  btnAddTask.onclick = () => {
    const contacts = store.getContacts();
    const contactOptions = contacts.map(c => `<option value="${c.id}">${c.first_name} ${c.last_name}</option>`).join('');
    
    const deals = store.getOpenDeals();
    const dealOptions = deals.map(d => `<option value="${d.id}">${d.name}</option>`).join('');

    const formHtml = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Task Title *</label>
          <input type="text" name="title" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Due Date *</label>
          <input type="date" name="due_at" class="form-input" required value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label class="form-label">Priority</label>
          <select name="priority" class="form-select">
            <option value="low">Low</option>
            <option value="medium" selected>Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Related Contact</label>
          <select name="contact_id" class="form-select">
            <option value="">None</option>
            ${contactOptions}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Related Deal</label>
          <select name="deal_id" class="form-select">
            <option value="">None</option>
            ${dealOptions}
          </select>
        </div>
      </div>
    `;

    showModal('Add Task', formHtml, async (data) => {
      await store.addTask(data);
      showToast('Task added successfully', 'success');
      const activeTab = document.querySelector('#task-filter-tabs .pill-tab.active');
      renderTaskSections(activeTab?.dataset.filter || 'active');
    });
  };
}
