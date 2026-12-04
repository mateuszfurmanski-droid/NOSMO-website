import { colours, styles, trouserVariants, printedOffers } from './trousers.js?rev=lines1';

import {mountProductGallery, showProductSources} from './product-gallery.js?rev=gallery3';
import {trouserMedia} from './supplier-media.js';

const money = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(n / 100);
const node = (tag, name, value) => {
  const el = document.createElement(tag);
  if (name) el.className = name;
  if (value) el.textContent = value;
  return el;
};

/* Product photography is linked to the original catalogue, not generated.
   Commercial reuse permission has been requested from the relevant suppliers. */
const tuff = (file,v) => 'https://www.tuffstuffworkwear.co.uk/cdn/shop/files/'+file+'.jpg?v='+v+'&width=1500';
const reg = (id) => 'https://www.regattaprofessional.com/image.php?id=https://files.plytix.com/api/v1.1/file/public_files/pim/assets/62/58/4e/5e/5e4e586293bb188dca413790/images/'+id;
const productPhotos = {
 '717': {grey:tuff('tuffstuff-comfort-work-trouser-grey_3',1717141946),navy:tuff('tuffstuff-comfort-work-trouser-navy',1717141946),black:tuff('tuffstuff-comfort-work-trouser-black',1717141946)},
 '711': {stone:tuff('castle-tuffstuff-pro-work-trousers-stone',1717141972),black:tuff('castle-tuffstuff-pro-work-trousers-black',1717141972),grey:tuff('castle-tuffstuff-pro-work-trousers-grey',1717141972),navy:tuff('castle-tuffstuff-pro-work-trousers-navy',1717141972)},
 'TRJ334': {black:reg('6a/ac/77/68/6877ac6a7827ea48f8d496c9/TRJ334_800_single_2026.jpg'),navy:reg('2a/17/1d/61/611d172ab8571d59b1710e98/TRJ334_540_mqn_front_1.png')},
 'TRJ500': {black:reg('83/ae/77/68/6877ae834ff282aa1744f04e/TRJ500_800_single_2026.jpg'),navy:reg('60/18/34/63/6334186093b96b6173f7f26a/TRJ500_540_mqn_front_1_u02kuk.png')},
 'S817': {white:'https://d11ak7fd9ypfb7.cloudfront.net/styles1100px/S817WHT.jpg'},
 'TRADE-FLEX': {black:'https://scruffs.com/cdn/shop/files/T54496_EN_1.jpg?v=1746689636'},
 'PRO-TRADESMAN': {black:'https://www.dewaltworkwear.co.uk/cdn/shop/products/DWC26-001-01.jpg?v=1647439333'},
 '6241': {black:'https://hultaforsgroup.bynder.com/transform/PIM_Asset/a8c2d537-f32c-4086-b924-efbd87bdd691/6241-0404-U6241-0404',grey:'https://hultaforsgroup.bynder.com/transform/PIM_Asset/adf79d1f-e51a-490b-9007-1411d037a662/6241-1804',green:'https://hultaforsgroup.bynder.com/transform/PIM_Asset/13674c2e-8374-43db-af2c-0df0ebdb2b20/6241-3904'},
 'ATS-FLEX': {black:'https://cdn11.bigcommerce.com/s-jgbxwr3554/images/stencil/608x608/products/121390/116862/APAATSFLEX__80869.1657533818.jpg?c=1'},
 'T501': {'yellow-black':'https://www.iomaclothing.co.uk/cdn/shop/files/hi-vis-holster-pocket-work-trouser-yl-bl.jpg?v=1741351879&width=1080','yellow-navy':'https://www.iomaclothing.co.uk/cdn/shop/files/hi-vis-holster-pocket-work-trouser-yl-ny.jpg?v=1741351879&width=1080','orange-navy':'https://www.iomaclothing.co.uk/cdn/shop/files/hi-vis-holster-pocket-work-trouser-or-ny.jpg?v=1741351879&width=1080','orange-black':'https://www.iomaclothing.co.uk/cdn/shop/files/hi-vis-holster-pocket-work-trouser-or-bl.jpg?v=1741351879&width=1080'}
};
Object.assign(productPhotos, {
  "T803": {
    "black": "./footwear-assets/trouser-t803-black.webp",
    "grey": "./footwear-assets/trouser-t803-grey.webp"
  },
  "1459-1845": {
    "stone": "./footwear-assets/trouser-1459-1845-stone.webp",
    "black": "./footwear-assets/trouser-1459-1845-black.webp"
  },
  "17179-311": {
    "black": "./footwear-assets/trouser-17179-311-black.webp"
  },
  "6251": {
    "black": "./footwear-assets/trouser-6251-black.webp",
    "grey": "./footwear-assets/trouser-6251-grey.webp",
    "navy": "./footwear-assets/trouser-6251-navy.webp"
  },
  "77441": {
    "navy": "./footwear-assets/trouser-77441-navy.webp"
  }
});
function picture(style,variant) {
 const k=style.key==='T501'?variant.tone+'-'+variant.trim:variant.tone;
 return productPhotos[style.key]?.[k] || '';
}
function pictureSources(style,variant,src) {
 const key=style.key+':'+variant.tone+(style.key==='T501'?'-'+variant.trim:'');
 const codes={'yellow-black':'YBR','yellow-navy':'YNR','orange-black':'OBR','orange-navy':'ONR'};
 const code=style.key==='T501'?codes[variant.tone+'-'+variant.trim]:null;
 return [src, ...(code?['https://d11ak7fd9ypfb7.cloudfront.net/styles1100px/T501'+code+'.jpg','https://d11ak7fd9ypfb7.cloudfront.net/styles400px/T501'+code+'.jpg']:[]), ...({
 'TRJ334:black':[reg('2c/17/1d/61/611d172cb8571d59b1710e9c/TRJ334_800_mqn_front_1.png').replace('/file/public_files/','/thumb/public_files/')],
 'TRJ500:black':[reg('d6/16/1d/61/611d16d6b8571d59b1710df7/TRJ500_800_mqn_front_1.png').replace('/file/public_files/','/thumb/public_files/')]
 }[key]||[]), ...(src.includes('files.plytix.com')?[src.replace('/file/public_files/','/thumb/public_files/')]:[])];
}
export function photoElement(style,variant,eager=false) {
 const stage=node('span','tr-photo');
 const missing=node('span','tr-photo-missing','Photo temporarily unavailable');
 const src=trouserMedia[variant.id]?.display?.[0] || picture(style,variant);
 stage.append(missing);
 if(!src)return stage;
 const img=node('img');img.alt=style.brand+' '+style.name+' — '+variant.detail;
 // Never hide a lazy image with display:none: the browser may defer it forever.
 img.loading=eager?'eager':'lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.style.opacity='0';
 const candidates=pictureSources(style,variant,src);
 let index=0,timer;
 const next=()=>{clearTimeout(timer);if(index>=candidates.length){img.style.opacity='0';missing.hidden=false;missing.textContent='Photo temporarily unavailable';return;}img.src=candidates[index++];if(eager)timer=setTimeout(next,6500);};
 img.onload=()=>{clearTimeout(timer);if(img.naturalWidth){img.style.opacity='1';missing.hidden=true;}};
 img.onerror=next;
 missing.textContent='Loading product photo…';stage.prepend(img);next();
 return stage;
}

