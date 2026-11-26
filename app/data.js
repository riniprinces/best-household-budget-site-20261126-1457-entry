// Hearth & Ledger — the Alvarez household's November 2026 figures.
// Everything on this site is real data for one month: two salaries in,
// every purchase logged, every bill tracked, every savings goal measured.
// The UI reads from this state; edits in the browser update the same state
// (and save it to localStorage, so a family's changes survive a reload).

export const MONTH = 'November 2026';
export const HOUSEHOLD = 'The Alvarez Household';
export const MEMBERS = ['Maya Alvarez', 'Daniel Alvarez', 'Sofia Alvarez', 'Leo Alvarez'];

export const INCOME = [
  { id: 'inc-1', date: '2026-11-01', source: "Maya Alvarez — Salary", amount: 3900.00 },
  { id: 'inc-2', date: '2026-11-01', source: "Daniel Alvarez — Salary", amount: 2950.00 },
];

export const CATEGORIES = [
  { id: 'groceries', name: 'Groceries', budget: 720, color: '#2e7d5b' },
  { id: 'housing', name: 'Housing', budget: 1850, color: '#1f4e5f' },
  { id: 'utilities', name: 'Utilities', budget: 310, color: '#c98a2e' },
  { id: 'transport', name: 'Transport', budget: 420, color: '#5b7fa6' },
  { id: 'dining', name: 'Dining Out', budget: 260, color: '#c96f4a' },
  { id: 'entertainment', name: 'Entertainment', budget: 150, color: '#8a6fb8' },
  { id: 'health', name: 'Health', budget: 200, color: '#3f8f7a' },
  { id: 'kids', name: 'Kids', budget: 380, color: '#d1607a' },
  { id: 'subscriptions', name: 'Subscriptions', budget: 96, color: '#6b7c93' },
  { id: 'misc', name: 'Misc', budget: 120, color: '#a08c6a' },
];

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', merchant: 'Mortgage — First Home Bank', category: 'housing', amount: 1850.00 },
  { id: 't02', date: '2026-11-01', merchant: 'Video Stream', category: 'subscriptions', amount: 15.99 },
  { id: 't03', date: '2026-11-02', merchant: 'GreenMart', category: 'groceries', amount: 96.40 },
  { id: 't04', date: '2026-11-03', merchant: 'City Power', category: 'utilities', amount: 142.00 },
  { id: 't05', date: '2026-11-03', merchant: 'School Supplies', category: 'kids', amount: 86.40 },
  { id: 't06', date: '2026-11-04', merchant: 'Shell Fuel', category: 'transport', amount: 52.40 },
  { id: 't07', date: '2026-11-05', merchant: "Luigi's Trattoria", category: 'dining', amount: 68.40 },
  { id: 't08', date: '2026-11-05', merchant: 'Audiobooks', category: 'subscriptions', amount: 12.99 },
  { id: 't09', date: '2026-11-06', merchant: 'GreenMart', category: 'groceries', amount: 84.15 },
  { id: 't10', date: '2026-11-06', merchant: 'City Pharmacy', category: 'health', amount: 38.20 },
  { id: 't11', date: '2026-11-07', merchant: 'Cinema City', category: 'entertainment', amount: 42.00 },
  { id: 't12', date: '2026-11-08', merchant: 'Metro Card Top-up', category: 'transport', amount: 60.00 },
  { id: 't13', date: '2026-11-08', merchant: 'Music Stream', category: 'subscriptions', amount: 11.99 },
  { id: 't14', date: '2026-11-09', merchant: 'FreshCo Market', category: 'groceries', amount: 112.80 },
  { id: 't15', date: '2026-11-09', merchant: 'Hardware Store', category: 'misc', amount: 34.20 },
  { id: 't16', date: '2026-11-10', merchant: 'Water Utility', category: 'utilities', amount: 68.00 },
  { id: 't17', date: '2026-11-11', merchant: 'Shell Fuel', category: 'transport', amount: 48.75 },
  { id: 't18', date: '2026-11-12', merchant: 'Gas & Heating', category: 'utilities', amount: 79.00 },
  { id: 't19', date: '2026-11-12', merchant: "Kids' Swim Lessons", category: 'kids', amount: 120.00 },
  { id: 't20', date: '2026-11-12', merchant: 'Meal Planner App', category: 'subscriptions', amount: 9.99 },
  { id: 't21', date: '2026-11-13', merchant: 'GreenMart', category: 'groceries', amount: 78.25 },
  { id: 't22', date: '2026-11-14', merchant: 'Sushi Yama', category: 'dining', amount: 54.90 },
  { id: 't23', date: '2026-11-15', merchant: 'RideShare', category: 'transport', amount: 22.50 },
  { id: 't24', date: '2026-11-15', merchant: 'Cloud Storage', category: 'subscriptions', amount: 9.99 },
  { id: 't25', date: '2026-11-16', merchant: 'Board Game Night', category: 'entertainment', amount: 36.50 },
  { id: 't26', date: '2026-11-17', merchant: 'Corner Butcher', category: 'groceries', amount: 64.50 },
  { id: 't27', date: '2026-11-17', merchant: 'Gift Wrap & Cards', category: 'misc', amount: 18.40 },
  { id: 't28', date: '2026-11-18', merchant: 'Shell Fuel', category: 'transport', amount: 55.30 },
  { id: 't29', date: '2026-11-18', merchant: 'News App', category: 'subscriptions', amount: 7.99 },
  { id: 't30', date: '2026-11-19', merchant: 'Dental Check-up', category: 'health', amount: 126.10 },
  { id: 't31', date: '2026-11-20', merchant: 'FreshCo Market', category: 'groceries', amount: 91.30 },
  { id: 't32', date: '2026-11-20', merchant: 'Toy Store', category: 'kids', amount: 58.70 },
  { id: 't33', date: '2026-11-21', merchant: 'Burger Joint', category: 'dining', amount: 41.45 },
  { id: 't34', date: '2026-11-21', merchant: 'Fitness App', category: 'subscriptions', amount: 14.99 },
  { id: 't35', date: '2026-11-22', merchant: 'Car Wash & Service', category: 'transport', amount: 122.25 },
  { id: 't36', date: '2026-11-22', merchant: 'Streaming Rental', category: 'entertainment', amount: 40.00 },
  { id: 't37', date: '2026-11-23', merchant: 'Café Luna', category: 'dining', amount: 50.00 },
  { id: 't38', date: '2026-11-24', merchant: 'GreenMart', category: 'groceries', amount: 85.00 },
  { id: 't39', date: '2026-11-24', merchant: 'Dry Cleaning', category: 'misc', amount: 35.00 },
  { id: 't40', date: '2026-11-25', merchant: 'School Trip', category: 'kids', amount: 77.00 },
  { id: 't41', date: '2026-11-25', merchant: 'Kids Learning App', category: 'subscriptions', amount: 12.06 },
];

