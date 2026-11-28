// Hearth Ledger data: the Alden household's November 2026 budget.
// One job: hold the seed figures and the store — load, save and every
// change the site's controls make (add, edit, delete, pay, save).
// Everything persists in localStorage; the seed below is the starting
// point and "Reset demo data" restores it.

export const CATEGORIES = [
  { name: 'Housing', color: '#8a5a33' },
  { name: 'Groceries', color: '#2e7d4f' },
  { name: 'Dining Out', color: '#d98e32' },
  { name: 'Transport', color: '#3e7cb1' },
  { name: 'Utilities', color: '#6a8ea0' },
  { name: 'Health', color: '#c65d6e' },
  { name: 'Entertainment', color: '#8e6bbf' },
  { name: 'Shopping', color: '#b7791f' },
  { name: 'Education', color: '#4a7c59' },
  { name: 'Savings', color: '#2f6b4f' },
];

export const MONTH = '2026-11';
export const STORE_KEY = 'hearth-ledger-v1';

function seed() {
  return {
    version: 1,
    household: { name: 'The Alden Household', members: 'Maya & Tom Alden', month: MONTH },
    transactions: [
      { id: 't01', date: '2026-11-01', description: 'Rent — Maple Street flat', category: 'Housing', type: 'expense', amount: 1450 },
      { id: 't02', date: '2026-11-02', description: 'Salary — Maya (teacher)', category: 'Income', type: 'income', amount: 2900 },
      { id: 't03', date: '2026-11-02', description: 'Salary — Tom (electrician)', category: 'Income', type: 'income', amount: 2340 },
      { id: 't04', date: '2026-11-03', description: 'Transfer to emergency fund', category: 'Savings', type: 'saving', amount: 800 },
      { id: 't05', date: '2026-11-03', description: 'FreshMart — weekly shop', category: 'Groceries', type: 'expense', amount: 168.4 },
      { id: 't06', date: '2026-11-04', description: 'Pizza night', category: 'Dining Out', type: 'expense', amount: 46.5 },
      { id: 't07', date: '2026-11-05', description: 'Fuel — Shell', category: 'Transport', type: 'expense', amount: 48.2 },
      { id: 't08', date: '2026-11-05', description: 'Gym membership', category: 'Health', type: 'expense', amount: 42 },
      { id: 't09', date: '2026-11-06', description: 'Bus passes (2)', category: 'Transport', type: 'expense', amount: 68 },
      { id: 't10', date: '2026-11-07', description: 'Corner Market — top-up', category: 'Groceries', type: 'expense', amount: 42.15 },
      { id: 't11', date: '2026-11-07', description: 'Cinema — family film', category: 'Entertainment', type: 'expense', amount: 34 },
      { id: 't12', date: '2026-11-08', description: 'Internet — monthly', category: 'Utilities', type: 'expense', amount: 65 },
      { id: 't13', date: '2026-11-08', description: 'Brunch at the café', category: 'Dining Out', type: 'expense', amount: 38.2 },
      { id: 't14', date: '2026-11-09', description: 'Pharmacy — cold medicine', category: 'Health', type: 'expense', amount: 38.25 },
      { id: 't15', date: '2026-11-10', description: 'FreshMart — weekly shop', category: 'Groceries', type: 'expense', amount: 154.9 },
      { id: 't16', date: '2026-11-10', description: 'Online course — Maya', category: 'Education', type: 'expense', amount: 49 },
      { id: 't17', date: '2026-11-11', description: 'Winter coat — Tom', category: 'Shopping', type: 'expense', amount: 89 },
      { id: 't18', date: '2026-11-12', description: 'Electric bill', category: 'Utilities', type: 'expense', amount: 132.4 },
      { id: 't19', date: '2026-11-12', description: 'Fuel — BP', category: 'Transport', type: 'expense', amount: 52.4 },
      { id: 't20', date: '2026-11-13', description: 'Takeaway Thai', category: 'Dining Out', type: 'expense', amount: 54.75 },
      { id: 't21', date: '2026-11-14', description: 'Butcher & deli', category: 'Groceries', type: 'expense', amount: 36.8 },
      { id: 't22', date: '2026-11-14', description: 'Streaming subscription', category: 'Entertainment', type: 'expense', amount: 15.49 },
      { id: 't23', date: '2026-11-15', description: 'Water bill', category: 'Utilities', type: 'expense', amount: 48.1 },
      { id: 't24', date: '2026-11-16', description: 'Dentist check-up — Maya', category: 'Health', type: 'expense', amount: 120 },
      { id: 't25', date: '2026-11-17', description: 'FreshMart — weekly shop', category: 'Groceries', type: 'expense', amount: 172.25 },
      { id: 't26', date: '2026-11-18', description: 'Phone plan — Maya', category: 'Utilities', type: 'expense', amount: 42 },
      { id: 't27', date: '2026-11-18', description: 'Phone plan — Tom', category: 'Utilities', type: 'expense', amount: 44 },
      { id: 't28', date: '2026-11-18', description: "Kids' shoes", category: 'Shopping', type: 'expense', amount: 64.5 },
      { id: 't29', date: '2026-11-19', description: 'Work lunch — Tom', category: 'Dining Out', type: 'expense', amount: 18.9 },
      { id: 't30', date: '2026-11-20', description: 'Parking — city centre', category: 'Transport', type: 'expense', amount: 12 },
      { id: 't31', date: '2026-11-21', description: 'Corner Market — top-up', category: 'Groceries', type: 'expense', amount: 28.4 },
      { id: 't32', date: '2026-11-21', description: 'Concert tickets (2)', category: 'Entertainment', type: 'expense', amount: 90 },
      { id: 't33', date: '2026-11-22', description: 'Family restaurant — Sunday', category: 'Dining Out', type: 'expense', amount: 72.4 },
      { id: 't34', date: '2026-11-23', description: 'Books — bookshop', category: 'Shopping', type: 'expense', amount: 24.9 },
      { id: 't35', date: '2026-11-24', description: 'FreshMart — weekly shop', category: 'Groceries', type: 'expense', amount: 149.6 },
      { id: 't36', date: '2026-11-24', description: "Kids' workbooks", category: 'Education', type: 'expense', amount: 32.4 },
      { id: 't37', date: '2026-11-25', description: 'Fuel — Shell', category: 'Transport', type: 'expense', amount: 45.6 },
      { id: 't38', date: '2026-11-26', description: 'Coffee & cake — café', category: 'Dining Out', type: 'expense', amount: 24.6 },
      { id: 't39', date: '2026-11-27', description: 'Household bits — hardware store', category: 'Shopping', type: 'expense', amount: 56.3 },
    ],
    budgets: [
      { category: 'Housing', amount: 1450 },
      { category: 'Groceries', amount: 780 },
      { category: 'Dining Out', amount: 220 },
      { category: 'Transport', amount: 240 },
      { category: 'Utilities', amount: 360 },
      { category: 'Health', amount: 220 },
      { category: 'Entertainment', amount: 160 },
      { category: 'Shopping', amount: 260 },
      { category: 'Education', amount: 120 },
    ],
    goals: [
      { id: 'g1', name: 'Emergency fund', saved: 6400, target: 8000, note: 'Six months of essentials, for the unexpected.' },
      { id: 'g2', name: 'Summer holiday', saved: 1150, target: 2400, note: 'Two weeks by the coast in July.' },
      { id: 'g3', name: 'New sofa', saved: 720, target: 1200, note: 'Replace the one the dog claimed.' },
      { id: 'g4', name: 'E-bike for Tom', saved: 310, target: 650, note: 'Ride to work instead of driving.' },
    ],
    bills: [
      { id: 'b1', name: 'Rent — Maple Street flat', amount: 1450, dueDay: 1, paid: true, paidDate: '2026-11-01' },
      { id: 'b2', name: 'Gym membership', amount: 42, dueDay: 5, paid: true, paidDate: '2026-11-05' },
      { id: 'b3', name: 'Internet', amount: 65, dueDay: 8, paid: true, paidDate: '2026-11-08' },
      { id: 'b4', name: 'Electric', amount: 132.4, dueDay: 12, paid: true, paidDate: '2026-11-12' },
      { id: 'b5', name: 'Water', amount: 48.1, dueDay: 15, paid: true, paidDate: '2026-11-15' },
      { id: 'b6', name: 'Phone plan (2 lines)', amount: 86, dueDay: 18, paid: true, paidDate: '2026-11-18' },
      { id: 'b7', name: 'Streaming subscription', amount: 15.49, dueDay: 25, paid: false, paidDate: null },
      { id: 'b8', name: 'Home insurance', amount: 118, dueDay: 29, paid: false, paidDate: null },
      { id: 'b9', name: 'Car insurance', amount: 96, dueDay: 30, paid: false, paidDate: null },
    ],
    history: [
      { month: 'Jun 2026', income: 5240, spent: 3380 },
      { month: 'Jul 2026', income: 5240, spent: 3520 },
      { month: 'Aug 2026', income: 5240, spent: 3290 },
      { month: 'Sep 2026', income: 5315, spent: 3410 },
      { month: 'Oct 2026', income: 5240, spent: 3475 },
    ],
  };
}