const byStyle = key => trouserVariants.filter(v => v.styleKey === key && v.status !== 'hidden');
function option(value, label) { return new Option(label, value); }

function renderPrintedOffers(root) {
  const list = root.querySelector('[data-print-offers]');
  list.replaceChildren();
  for (const offer of printedOffers) {
    const card = node('article', 'tr-print-card');
    card.append(node('h4', '', offer.name), node('strong', '', money(offer.deliveredPence)),
      node('p', '', offer.variant + ' · One pair with NOSMO print and UK mainland delivery'));
    const buy = node('a', 'cta', 'Choose size and buy');
    buy.href = offer.productUrl;
    card.append(buy);
    list.append(card);
  }
  root.querySelector('[data-print-pending]').hidden = list.childElementCount > 0;
}

export function mountTrousers(selected, updateBasket) {
  const root = document.querySelector('#trouser-range');
  const grid = root.querySelector('.range-grid'), count = root.querySelector('.range-count');
  const tone = root.querySelector('#tr-tone'), use = root.querySelector('#tr-use');
  const dialog = document.querySelector('#tr-fit');
  const form = dialog.querySelector('form'), variantField = form.elements.colour;
  const sizeField = form.elements.fit, amountField = form.elements.amount;
  const status = dialog.querySelector('.tr-status'), lines = dialog.querySelector('.fit-lines');
  renderPrintedOffers(root);
  let currentStyle, trigger, activeVariant;
  const gallery = mountProductGallery(dialog.querySelector('#trouser-photos'));
  function showPhotos(style, variant) {
    const media = trouserMedia[variant.id] || {};
    const views = (media.display || []).map((src, i) => ({src,label:variant.detail + ' · view ' + (i + 1)}));
    const fallback = picture(style,variant);
    if (fallback && !views.length) views.push({src:fallback,label:variant.detail,fallbacks:pictureSources(style,variant,fallback).slice(1)});
    gallery.set(style.brand + ' ' + style.name,views);
    showProductSources(dialog.querySelector('.supplier-gallery-links'), media, style.url, style.sheet);
  }
  const chosenColours = new Map(), cardControls = new WeakMap();

  for (const category of new Set(styles.filter(style => style.purpose !== 'Hi-vis' && byStyle(style.key).length).map(style => style.purpose))) use.add(option(category,category));
  use.add(option('Hi-vis','Hi-vis'));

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
    for (const dot of card.querySelectorAll('.mini-swatches button')) dot.setAttribute('aria-pressed', String(dot.dataset.variant === variant.id));
  }

  function open(style, variant, card) {
    currentStyle = style; activeVariant = variant; trigger = card;
    const list = byStyle(style.key);
    dialog.querySelector('h2').textContent = style.name;
    dialog.querySelector('.fit-brand').textContent = style.brand + ' · ' + style.key;
    dialog.querySelector('.fit-description').textContent = style.description;
    dialog.querySelector('.fit-note').textContent = 'We confirm size, availability, delivery and the final price for your crew enquiry.';
    dialog.querySelector('.fit-price').textContent = money(style.price) + ' estimated per pair, incl. VAT';
    showPhotos(style,variant);
    const brandingLink = dialog.querySelector('.fit-brand-source');
    brandingLink.hidden = !style.brandingSource;
    if (style.brandingSource) brandingLink.href = style.brandingSource;

    variantField.replaceChildren(...list.map(v => option(v.id,v.detail)));
    variantField.value = variant.id;
    dialog.querySelector('.size-label').textContent = style.fit || 'Waist and inside leg (inches)';
    sizeField.placeholder = style.example || 'W34 L32';
    sizeField.value = ''; amountField.value = '1'; status.textContent = '';
    showQuantities();
    dialog.showModal();
    dialog.querySelector('.viewer-body').scrollTop = 0;
  }

  function draw() {
    grid.replaceChildren();
    let n = 0;
    for (const style of styles) {
      if ((style.purpose === 'Hi-vis') !== (root.dataset.hiVisOnly === 'true')) continue;
      if (use.value && use.value !== style.purpose) continue;
      const variants = byStyle(style.key);
      const matched = variants.filter(v => !tone.value || v.tone === tone.value);
      if (!matched.length) continue;
      n++;
      let v = matched.find(variant => variant.id === chosenColours.get(style.key)) || matched[0];
      const card = node('article','tr-card'), main = node('button','tr-card-open'), top = node('span','swatch-sample'), caption = node('span','swatch-name');
      main.type = 'button';
      main.setAttribute('aria-haspopup','dialog');
      const dots = node('div','mini-swatches');
      dots.setAttribute('role','group'); dots.setAttribute('aria-label',style.brand+' '+style.name+' colours');
      for (const variant of matched) {
        const dot = node('button','colour-dot');
        dot.type = 'button'; dot.dataset.variant = variant.id;
        dot.title = variant.detail; dot.setAttribute('aria-label',variant.detail);
        dot.style.setProperty('--dot-fill', variant.trim ? 'linear-gradient(135deg,'+colours[variant.tone][1]+' 64%,'+colours[variant.trim][1]+' 65%)' : colours[variant.tone][1]);
        dot.onclick = () => selectColour(variant);
        dots.append(dot);
      }
      top.append(caption);
      function makeCardPhoto(variant) {
        if (!picture(style,variant)) {
          const info = node('span','tr-stock-summary');
          info.append(node('span','',style.purpose),node('strong','', '~' + money(style.price)));
          return info;
        }
        const photo = photoElement(style,variant);
        photo.append(node('span','swatch-price',money(style.price)));
        const zoom = node('span','tr-magnifier'); zoom.setAttribute('aria-hidden','true');
        zoom.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>';
        photo.append(zoom); return photo;
      }
      let product=makeCardPhoto(v);
      const label = node('span','tr-card-info');
      label.append(node('span','tr-brand',style.brand),node('strong','tr-name',style.name));
      main.append(product,top,label); card.append(main,dots);
      card.dataset.style = style.key;
      function selectColour(variant) {
        if (variant.id !== v.id) {
          v = variant;
          const next = makeCardPhoto(v);
          product.replaceWith(next); product = next;
        }
        chosenColours.set(style.key,v.id);
        paintCard(card,v);
        main.setAttribute('aria-label',style.brand+' '+style.name+', '+v.detail+', estimate '+money(style.price));
      }
      selectColour(v);
      cardControls.set(card,{selectColour,main});
      main.onclick = () => open(style,v,main);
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
    const card = trigger?.closest('.tr-card');
    if (card && (!tone.value || tone.value === activeVariant.tone)) cardControls.get(card)?.selectColour(activeVariant);
    showPhotos(currentStyle,activeVariant);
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
  root.querySelector('.range-reset').onclick = () => { tone.value=''; use.value=root.dataset.hiVisOnly==='true'?'Hi-vis':''; draw(); };

  function updateFilters() {
    const hiVis = root.dataset.hiVisOnly === 'true';
    const available = new Set(styles.filter(style => (style.purpose === 'Hi-vis') === hiVis)
      .flatMap(style => byStyle(style.key).map(variant => variant.tone)));
    tone.replaceChildren(option('','All colours'), ...[...available].map(id => option(id,colours[id][0])));
    use.querySelector('option[value="Hi-vis"]').hidden = !hiVis;
    draw();
  }
  function openStyle(key, preferredTone = 'black') {
    const style = styles.find(s => s.key === key);
    if (!style) return false;
    root.querySelector('.tr-stock-catalogue').open = true;
    tone.value = ''; use.value = ''; draw();
    const card = [...grid.children].find(c => c.dataset.style === key);
    const variants = byStyle(key);
    const variant = variants.find(v => v.tone === preferredTone) || variants[0];
    if (!card || !variant) return false;
    const controls = cardControls.get(card);
    controls.selectColour(variant);
    open(style, variant, controls.main);
    return true;
  }
  updateFilters();
  return { updateCards, openStyle, updateFilters };
}
