// Hearth Ledger boot and wiring: routing plus every control on the site.
// One job: render the page for the current hash route and make every
// button, form and filter on it actually do what it says, then re-render.
import { load, save, reset, addTransaction, updateTransaction, deleteTransaction, setBudget, addToGoal, addGoal, toggleBill } from './data.js';
import { renderDashboard, renderTransactions, renderBudgets, renderGoals, renderBills, renderReports } from './views.js';

const view = document.getElementById('view');
let txFilter = {};
let data = load();

const ROUTES = {
  '/': { title: 'Dashboard — Hearth Ledger', nav: 'dashboard', render: () => renderDashboard(data) },
  '/transactions': { title: 'Transactions — Hearth Ledger', nav: 'transactions', render: () => renderTransactions(data, txFilter) },
  '/budgets': { title: 'Budgets — Hearth Ledger', nav: 'budgets', render: () => renderBudgets(data) },
  '/goals': { title: 'Savings goals — Hearth Ledger', nav: 'goals', render: () => renderGoals(data) },
  '/bills': { title: 'Bills — Hearth Ledger', nav: 'bills', render: () => renderBills(data) },
  '/reports': { title: 'Reports — Hearth Ledger', nav: 'reports', render: () => renderReports(data) },
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function renderRoute() {
  const route = currentRoute();
  const def = ROUTES[route];
  view.innerHTML = def.render();
  document.title = def.title;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === def.nav);
  });
  window.scrollTo(0, 0);
  wireTxForm();
  wireGoalForm();
}

function rerender() {
  data = load();
  renderRoute();
}

// --- Transaction form: add, or save an edit started by an Edit button ---
function wireTxForm() {
  const form = document.getElementById('tx-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('tx-id').value;
    const tx = {
      date: document.getElementById('tx-date').value,
      description: document.getElementById('tx-desc').value.trim(),
      category: document.getElementById('tx-category').value,
      type: document.getElementById('tx-type').value,
      amount: Math.round(parseFloat(document.getElementById('tx-amount').value) * 100) / 100,
    };
    if (!tx.description || !(tx.amount > 0) || !tx.date) return;
    if (tx.type === 'income') tx.category = 'Income';
    if (tx.type === 'saving') tx.category = 'Savings';
    if (id) updateTransaction(id, tx);
    else addTransaction(tx);
    rerender();
  });
  const cancel = document.getElementById('tx-cancel');
  if (cancel) cancel.addEventListener('click', () => rerender());

  const q = document.getElementById('f-q');
  const cat = document.getElementById('f-cat');
  const type = document.getElementById('f-type');
  if (q) q.addEventListener('input', () => { txFilter.q = q.value; refreshTxList(true); });
  if (cat) cat.addEventListener('change', () => { txFilter.category = cat.value; refreshTxList(false); });
  if (type) type.addEventListener('change', () => { txFilter.type = type.value; refreshTxList(false); });
}

function refreshTxList(keepFocus) {
  const activeId = keepFocus ? document.activeElement && document.activeElement.id : null;
  renderRoute();
  if (activeId === 'f-q') {
    const q = document.getElementById('f-q');
    if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }
}

// --- Goal form ---
function wireGoalForm() {
  const form = document.getElementById('goal-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('goal-name').value.trim();
    const target = Math.round(parseFloat(document.getElementById('goal-target').value) * 100) / 100;
    const note = document.getElementById('goal-note').value.trim();
    if (!name || !(target > 0)) return;
    addGoal(name, target, note);
    rerender();
  });
}

// --- Click delegation for every button on every page ---
view.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (action === 'pay-bill') {
    toggleBill(id);
    rerender();
  } else if (action === 'delete-tx') {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
      rerender();
    }
  } else if (action === 'edit-tx') {
    const tx = data.transactions.find((t) => t.id === id);
    if (!tx) return;
    document.getElementById('tx-id').value = tx.id;
    document.getElementById('tx-date').value = tx.date;
    document.getElementById('tx-desc').value = tx.description;
    document.getElementById('tx-category').value = tx.type === 'income' ? 'Income' : tx.category;
    document.getElementById('tx-type').value = tx.type;
    document.getElementById('tx-amount').value = tx.amount;
    document.getElementById('tx-form-title').textContent = 'Edit transaction';
    document.getElementById('tx-submit').textContent = 'Save changes';
    document.getElementById('tx-cancel').hidden = false;
    document.getElementById('tx-desc').focus();
  } else if (action === 'save-budget') {
    const input = document.querySelector(`[data-budget-input="${btn.dataset.category}"]`);
    if (!input) return;
    const amount = Math.round(parseFloat(input.value) * 100) / 100;
    if (amount >= 0) {
      setBudget(btn.dataset.category, amount);
      rerender();
    }
  } else if (action === 'goal-add') {
    addToGoal(id, parseFloat(btn.dataset.amount));
    rerender();
  } else if (action === 'goal-add-custom') {
    const input = document.querySelector(`[data-goal-amount="${id}"]`);
    if (!input) return;
    const amount = Math.round(parseFloat(input.value) * 100) / 100;
    if (amount > 0) {
      addToGoal(id, amount);
      rerender();
    } else {
      input.focus();
    }
  }
});

document.getElementById('reset-demo').addEventListener('click', () => {
  if (window.confirm('Reset all demo data to the original November figures?')) {
    reset();
    txFilter = {};
    rerender();
  }
});

window.addEventListener('hashchange', renderRoute);

// Render the first page (renderRoute wires the forms on it).
renderRoute();