let data = null;

export function load() {
  if (data) return data;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && Array.isArray(parsed.transactions)) {
        data = parsed;
        return data;
      }
    }
  } catch (e) { /* corrupted storage: fall through to seed */ }
  data = seed();
  save();
  return data;
}

export function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage full or blocked */ }
}

export function reset() {
  data = seed();
  save();
  return data;
}

export function addTransaction(tx) {
  const item = { id: 't' + Date.now().toString(36), ...tx };
  data.transactions.push(item);
  data.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  save();
  return item;
}

export function updateTransaction(id, patch) {
  const item = data.transactions.find((t) => t.id === id);
  if (!item) return null;
  Object.assign(item, patch);
  data.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  save();
  return item;
}

export function deleteTransaction(id) {
  data.transactions = data.transactions.filter((t) => t.id !== id);
  save();
}

export function setBudget(category, amount) {
  const row = data.budgets.find((b) => b.category === category);
  if (row) row.amount = amount;
  else data.budgets.push({ category, amount });
  save();
}

export function addToGoal(id, amount) {
  const goal = data.goals.find((g) => g.id === id);
  if (!goal) return null;
  goal.saved = Math.round((goal.saved + amount) * 100) / 100;
  save();
  return goal;
}

export function addGoal(name, target, note) {
  const goal = { id: 'g' + Date.now().toString(36), name, saved: 0, target, note: note || '' };
  data.goals.push(goal);
  save();
  return goal;
}

export function toggleBill(id) {
  const bill = data.bills.find((b) => b.id === id);
  if (!bill) return null;
  bill.paid = !bill.paid;
  bill.paidDate = bill.paid ? '2026-11-28' : null;
  save();
  return bill;
}

// --- Derived figures, always computed from the transactions ---

export function monthTotals(d) {
  let income = 0, spent = 0, saved = 0;
  for (const t of d.transactions) {
    if (t.type === 'income') income += t.amount;
    else if (t.type === 'saving') saved += t.amount;
    else spent += t.amount;
  }
  return { income, spent, saved, left: income - spent - saved };
}

export function spentByCategory(d) {
  const out = {};
  for (const t of d.transactions) {
    if (t.type !== 'expense') continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function categoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.color : '#888888';
}
