const S = window.IMAGES;
const $ = id => document.getElementById(id);
const num = n => n.toLocaleString('en-US');
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const total = c => c.economy + c.static + c.none;
const pct = (n, t) => (Math.floor(n / t * 1000) / 10).toFixed(1) + '%';
const NAMES = { economy: 'Economy', static: 'Static', none: 'No image' };

const cats = Object.entries(S.categories);
const all = { economy: 0, static: 0, none: 0 };
for (const [, c] of cats) for (const k in all) all[k] += c[k];
const describe = c => Object.keys(NAMES).map(k => `${NAMES[k]}: ${num(c[k])} (${pct(c[k], total(c))})`).join('\n');
const segments = (c, label) => Object.keys(NAMES).filter(k => c[k])
  .map(k => `<i class="${k}" style="flex:${c[k]} 0 0" title="${NAMES[k]}: ${num(c[k])} (${pct(c[k], total(c))})">${label ? num(c[k]) : ''}</i>`).join('');

$('updated').textContent = `Updated ${new Date(S.updated).toLocaleDateString('en-US', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' })}`;
$('pct').textContent = pct(total(all) - all.none, total(all));
$('lede').textContent = `of the ${num(total(all))} items have an image from Steam.` + (all.none ? ` The other ${num(all.none)} don't have one yet.` : '');
$('total').innerHTML = segments(all, true);
$('total').setAttribute('aria-label', describe(all));

function fitLabels() {
  for (const el of $('total').children) {
    el.textContent = el.dataset.label ??= el.textContent;
    el.classList.remove('bare');
    const text = document.createRange();
    text.selectNodeContents(el);
    if (text.getBoundingClientRect().width > el.clientWidth - 16) { el.textContent = ''; el.classList.add('bare'); }
  }
}

$('categories').innerHTML = `<thead><tr><th>Endpoint<th class="w">Source<th class="num">Items<th class="num">No image</tr></thead><tbody>` +
  cats.sort((a, b) => b[1].none - a[1].none || total(b[1]) - total(a[1])).map(([name, c]) =>
    `<tr><td><code>${esc(name)}</code><td class="w"><div class="bar thin" role="img" aria-label="${describe(c)}">${segments(c)}</div>
     <td class="num">${num(total(c))}<td class="num ${c.none ? '' : 'zero'}">${num(c.none)}</tr>`).join('') + '</tbody>';

new ResizeObserver(fitLabels).observe($('total'));
