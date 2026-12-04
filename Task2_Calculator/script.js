const display = document.getElementById('display');
let expression = '';
function refresh() { display.value = expression || '0'; }
function addValue(value) {
  if (expression.length > 35) return;
  if ('+-*/%'.includes(value) && expression === '' && value !== '-') return;
  expression += value;
  refresh();
}
function calculate() {
  if (!expression) return;
  if (!/^[0-9+*/%.()\- ]+$/.test(expression)) { expression = ''; refresh(); return; }
  try {
    const result = Function(`"use strict"; return (${expression})`)();
    if (!Number.isFinite(result)) throw new Error('Invalid calculation');
    expression = String(Number(result.toFixed(10)));
  } catch {
    expression = '';
    display.value = 'Error';
    return;
  }
  refresh();
}
document.querySelector('.keys').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.value !== undefined) addValue(button.dataset.value);
  if (button.dataset.action === 'clear') { expression = ''; refresh(); }
  if (button.dataset.action === 'delete') { expression = expression.slice(0, -1); refresh(); }
  if (button.dataset.action === 'equals') calculate();
});
document.addEventListener('keydown', event => {
  if (/^[0-9.+*/%()-]$/.test(event.key)) addValue(event.key);
  else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); calculate(); }
  else if (event.key === 'Backspace') { expression = expression.slice(0, -1); refresh(); }
  else if (event.key === 'Escape') { expression = ''; refresh(); }
});
