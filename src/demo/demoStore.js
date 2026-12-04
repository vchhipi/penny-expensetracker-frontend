// Demo data kept in memory only. Nothing is sent to the server and nothing is
// saved: a page reload starts the demo again with no expenses.

let state = { expenses: [], nextId: 1 };
const listeners = new Set();

function emit() {
  listeners.forEach((listener) => listener());
}

export function getSnapshot() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function addExpense({ title, amount, category, expense_date }) {
  const expense = { id: state.nextId, title, amount, category, expense_date };
  state = { expenses: [expense, ...state.expenses], nextId: state.nextId + 1 };
  emit();
  return expense;
}

export function removeExpense(id) {
  state = { ...state, expenses: state.expenses.filter((item) => item.id !== id) };
  emit();
}
