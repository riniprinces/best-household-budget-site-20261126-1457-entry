// Hearth & Ledger — boot: load the household state, render the page for the
// current hash, and re-render whenever the hash changes. Nothing here loads
// over the network: data, views and styles all live under app/.

import { loadState, saveState } from './data.js';
import { renderRoute } from './views.js';

const state = loadState();

function rerender() {
  renderRoute(state, saveState, rerender);
}

window.addEventListener('hashchange', rerender);
rerender();
