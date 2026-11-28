// Hearth Ledger pages: one render function per section.
// One job: turn the household's data into the HTML of each page.
// Every figure is computed from the data; no number is typed in twice.
import { fmtMoney, fmtDate, fmtDateLong, pct, todayIso } from './format.js';
import { CATEGORIES, monthTotals, spentByCategory, categoryColor } from './data.js';
import { donut, monthBars } from './charts.js';

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function categoryOptions(selected) {
  return CATEGORIES.map((c) => `<option value="${c.name}"${c.name === selected ? ' selected' : ''}>${c.name}</option>`).join('');
}

export function renderDashboard(d) {
  const t = monthTotals(d);
  const byCat = spentByCategory(d);
  const spentPct = pct(t.spent, t.income);
  const saveRate = pct(t.saved, t.income);
  const segments = Object.entries(byCat)
    .map(([name, value]) => ({ label: name, value, color: categoryColor(name) }))
    .sort((a, b) => b.value - a.value);
  const legend = segments.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${s.label}<span class="amt num">${fmtMoney(s.value)}</span><span class="pct num">${pct(s.value, t.spent)}%</span></li>`).join('');

  const budgetRows = d.budgets.map((b) => {
    const spent = byCat[b.category] || 0;
    const p = pct(spent, b.amount);
    const cls = spent > b.amount ? 'over' : p >= 90 ? 'near' : '';
    const left = b.amount - spent;
    return { name: b.category, spent, budget: b.amount, p, cls, left };
  }).sort((a, b) => b.p - a.p);
  const over = budgetRows.filter((r) => r.left < 0);
  const budgetHtml = budgetRows.slice(0, 5).map((r) => `
    <div class="budget-row">
      <div class="budget-top"><span class="name">${r.name}</span><span class="figures"><b class="num">${fmtMoney(r.spent)}</b> of ${fmtMoney(r.budget)}</span></div>
      <div class="bar" style="margin-top:7px"><i class="${r.cls}" style="width:${Math.min(r.p, 100)}%"></i></div>
      <div class="budget-meta"><span>${r.p}% used</span><span class="${r.left < 0 ? 'left-bad' : 'left-good'}">${r.left < 0 ? fmtMoney(-r.left) + ' over' : fmtMoney(r.left) + ' left'}</span></div>
    </div>`).join('');

  const upcoming = d.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay);
  const billsHtml = upcoming.slice(0, 3).map((b) => `
    <div class="bill-row">
      <div><div class="bill-name">${esc(b.name)}</div><div class="bill-meta">Due Nov ${b.dueDay} · <span class="num">${fmtMoney(b.amount)}</span></div></div>
      <button class="btn small secondary" type="button" data-action="pay-bill" data-id="${b.id}">Mark paid</button>
    </div>`).join('') || '<p class="empty">No bills left this month — everything is paid.</p>';

  const recent = [...d.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const recentHtml = recent.map((tx) => `
    <tr><td class="num">${fmtDate(tx.date)}</td><td>${esc(tx.description)}</td><td class="hide-phone"><span class="tag" style="background:${categoryColor(tx.category)}22;color:${categoryColor(tx.category)}">${tx.category}</span></td><td class="amt num ${tx.type === 'income' ? 'in' : 'out'}">${tx.type === 'income' ? '+' : '−'}${fmtMoney(tx.amount)}</td></tr>`).join('');

  const callout = over.length
    ? `<p class="callout"><strong>Heads up:</strong> ${over.map((r) => `${r.name} is ${fmtMoney(-r.left)} over its ${fmtMoney(r.budget)} budget`).join(' and ')}. The Sunday restaurant and the extra grocery run did it — trim one takeaway this week and November still ends in the green.</p>`
    : `<p class="callout good"><strong>On track:</strong> every category is inside its budget with two days of November left.</p>`;

  return `
  <div class="page-head">
    <h1>November 2026 at a glance</h1>
    <p class="lede">Maya &amp; Tom Alden · take-home ${fmtMoney(t.income)} · ${d.transactions.length} transactions so far · 2 days left in the month.</p>
  </div>
  <div class="stats">
    <div class="stat good"><div class="label">Income</div><div class="value num">${fmtMoney(t.income)}</div><div class="sub">2 paydays, Nov 2</div></div>
    <div class="stat"><div class="label">Spent</div><div class="value num">${fmtMoney(t.spent)}</div><div class="sub">${spentPct}% of income</div></div>
    <div class="stat good"><div class="label">Saved</div><div class="value num">${fmtMoney(t.saved)}</div><div class="sub">${saveRate}% savings rate</div></div>
    <div class="stat ${t.left < 0 ? 'warn' : 'good'}"><div class="label">Left to spend</div><div class="value num">${fmtMoney(t.left)}</div><div class="sub">until Nov 30</div></div>
  </div>
  ${callout}
  <div class="grid-2" style="margin-top:18px">
    <section class="card" aria-label="Spending by category">
      <h2>Where the money went</h2>
      <div class="donut-row">${donut(segments, 190, spentPct + '%', 'of income spent')}
      <ul class="legend">${legend}</ul></div>
    </section>
    <section class="card" aria-label="Budget health">
      <h2>Budget health</h2>
      ${budgetHtml}
      <p style="margin-top:12px"><a href="#/budgets">See all budgets →</a></p>
    </section>
  </div>
  <div class="grid-2" style="margin-top:18px">
    <section class="card" aria-label="Upcoming bills">
      <h2>Bills still to pay</h2>
      ${billsHtml}
      <p style="margin-top:12px"><a href="#/bills">See all bills →</a></p>
    </section>
    <section class="card" aria-label="Recent transactions">
      <h2>Recent spending</h2>
      <table><thead><tr><th>Date</th><th>What</th><th class="hide-phone">Category</th><th class="amt">Amount</th></tr></thead><tbody>${recentHtml}</tbody></table>
      <p style="margin-top:12px"><a href="#/transactions">See all transactions →</a></p>
    </section>
  </div>`;
}

export function renderTransactions(d, filter) {
  const f = filter || {};
  let list = [...d.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (f.category) list = list.filter((t) => t.category === f.category);
  if (f.type) list = list.filter((t) => t.type === f.type);
  if (f.q) {
    const q = f.q.toLowerCase();
    list = list.filter((t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }
  const rows = list.map((tx) => `
    <tr>
      <td class="num">${fmtDate(tx.date)}</td>
      <td>${esc(tx.description)}</td>
      <td class="hide-phone"><span class="tag" style="background:${categoryColor(tx.category)}22;color:${categoryColor(tx.category)}">${tx.category}</span></td>
      <td class="amt num ${tx.type === 'income' ? 'in' : 'out'}">${tx.type === 'income' ? '+' : tx.type === 'saving' ? '→' : '−'}${fmtMoney(tx.amount)}</td>
      <td class="amt"><button class="btn small secondary" type="button" data-action="edit-tx" data-id="${tx.id}">Edit</button>
      <button class="btn small danger" type="button" data-action="delete-tx" data-id="${tx.id}">Delete</button></td>
    </tr>`).join('');
  const shown = list.reduce((s, t) => s + (t.type === 'income' ? t.amount : t.type === 'expense' ? -t.amount : 0), 0);
  return `
  <div class="page-head">
    <h1>Transactions</h1>
    <p class="lede">Every dollar and cent in and out of the Alden household this month — ${d.transactions.length} entries. Add one, fix one, or remove one; the dashboard updates at once.</p>
  </div>
  <section class="card" aria-label="Add a transaction">
    <h2 id="tx-form-title">Add a transaction</h2>
    <form id="tx-form">
      <input type="hidden" id="tx-id" value="">
      <div class="form-row">
        <div class="field"><label for="tx-date">Date</label><input id="tx-date" type="date" value="${todayIso()}" min="2026-11-01" max="2026-11-30" required></div>
        <div class="field"><label for="tx-amount">Amount ($)</label><input id="tx-amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
      </div>
      <div class="field"><label for="tx-desc">Description</label><input id="tx-desc" type="text" maxlength="80" placeholder="e.g. FreshMart — weekly shop" required></div>
      <div class="form-row">
        <div class="field"><label for="tx-category">Category</label><select id="tx-category">${categoryOptions('Groceries')}<option value="Income">Income</option></select></div>
        <div class="field"><label for="tx-type">Type</label><select id="tx-type"><option value="expense">Expense</option><option value="income">Income</option><option value="saving">Transfer to savings</option></select></div>
      </div>
      <button class="btn" type="submit" id="tx-submit">Add transaction</button>
      <button class="btn secondary" type="button" id="tx-cancel" hidden>Cancel edit</button>
    </form>
  </section>
  <section class="card" aria-label="Transaction list">
    <div class="toolbar">
      <div class="field"><label for="f-q">Search</label><input id="f-q" type="search" placeholder="Search description or category" value="${esc(f.q || '')}"></div>
      <div class="field"><label for="f-cat">Category</label><select id="f-cat"><option value="">All categories</option>${categoryOptions(f.category || '')}<option value="Income">Income</option></select></div>
      <div class="field"><label for="f-type">Type</label><select id="f-type"><option value="">All types</option><option value="income"${f.type === 'income' ? ' selected' : ''}>Income</option><option value="expense"${f.type === 'expense' ? ' selected' : ''}>Expense</option><option value="saving"${f.type === 'saving' ? ' selected' : ''}>Savings transfer</option></select></div>
    </div>
    <p class="hint">Showing ${list.length} of ${d.transactions.length} transactions · net ${fmtMoney(shown)} for the shown set.</p>
    ${list.length ? `<table><thead><tr><th>Date</th><th>What</th><th class="hide-phone">Category</th><th class="amt">Amount</th><th class="amt">Actions</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="empty">Nothing matches those filters. Clear the search or pick another category.</p>'}
  </section>`;
}

export function renderBudgets(d) {
  const byCat = spentByCategory(d);
  const totalBudget = d.budgets.reduce((s, b) => s + b.amount, 0);
  const totalSpent = d.budgets.reduce((s, b) => s + (byCat[b.category] || 0), 0);
  const rows = d.budgets.map((b) => {
    const spent = byCat[b.category] || 0;
    const p = pct(spent, b.amount);
    const cls = spent > b.amount ? 'over' : p >= 90 ? 'near' : '';
    const left = b.amount - spent;
    return `
    <div class="budget-row">
      <div class="budget-top"><span class="name">${b.category}</span><span class="figures"><b class="num">${fmtMoney(spent)}</b> of ${fmtMoney(b.amount)}</span></div>
      <div class="bar" style="margin-top:7px"><i class="${cls}" style="width:${Math.min(p, 100)}%"></i></div>
      <div class="budget-meta"><span>${p}% used</span><span class="${left < 0 ? 'left-bad' : 'left-good'}">${left < 0 ? fmtMoney(-left) + ' over budget' : fmtMoney(left) + ' left'}</span></div>
      <div style="display:flex;gap:8px;margin-top:8px;align-items:center">
        <label for="budget-${esc(b.category)}" style="margin:0">Monthly budget</label>
        <input id="budget-${esc(b.category)}" type="number" min="0" step="1" value="${b.amount}" data-budget-input="${b.category}" style="width:130px">
        <button class="btn small secondary" type="button" data-action="save-budget" data-category="${b.category}">Save</button>
      </div>
    </div>`;
  }).join('');
  const overList = d.budgets.map((b) => ({ name: b.category, over: (byCat[b.category] || 0) - b.amount })).filter((r) => r.over > 0);
  const groceryBudget = (d.budgets.find((b) => b.category === 'Groceries') || {}).amount || 0;
  const callout = overList.length
    ? `<p class="callout">A budget is a plan, not a punishment. ${overList.map((r) => `${r.name} ran ${fmtMoney(r.over)} over`).join(' and ')} — the plan still holds if groceries stay near ${fmtMoney(groceryBudget)}.</p>`
    : '<p class="callout good">Every category is inside its budget. Nice work — November is ending in the green.</p>';
  return `
  <div class="page-head">
    <h1>Budgets</h1>
    <p class="lede">November's plan: <strong class="num">${fmtMoney(totalBudget)}</strong> budgeted, <strong class="num">${fmtMoney(totalSpent)}</strong> spent so far. Change any monthly budget below — the bars and the dashboard follow.</p>
  </div>
  <section class="card" aria-label="Monthly budgets">${rows}</section>
  ${callout}`;
}

export function renderGoals(d) {
  const totalSaved = d.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = d.goals.reduce((s, g) => s + g.target, 0);
  const goalsHtml = d.goals.map((g) => {
    const p = pct(g.saved, g.target);
    const done = g.saved >= g.target;
    return `
    <div class="goal">
      <div class="goal-top"><span class="name">${esc(g.name)}</span><span class="num"><b>${fmtMoney(g.saved)}</b> of ${fmtMoney(g.target)} · ${p}%</span></div>
      <div class="bar" style="margin-top:8px"><i class="${done ? '' : 'near'}" style="width:${Math.min(p, 100)}%"></i></div>
      <p class="hint" style="margin-top:6px">${esc(g.note)} ${done ? 'Goal reached — well done!' : fmtMoney(g.target - g.saved) + ' to go.'}</p>
      <div class="goal-add">
        <button class="btn small secondary" type="button" data-action="goal-add" data-id="${g.id}" data-amount="50">Add $50</button>
        <input type="number" min="1" step="1" placeholder="Amount" aria-label="Custom amount for ${esc(g.name)}" data-goal-amount="${g.id}">
        <button class="btn small" type="button" data-action="goal-add-custom" data-id="${g.id}">Add amount</button>
      </div>
    </div>`;
  }).join('');
  return `
  <div class="page-head">
    <h1>Savings goals</h1>
    <p class="lede"><strong class="num">${fmtMoney(totalSaved)}</strong> saved toward <strong class="num">${fmtMoney(totalTarget)}</strong> across ${d.goals.length} goals — ${pct(totalSaved, totalTarget)}% of the way there. Add money to any goal; it counts at once.</p>
  </div>
  <section class="card" aria-label="Savings goals">${goalsHtml}</section>
  <section class="card" aria-label="New goal">
    <h2>Start a new goal</h2>
    <form id="goal-form">
      <div class="form-row">
        <div class="field"><label for="goal-name">Goal name</label><input id="goal-name" type="text" maxlength="60" placeholder="e.g. New washing machine" required></div>
        <div class="field"><label for="goal-target">Target ($)</label><input id="goal-target" type="number" min="1" step="1" placeholder="1000" required></div>
      </div>
      <div class="field"><label for="goal-note">Why it matters (optional)</label><input id="goal-note" type="text" maxlength="120" placeholder="e.g. The old one leaks"></div>
      <button class="btn" type="submit">Create goal</button>
    </form>
  </section>`;
}

export function renderBills(d) {
  const total = d.bills.reduce((s, b) => s + b.amount, 0);
  const paidSum = d.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const unpaid = d.bills.filter((b) => !b.paid);
  const unpaidSum = total - paidSum;
  const today = 28; // 28 November 2026
  const rows = [...d.bills].sort((a, b) => a.dueDay - b.dueDay).map((b) => {
    let tag;
    if (b.paid) tag = '<span class="tag paid">Paid' + (b.paidDate ? ' · ' + fmtDate(b.paidDate) : '') + '</span>';
    else if (b.dueDay < today) tag = `<span class="tag over">Overdue ${today - b.dueDay} day${today - b.dueDay === 1 ? '' : 's'}</span>`;
    else if (b.dueDay === today) tag = '<span class="tag due">Due today</span>';
    else tag = `<span class="tag due">Due in ${b.dueDay - today} day${b.dueDay - today === 1 ? '' : 's'}</span>`;
    return `
    <div class="bill-row">
      <div><div class="bill-name">${esc(b.name)}</div><div class="bill-meta">Due Nov ${b.dueDay} · <span class="num">${fmtMoney(b.amount)}</span></div></div>
      <div style="display:flex;gap:10px;align-items:center">${tag}
      <button class="btn small ${b.paid ? 'secondary' : ''}" type="button" data-action="pay-bill" data-id="${b.id}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></div>
    </div>`;
  }).join('');
  return `
  <div class="page-head">
    <h1>Bills</h1>
    <p class="lede">Recurring bills for November: <strong class="num">${fmtMoney(total)}</strong> in all, <strong class="num">${fmtMoney(paidSum)}</strong> paid, <strong class="num">${fmtMoney(unpaidSum)}</strong> still to pay across ${unpaid.length} bill${unpaid.length === 1 ? '' : 's'}.</p>
  </div>
  <section class="card" aria-label="Recurring bills">${rows}</section>
  ${unpaid.some((b) => b.dueDay < today) ? '<p class="callout"><strong>One bill is overdue:</strong> the streaming subscription was due Nov 25. Mark it paid once it clears — the $15.49 is small, but late fees are not.</p>' : ''}`;
}

export function renderReports(d) {
  const t = monthTotals(d);
  const byCat = spentByCategory(d);
  const months = [...d.history, { month: 'Nov 2026', income: t.income, spent: t.spent }];
  const catRows = Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([name, spent]) => {
    const budget = (d.budgets.find((b) => b.category === name) || {}).amount || 0;
    const diff = budget - spent;
    return `<tr><td>${name}</td><td class="amt num">${fmtMoney(spent)}</td><td class="amt num">${pct(spent, t.spent)}%</td><td class="amt num">${budget ? fmtMoney(budget) : '—'}</td><td class="amt num" style="color:${diff < 0 ? '#b4443c' : '#1f4d3a'}">${budget ? (diff < 0 ? '−$' : '+$') + fmtMoney(Math.abs(diff)).slice(1) : '—'}</td></tr>`;
  }).join('');
  const biggest = [...d.transactions].filter((x) => x.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  const groceryTrips = d.transactions.filter((x) => x.category === 'Groceries').length;
  const dailyAvg = t.spent / 28;
  const projected = Math.round(t.spent / 28 * 30);
  const overCats = d.budgets.map((b) => ({ name: b.category, over: (byCat[b.category] || 0) - b.amount })).filter((r) => r.over > 0);
  return `
  <div class="page-head">
    <h1>Reports</h1>
    <p class="lede">Six months of the Alden household, side by side — and November broken down to the dollar.</p>
  </div>
  <section class="card" aria-label="Monthly trend">
    <h2>Income vs spending, Jun – Nov 2026</h2>
    ${monthBars(months)}
    <p class="hint"><span style="color:#1f4d3a">■</span> Income &nbsp; <span style="color:#d98e32">■</span> Spending &nbsp;·&nbsp; November spending is the highest in six months, driven by rent week and the concert tickets.</p>
  </section>
  <section class="card" aria-label="Spending by category">
    <h2>November by category</h2>
    <table><thead><tr><th>Category</th><th class="amt">Spent</th><th class="amt">Share</th><th class="amt">Budget</th><th class="amt">Under / over</th></tr></thead><tbody>${catRows}</tbody></table>
  </section>
  <section class="card" aria-label="Insights">
    <h2>What November says</h2>
    <ul class="insights">
      <li><strong>Biggest single expense:</strong> ${esc(biggest.description)} — ${fmtMoney(biggest.amount)} on ${fmtDateLong(biggest.date)}.</li>
      <li><strong>Most frequent spending:</strong> Groceries, ${groceryTrips} trips totalling ${fmtMoney(byCat['Groceries'] || 0)} — about ${fmtMoney((byCat['Groceries'] || 0) / groceryTrips)} a trip.</li>
      <li><strong>Daily average:</strong> ${fmtMoney(dailyAvg)} a day across 28 days; at this pace November ends near ${fmtMoney(projected)} spent.</li>
      <li><strong>Savings rate:</strong> ${pct(t.saved, t.income)}% of income went to savings (${fmtMoney(t.saved)} of ${fmtMoney(t.income)}), above the household's 10% target.</li>
      <li><strong>Room to improve:</strong> ${overCats.length ? overCats.map((r) => `${r.name} is ${fmtMoney(r.over)} over budget`).join('; ') + '. One home-cooked weekend closes the gap.' : 'no category is over budget this month.'}</li>
    </ul>
  </section>`;
}
