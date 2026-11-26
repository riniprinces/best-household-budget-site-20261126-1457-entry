// Hearth & Ledger — one view per page, all reached by links in the header nav.
// Every number is computed from the live state (data.js), so adding a
// transaction, paying a bill or topping up a goal updates every page at once.

import {
  MONTH, HOUSEHOLD, money, money0, totalIncome, totalSpent, totalBudget,
  spentByCategory, unpaidBills, unpaidTotal, categoryName, categoryColor, fmtDate,
} from './data.js';

const app = () => document.getElementById('app');

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function budgetBar(state, cat) {
  const spent = spentByCategory(state, cat.id);
  const pct = cat.budget > 0 ? Math.min(100, Math.round((spent / cat.budget) * 100)) : 0;
  const left = cat.budget - spent;
  const cls = left < 0 ? 'over' : pct >= 85 ? 'warn' : '';
  const leftText = left < 0
    ? `${money(Math.abs(left))} over budget`
    : `${money(left)} left of ${money(cat.budget)}`;
  return `<div class="budget-row">
    <div class="top"><span class="name"><span class="dot" style="background:${cat.color}"></span>${esc(cat.name)}</span>
    <span class="nums"><b>${money(spent)}</b> / ${money(cat.budget)}</span></div>
    <div class="bar ${cls}"><span style="width:${pct}%"></span></div>
    <div class="left ${left < 0 ? 'over' : ''}">${pct}% used · ${leftText}</div>
  </div>`;
}

// ---- spending chart: horizontal bars on canvas, biggest categories first ----
function drawChart(state) {
  const canvas = document.getElementById('spend-chart');
  if (!canvas) return;
  const rows = state.categories
    .map((c) => ({ ...c, spent: spentByCategory(state, c.id) }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 8);
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = 260;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(...rows.map((r) => r.spent), 1);
  const rowH = h / rows.length;
  const labelW = 110, valueW = 70, barMax = w - labelW - valueW - 10;
  ctx.font = '13px -apple-system, Segoe UI, Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  rows.forEach((r, i) => {
    const y = i * rowH + rowH / 2;
    ctx.fillStyle = '#22312b';
    ctx.textAlign = 'right';
    ctx.fillText(r.name, labelW - 10, y);
    const bw = Math.max(4, (r.spent / max) * barMax);
    ctx.fillStyle = r.color;
    ctx.beginPath();
    ctx.roundRect(labelW, y - 9, bw, 18, 5);
    ctx.fill();
    ctx.fillStyle = '#5c6b64';
    ctx.textAlign = 'left';
    ctx.fillText(money0(r.spent), labelW + bw + 8, y);
  });
}

