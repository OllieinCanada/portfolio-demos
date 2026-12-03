const form = document.querySelector('form');
const lines = new Map();
let enabled = false;
function renderTheme(preview) {
  form.hidden = !preview && !enabled;
  document.querySelector('#view').textContent = preview ? 'Preview theme' :
    'Published theme · embed ' + (enabled ? 'enabled' : 'disabled');
}
document.querySelector('#preview').onclick = () => renderTheme(true);
document.querySelector('#published').onclick = () => renderTheme(false);
document.querySelector('#enable').onclick = () => {enabled = true; renderTheme(false);};
form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  const inscription = data.get('inscription');
  const key = JSON.stringify([17, {Inscription:inscription}]);
  const quantity = (lines.get(key)?.quantity ?? 0) + Number(data.get('qty'));
  lines.set(key, {inscription, quantity});
  renderCart();
};
function renderCart() {
  const remove = document.querySelector('#remove');
  remove.replaceChildren();
  let total = 0;
  for (const [key, line] of lines) {
    total += line.quantity;
    const button = document.createElement('button');
    button.textContent = 'Remove ' + line.inscription;
    button.onclick = () => { lines.delete(key); renderCart(); };
    remove.append(button);
  }
  document.querySelector('#total').textContent = 'Total units: ' + total;
  document.querySelector('output').textContent = [...lines.values()].map(line =>
    line.inscription + ' × ' + line.quantity).join('\n');
};
