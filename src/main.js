import './style.css';

/* ── State ── */
let rows = [];
let nextId = 0;

/* ── DOM refs ── */
const listEl = document.getElementById('productList');
const emptyEl = document.getElementById('emptyState');
const addBtn = document.getElementById('addBtn');
const sortBtn = document.getElementById('sortBtn');
const clearBtn = document.getElementById('clearBtn');

/* ── Unit normalisation ── */
// Converts everything to base unit: g, ml, item
const UNITS = [
  { value: 'g',    label: 'g',    base: 'g',   factor: 1 },
  { value: 'kg',   label: 'kg',   base: 'g',   factor: 1000 },
  { value: 'ml',   label: 'ml',   base: 'ml',  factor: 1 },
  { value: 'l',    label: 'L',    base: 'ml',  factor: 1000 },
  { value: 'oz',   label: 'oz',   base: 'g',   factor: 28.35 },
  { value: 'lb',   label: 'lb',   base: 'g',   factor: 453.592 },
  { value: 'item', label: 'item', base: 'item', factor: 1 },
  { value: 'count', label: 'count', base: 'item', factor: 1 },
];

function computeUnitPrice(price, qty, unitValue) {
  const u = UNITS.find(u => u.value === unitValue);
  if (!u) return null;
  const p = parseFloat(price);
  const q = parseFloat(qty);
  if (isNaN(p) || isNaN(q) || q <= 0 || p < 0) return null;
  return (p / q) * u.factor;
}

function bestLabel(base) {
  return base === 'g' ? '/100g' : base === 'ml' ? '/100ml' : '/item';
}

/* ── Render ── */
function render() {
  const hasRows = rows.length > 0;
  listEl.classList.toggle('hidden', !hasRows);
  emptyEl.classList.toggle('hidden', hasRows);
  if (!hasRows) return;

  // compute unit prices & find best
  const computed = rows.map(r => ({
    ...r,
    perUnit: computeUnitPrice(r.price, r.qty, r.unit),
    unitDef: UNITS.find(u => u.value === r.unit),
  }));
  const validPrices = computed.filter(c => c.perUnit !== null);
  const bestPrice = validPrices.length ? Math.min(...validPrices.map(c => c.perUnit)) : null;

  listEl.innerHTML = computed.map(c => {
    const isBest = c.perUnit !== null && c.perUnit === bestPrice && bestPrice !== null;
    return `
      <div class="product-row${isBest ? ' product-row--best' : ''}" data-id="${c.id}">
        <div class="input-group">
          <label for="price-${c.id}">Price</label>
          <input type="number" id="price-${c.id}" class="input-price" step="any" min="0" placeholder="0.00" value="${c.price}" autocomplete="off">
        </div>
        <div class="input-group">
          <label for="qty-${c.id}">Qty</label>
          <input type="number" id="qty-${c.id}" class="input-qty" step="any" min="0.01" placeholder="1" value="${c.qty}" autocomplete="off">
        </div>
        <div class="input-group">
          <label for="unit-${c.id}">Unit</label>
          <select id="unit-${c.id}" class="input-unit">${UNITS.map(u =>
            `<option value="${u.value}"${u.value === c.unit ? ' selected' : ''}>${u.label}</option>`
          ).join('')}</select>
        </div>
        <div class="unit-price">
          <label>${c.perUnit !== null ? 'Per Unit' : ''}</label>
          <div class="price-value">${c.perUnit !== null ? c.perUnit.toFixed(2) : '—'}</div>
          <div class="price-unit">${c.perUnit !== null ? bestLabel(c.unitDef.base) : ''}</div>
          ${isBest ? '<div class="best-badge">BEST VALUE</div>' : ''}
        </div>
        <button class="btn-remove" data-remove="${c.id}" aria-label="Remove product">✕</button>
      </div>
    `;
  }).join('');

  // attach input listeners
  listEl.querySelectorAll('.product-row').forEach(row => {
    const id = parseInt(row.dataset.id);
    const priceIn = row.querySelector('.input-price');
    const qtyIn = row.querySelector('.input-qty');
    const unitIn = row.querySelector('.input-unit');
    const removeBtn = row.querySelector('.btn-remove');

    priceIn.addEventListener('input', () => { updateRow(id, 'price', priceIn.value); });
    qtyIn.addEventListener('input', () => { updateRow(id, 'qty', qtyIn.value); });
    unitIn.addEventListener('change', () => { updateRow(id, 'unit', unitIn.value); });
    removeBtn.addEventListener('click', () => removeRow(id));
  });
}

/* ── Actions ── */
function updateRow(id, field, value) {
  const r = rows.find(r => r.id === id);
  if (r) { r[field] = value; render(); }
}

function addRow() {
  rows.push({ id: nextId++, price: '', qty: '', unit: 'g' });
  render();
  // scroll to bottom
  setTimeout(() => {
    const last = listEl.lastElementChild;
    if (last) last.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 50);
}

function removeRow(id) {
  rows = rows.filter(r => r.id !== id);
  render();
}

function clearAll() {
  rows = [];
  nextId = 0;
  render();
}

function sortByPrice() {
  const computed = rows.map(r => ({
    ...r,
    perUnit: computeUnitPrice(r.price, r.qty, r.unit),
  }));
  const valid = computed.filter(c => c.perUnit !== null);
  const invalid = computed.filter(c => c.perUnit === null);
  valid.sort((a, b) => a.perUnit - b.perUnit);
  rows = [...valid, ...invalid].map(({ perUnit, ...rest }) => rest);
  render();
}

/* ── Init ── */
addBtn.addEventListener('click', addRow);
sortBtn.addEventListener('click', sortByPrice);
clearBtn.addEventListener('click', clearAll);

// start with 3 example rows
addRow();
addRow();
addRow();
