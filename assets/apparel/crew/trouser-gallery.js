import { colours, styles, trouserVariants } from './trousers.js';

const money = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(n / 100);
const node = (tag, name, value) => {
  const el = document.createElement(tag);
  if (name) el.className = name;
  if (value) el.textContent = value;
  return el;
};
const byStyle = key => trouserVariants.filter(v => v.styleKey === key);
function option(value, label) { return new Option(label, value); }

export function mountTrousers(selected, updateBasket) {
  const root = document.querySelector('#trouser-range');
  const grid = root.querySelector('.range-grid'), count = root.querySelector('.range-count');
  const tone = root.querySelector('#tr-tone'), use = root.querySelector('#tr-use');
  const dialog = document.querySelector('#tr-fit');
  const form = dialog.querySelector('form'), variantField = form.elements.colour;
  const sizeField = form.elements.fit, amountField = form.elements.amount;
  const status = dialog.querySelector('.tr-status'), lines = dialog.querySelector('.fit-lines');
  let currentStyle, trigger, activeVariant;

  for (const [id,[label]] of Object.entries(colours)) tone.add(option(id,label));
  for (const category of new Set(styles.map(s => s.purpose))) use.add(option(category,category));

  function showQuantities() {
    lines.replaceChildren();
    const item = selected.get(activeVariant.id);
    for (const [label, n] of Object.entries(item?.sizeBreakdown || {})) {
      const row = node('div','fit-row'), remove = node('button','fit-remove','Remove');
      remove.type = 'button';
      remove.setAttribute('aria-label','Remove ' + label + ' in ' + activeVariant.detail);
      remove.onclick = () => {
        delete item.sizeBreakdown[label];
        item.planned -= n;
        if (!item.planned) selected.delete(item.id);
        refresh();
        status.textContent = 'Removed ' + label + ' from your selection.';
      };
      row.append(node('span','',label + ' × ' + n), remove);
      lines.append(row);
    }
    lines.hidden = !lines.childElementCount;
  }

  function paintCard(card, variant) {
    card.style.setProperty('--fabric', colours[variant.tone][1]);
    card.style.setProperty('--trim', colours[variant.trim || variant.tone][1]);
    card.querySelector('.swatch-name').textContent = variant.detail;
    card.querySelector('.mini-swatches').setAttribute('aria-hidden','true');
  }

  function open(style, variant, card) {
    currentStyle = style; activeVariant = variant; trigger = card;
    const list = byStyle(style.key);
    dialog.querySelector('h2').textContent = style.name;
    dialog.querySelector('.fit-brand').textContent = style.brand + ' · ' + style.key;
    dialog.querySelector('.fit-description').textContent = style.description;
    dialog.querySelector('.fit-price').textContent = money(style.price) + ' estimated per pair, incl. VAT';
    const photo = dialog.querySelector('.brand-gallery');
    photo.href = style.url;
    photo.textContent = style.sheet ? 'View manufacturer photo & data sheet' : 'View manufacturer photos & sizing';
    variantField.replaceChildren(...list.map(v => option(v.id,v.detail)));
    variantField.value = variant.id;
    dialog.querySelector('.size-label').textContent = style.fit || 'Waist and inside leg (inches)';
    sizeField.placeholder = style.example || 'W34 L32';
    sizeField.value = ''; amountField.value = '1'; status.textContent = '';
    showQuantities();
    dialog.showModal();
  }

  function draw() {
    grid.replaceChildren();
    let n = 0;
    for (const style of styles) {
      if (use.value && use.value !== style.purpose) continue;
      const variants = byStyle(style.key);
      const matched = variants.filter(v => !tone.value || v.tone === tone.value);
      if (!matched.length) continue;
      n++;
      const v = matched[0];
      const card = node('button','tr-card'), top = node('span','swatch-sample'), caption = node('span','swatch-name');
      card.type = 'button';
      card.setAttribute('aria-haspopup','dialog');
      card.setAttribute('aria-label',style.brand + ' ' + style.name + ', ' + v.detail + ', estimate ' + money(style.price));
      const dots = node('span','mini-swatches');
      for (const variant of variants) {
        const dot = node('i');
        dot.style.background = colours[variant.tone][1];
        if (variant.trim) dot.style.background = 'linear-gradient(135deg,'+colours[variant.tone][1]+' 64%,'+colours[variant.trim][1]+' 65%)';
        dots.append(dot);
      }
      top.append(caption,node('span','swatch-price',money(style.price)));
      const label = node('span','tr-card-info');
      label.append(node('span','tr-brand',style.brand),node('strong','tr-name',style.name),dots);
      card.append(top,label);
      card.dataset.style = style.key;
      paintCard(card,v);
      card.onclick = () => open(style,v,card);
      grid.append(card);
    }
    count.textContent = n ? n + (n === 1 ? ' model' : ' models') : 'No matching trousers. Change or reset the filters.';
    updateCards();
  }

  function updateCards() {
    for (const card of grid.children) {
      const included = byStyle(card.dataset.style).some(v => selected.has(v.id));
      card.classList.toggle('in-quote',included);
      const old = card.querySelector('.tr-included');
      if (old && !included) old.remove();
      if (included && !old) card.querySelector('.tr-card-info').append(node('span','tr-included','In quote'));
    }
  }

  function refresh() { showQuantities(); updateCards(); updateBasket(); }
  variantField.onchange = () => {
    activeVariant = byStyle(currentStyle.key).find(v => v.id === variantField.value);
    sizeField.value = ''; status.textContent = ''; showQuantities();
  };
  form.onsubmit = e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const label = sizeField.value.trim().replace(/\s+/g,' ').toUpperCase() || 'SIZE TO CONFIRM';
    const amount = Number(amountField.value);
    const item = selected.get(activeVariant.id) || {id:activeVariant.id, planned:0, sizeBreakdown:Object.create(null), companyLogo:false};
    if (item.planned + amount > 9999 || (!Object.hasOwn(item.sizeBreakdown,label) && Object.keys(item.sizeBreakdown).length >= 12)) {
      status.textContent = 'Maximum 9,999 pairs and 12 size entries per colour.'; return;
    }
    item.sizeBreakdown[label] = (item.sizeBreakdown[label] || 0) + amount;
    item.planned += amount;
    selected.set(item.id,item); refresh();
    status.textContent = amount + (amount === 1 ? ' pair added' : ' pairs added') + ' · ' + activeVariant.detail + ' · ' + label;
    sizeField.value = ''; amountField.value = '1'; sizeField.focus();
  };
  dialog.querySelector('.fit-done').onclick = () => dialog.close();
  dialog.querySelector('.fit-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => trigger?.focus({preventScroll:true}));
  tone.onchange = use.onchange = draw;
  root.querySelector('.range-reset').onclick = () => { tone.value=''; use.value=''; draw(); };
  draw();
  return { updateCards };
}