export const BILLS = [
  { id: 'b1', name: 'Mortgage — First Home Bank', amount: 1850.00, due: '2026-11-01', paid: true },
  { id: 'b2', name: 'Home Insurance', amount: 210.00, due: '2026-11-05', paid: true },
  { id: 'b3', name: 'Internet — Fiber 500', amount: 79.00, due: '2026-11-08', paid: true },
  { id: 'b4', name: 'Gym Membership', amount: 45.00, due: '2026-11-10', paid: true },
  { id: 'b5', name: 'City Power', amount: 142.00, due: '2026-11-12', paid: true },
  { id: 'b6', name: 'Gas & Heating', amount: 79.00, due: '2026-11-12', paid: true },
  { id: 'b7', name: 'Water Utility', amount: 68.00, due: '2026-11-15', paid: true },
  { id: 'b8', name: 'Mobile Phones — Family Plan', amount: 120.00, due: '2026-11-20', paid: false },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency Fund', note: 'Six months of essentials, for the unexpected.', goal: 8000, saved: 5240 },
  { id: 'g2', name: 'Family Holiday', note: 'Two weeks by the coast next summer.', goal: 2400, saved: 1150 },
  { id: 'g3', name: 'New Car', note: 'Replace the 2014 sedan before winter.', goal: 12000, saved: 3800 },
  { id: 'g4', name: "Kids' Education", note: 'School fees and activities for Sofia and Leo.', goal: 5000, saved: 1200 },
];

// ---- live state: seeded from the data above, saved to localStorage on change ----
const KEY = 'hearth-and-ledger-v1';

function seed() {
  return {
    income: INCOME.map((x) => ({ ...x })),
    categories: CATEGORIES.map((x) => ({ ...x })),
    transactions: TRANSACTIONS.map((x) => ({ ...x })),
    bills: BILLS.map((x) => ({ ...x })),
    goals: GOALS.map((x) => ({ ...x })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.categories)) return parsed;
    }
  } catch { /* corrupted storage: fall back to the seed */ }
  return seed();
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep it in memory */ }
}

export function resetState() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  return seed();
}

// ---- sums, always computed from the live state so every page agrees ----
export const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const money0 = (n) => '$' + Math.round(n).toLocaleString('en-US');

export function totalIncome(state) { return state.income.reduce((s, x) => s + x.amount, 0); }
export function totalSpent(state) { return state.transactions.reduce((s, x) => s + x.amount, 0); }
export function totalBudget(state) { return state.categories.reduce((s, x) => s + x.budget, 0); }
export function spentByCategory(state, id) {
  return state.transactions.filter((t) => t.category === id).reduce((s, x) => s + x.amount, 0);
}
export function unpaidBills(state) { return state.bills.filter((b) => !b.paid); }
export function unpaidTotal(state) { return unpaidBills(state).reduce((s, b) => s + b.amount, 0); }
export function categoryName(state, id) {
  const c = state.categories.find((x) => x.id === id);
  return c ? c.name : id;
}
export function categoryColor(state, id) {
  const c = state.categories.find((x) => x.id === id);
  return c ? c.color : '#6b7c93';
}
export function fmtDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