// ---- Dashboard ----
function viewDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const saved = income - spent;
  const budget = totalBudget(state);
  const under = budget - spent;
  const unpaid = unpaidBills(state);
  const due = unpaidTotal(state);
  const topCats = [...state.categories]
    .map((c) => ({ ...c, spent: spentByCategory(state, c.id) }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);
  return `
  <h2>November at a glance</h2>
  <p class="lede">Income, spending and savings for ${esc(HOUSEHOLD)} — every figure comes from the
  transactions, bills and goals logged this month.</p>
  ${due > 0 ? `<div class="notice">One bill is still open: <b>Mobile Phones — Family Plan, ${money(due)}</b>, due Nov 20.
    <a href="#/bills">See all bills →</a></div>` : `<div class="notice ok">All bills for ${esc(MONTH)} are paid. Nicely done.</div>`}
  <div class="stats">
    <div class="stat"><div class="label">Income</div><div class="value">${money(income)}</div><div class="sub">2 salaries, Nov 1</div></div>
    <div class="stat"><div class="label">Spent so far</div><div class="value">${money(spent)}</div><div class="sub">${money(budget)} budgeted</div></div>
    <div class="stat good"><div class="label">Saved</div><div class="value">${money(saved)}</div><div class="sub">${money(under)} under budget</div></div>
    <div class="stat ${due > 0 ? 'warn' : 'good'}"><div class="label">Bills still due</div><div class="value">${money(due)}</div><div class="sub">${unpaid.length} unpaid bill${unpaid.length === 1 ? '' : 's'}</div></div>
  </div>
  <div class="grid-2">
    <div class="card"><h3>Where the money went</h3><canvas class="chart" id="spend-chart"></canvas>
      <p class="hint">Housing is the mortgage; groceries are the biggest day-to-day cost.</p></div>
    <div class="card"><h3>Budgets closest to the edge</h3>
      ${topCats.map((c) => budgetBar(state, c)).join('')}
      <p class="hint"><a href="#/budgets">Manage all ten budgets →</a></p></div>
  </div>
  <div class="grid-2">
    <div class="card"><h3>Savings goals</h3>
      ${state.goals.slice(0, 2).map((g) => {
        const pct = Math.round((g.saved / g.goal) * 100);
        return `<div class="goal"><div class="top"><b>${esc(g.name)}</b><span>${money(g.saved)} of ${money(g.goal)}</span></div>
          <div class="bar"><span style="width:${pct}%"></span></div><div class="pct">${pct}% there</div></div>`;
      }).join('')}
      <p class="hint"><a href="#/savings">All four goals →</a></p></div>
    <div class="card"><h3>Latest spending</h3>
      <table><thead><tr><th>Date</th><th>What</th><th class="amount">Amount</th></tr></thead><tbody>
      ${[...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5).map((t) => `
        <tr><td>${fmtDate(t.date)}</td><td>${esc(t.merchant)}</td><td class="amount">${money(t.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p class="hint"><a href="#/transactions">All ${state.transactions.length} transactions →</a></p></div>
  </div>`;
}

// ---- Transactions ----
function viewTransactions(state, filters) {
  const cats = state.categories;
  const q = (filters.q || '').toLowerCase();
  const cat = filters.cat || '';
  const list = [...state.transactions]
    .filter((t) => (!cat || t.category === cat) && (!q || t.merchant.toLowerCase().includes(q)))
    .sort((a, b) => b.date.localeCompare(a.date));
  const shown = list.reduce((s, t) => s + t.amount, 0);
  return `
  <h2>Transactions</h2>
  <p class="lede">Every purchase in ${esc(MONTH)}, newest first. Add one below and the totals,
  budgets and dashboard update straight away.</p>
  <div class="card">
    <div class="toolbar">
      <div class="field"><label><span>Search</span><input id="f-q" type="search" placeholder="e.g. GreenMart" value="${esc(filters.q || '')}"></label></div>
      <div class="field"><label><span>Category</span><select id="f-cat">
        <option value="">All categories</option>
        ${cats.map((c) => `<option value="${c.id}" ${c.id === cat ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
      </select></label></div>
      <button id="f-apply" type="button">Filter</button>
      <button id="f-clear" type="button" class="ghost">Clear</button>
    </div>
    <table><thead><tr><th>Date</th><th>What</th><th class="hide-phone">Category</th><th class="amount">Amount</th><th></th></tr></thead><tbody>
    ${list.length ? list.map((t) => `<tr>
      <td>${fmtDate(t.date)}</td><td>${esc(t.merchant)}</td>
      <td class="hide-phone"><span class="pill" style="background:${categoryColor(state, t.category)}22;color:${categoryColor(state, t.category)}">${esc(categoryName(state, t.category))}</span></td>
      <td class="amount">${money(t.amount)}</td>
      <td><button type="button" class="danger small" data-del="${t.id}">Delete</button></td></tr>`).join('')
      : `<tr><td colspan="5">No transactions match that filter.</td></tr>`}
    </tbody></table>
    <p class="hint">Showing ${list.length} of ${state.transactions.length} transactions · ${money(shown)} in this view.</p>
  </div>
  <div class="card"><h3>Add a transaction</h3>
    <form id="add-tx" class="inline">
      <div class="field"><label><span>Date</span><input name="date" type="date" value="2026-11-26" required></label></div>
      <div class="field grow"><label><span>What was it?</span><input name="merchant" type="text" placeholder="e.g. GreenMart" required></label></div>
      <div class="field"><label><span>Category</span><select name="category">
        ${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
      </select></label></div>
      <div class="field"><label><span>Amount ($)</span><input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label></div>
      <button type="submit">Add transaction</button>
    </form>
    <p class="hint">It appears in the list above and counts toward its category budget immediately.</p>
  </div>`;
}

// ---- Budgets ----
function viewBudgets(state) {
  const spent = totalSpent(state);
  const budget = totalBudget(state);
  const pct = Math.round((spent / budget) * 100);
  return `
  <h2>Budgets</h2>
  <p class="lede">Ten envelopes for ${esc(MONTH)}. ${money(spent)} of ${money(budget)} spent so far
  (${pct}%) — ${money(budget - spent)} still in the envelopes. Change any budget and the bars move.</p>
  <div class="card">
    ${state.categories.map((c) => {
      const spent = spentByCategory(state, c.id);
      const pct = c.budget > 0 ? Math.min(100, Math.round((spent / c.budget) * 100)) : 0;
      const left = c.budget - spent;
      const cls = left < 0 ? 'over' : pct >= 85 ? 'warn' : '';
      const leftText = left < 0 ? `${money(Math.abs(left))} over budget` : `${money(left)} left of ${money(c.budget)}`;
      return `
    <div class="budget-row">
      <div class="top"><span class="name"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</span>
      <span class="nums"><b>${money(spent)}</b> / ${money(c.budget)}</span></div>
      <div class="bar ${cls}"><span style="width:${pct}%"></span></div>
      <div class="left ${left < 0 ? 'over' : ''}">${pct}% used · ${leftText}</div>
      <form class="inline" data-budget="${c.id}" style="margin-top:8px">
        <div class="field" style="flex:0 1 160px"><label><span>Monthly budget ($)</span>
        <input name="budget" type="number" min="0" step="1" value="${c.budget}" required></label></div>
        <button type="submit" class="small">Save budget</button>
      </form>
    </div>`;
    }).join('')}
  </div>`;
}

// ---- Bills ----
function viewBills(state) {
  const due = unpaidTotal(state);
  const paid = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const sorted = [...state.bills].sort((a, b) => a.due.localeCompare(b.due));
  return `
  <h2>Bills</h2>
  <p class="lede">The fixed costs of ${esc(MONTH)}: ${money(paid)} already paid,
  ${money(due)} still to go. Tick a bill off when the money leaves the account.</p>
  <div class="card">
    ${sorted.map((b) => `
    <div class="bill">
      <div class="who"><b>${esc(b.name)}</b><span>Due ${fmtDate(b.due)} · ${money(b.amount)}</span></div>
      <div style="display:flex;gap:10px;align-items:center">
        <span class="pill ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Due'}</span>
        <button type="button" class="${b.paid ? 'ghost' : ''} small" data-bill="${b.id}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>
      </div>
    </div>`).join('')}
    <p class="hint">Total bills this month: ${money(paid + due)} · ${money(due)} still due.</p>
  </div>`;
}

// ---- Savings ----
function viewSavings(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalGoal = state.goals.reduce((s, g) => s + g.goal, 0);
  return `
  <h2>Savings goals</h2>
  <p class="lede">${money(totalSaved)} saved toward ${money(totalGoal)} of goals.
  Top a goal up and watch its bar move — the dashboard counts it too.</p>
  <div class="card">
    ${state.goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.goal) * 100));
      return `<div class="goal">
      <div class="top"><b>${esc(g.name)}</b><span>${money(g.saved)} of ${money(g.goal)}</span></div>
      <div class="note">${esc(g.note)}</div>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <div class="pct">${pct}% there · ${money(g.goal - g.saved)} to go</div>
      <div class="actions"><span style="font-size:13px;color:var(--ink-soft)">Add:</span>
        ${[25, 50, 100].map((a) => `<button type="button" class="ghost small" data-goal="${g.id}" data-add="${a}">+$${a}</button>`).join('')}
      </div></div>`;
    }).join('')}
  </div>
  <div class="card"><h3>Start a new goal</h3>
    <form id="add-goal" class="inline">
      <div class="field grow"><label><span>Goal name</span><input name="name" type="text" placeholder="e.g. New washing machine" required></label></div>
      <div class="field"><label><span>Target ($)</span><input name="goal" type="number" min="1" step="1" placeholder="1000" required></label></div>
      <div class="field"><label><span>Saved so far ($)</span><input name="saved" type="number" min="0" step="1" value="0" required></label></div>
      <button type="submit">Add goal</button>
    </form>
  </div>`;
}

// ---- router: renders the page for the current hash, then wires its controls ----
export function renderRoute(state, save, rerender) {
  const hash = location.hash || '#/';
  const route = hash.replace(/^#/, '') || '/';
  const root = app();
  let html = '';
  let after = null;

  if (route === '/' || route === '') {
    html = viewDashboard(state);
    after = () => drawChart(state);
  } else if (route.startsWith('/transactions')) {
    const filters = window.__filters || {};
    html = viewTransactions(state, filters);
    after = () => {
      document.getElementById('f-apply').addEventListener('click', () => {
        window.__filters = { q: document.getElementById('f-q').value, cat: document.getElementById('f-cat').value };
        rerender();
      });
      document.getElementById('f-clear').addEventListener('click', () => { window.__filters = {}; rerender(); });
      document.getElementById('f-q').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); document.getElementById('f-apply').click(); } });
      document.querySelectorAll('[data-del]').forEach((btn) => btn.addEventListener('click', () => {
        state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.del);
        save(state); rerender();
      }));
      document.getElementById('add-tx').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        state.transactions.push({
          id: 't' + Date.now(),
          date: f.get('date'),
          merchant: f.get('merchant').trim(),
          category: f.get('category'),
          amount: Math.round(parseFloat(f.get('amount')) * 100) / 100,
        });
        save(state); rerender();
      });
    };
  } else if (route.startsWith('/budgets')) {
    html = viewBudgets(state);
    after = () => {
      document.querySelectorAll('[data-budget]').forEach((form) => form.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = form.dataset.budget;
        const cat = state.categories.find((c) => c.id === id);
        cat.budget = Math.max(0, Math.round(parseFloat(new FormData(form).get('budget')) || 0));
        save(state); rerender();
      }));
    };
  } else if (route.startsWith('/bills')) {
    html = viewBills(state);
    after = () => {
      document.querySelectorAll('[data-bill]').forEach((btn) => btn.addEventListener('click', () => {
        const bill = state.bills.find((b) => b.id === btn.dataset.bill);
        bill.paid = !bill.paid;
        save(state); rerender();
      }));
    };
  } else if (route.startsWith('/savings')) {
    html = viewSavings(state);
    after = () => {
      document.querySelectorAll('[data-goal]').forEach((btn) => btn.addEventListener('click', () => {
        const goal = state.goals.find((g) => g.id === btn.dataset.goal);
        goal.saved = Math.min(goal.goal, goal.saved + parseInt(btn.dataset.add, 10));
        save(state); rerender();
      }));
      document.getElementById('add-goal').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        state.goals.push({
          id: 'g' + Date.now(),
          name: f.get('name').trim(),
          note: 'A new goal for the household.',
          goal: Math.max(1, Math.round(parseFloat(f.get('goal')) || 0)),
          saved: Math.max(0, Math.round(parseFloat(f.get('saved')) || 0)),
        });
        save(state); rerender();
      });
    };
  } else {
    html = `<h2>Page not found</h2><p class="lede">That page is not part of this household's budget.
      <a href="#/">Back to the dashboard →</a></p>`;
  }

  root.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', (route === '/' && href === '#/') || (route !== '/' && href === '#' + route));
  });
  if (after) after();
}
