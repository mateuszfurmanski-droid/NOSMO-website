import {attachPhotoZoom} from './photo-zoom.js?rev=gallery2';

// Keep the same gallery mounted as the customer switches product or colour.
export function mountProductGallery(host) {
  const template = document.querySelector('#product-gallery-template');
  host.replaceChildren(template.content.cloneNode(true));
  const get = name => host.querySelector('[data-gallery="' + name + '"]');
  const stage = get('stage'), photo = get('photo'), thumbs = get('thumbs');
  const previous = get('previous'), next = get('next'), zoom = get('zoom');
  const position = get('position'), caption = get('caption'), error = get('error');
  const resetZoom = attachPhotoZoom(stage, photo, zoom, step);
  let title = '', views = [], index = 0, fallback = 0;

  function step(delta) {
    if (views.length > 1) show(index + delta);
  }
  function show(target) {
    index = (target + views.length) % views.length;
    const view = views[index];
    fallback = 0;
    resetZoom();
    error.hidden = true;
    photo.hidden = false;
    zoom.disabled = true;
    photo.alt = title + ' · ' + view.label;
    photo.src = view.src;
    position.textContent = (index + 1) + ' / ' + views.length;
    caption.textContent = [view.label, view.note].filter(Boolean).join(' · ');
    Array.from(thumbs.children).forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
    });
    if (!thumbs.hidden && host.closest('dialog[open]')) {
      const thumb = thumbs.children[index];
      if (thumb) thumbs.scrollLeft += thumb.getBoundingClientRect().left - thumbs.getBoundingClientRect().left - (thumbs.clientWidth - thumb.offsetWidth) / 2;
    }
  }
  function clear() {
    views = [];
    resetZoom();
    photo.removeAttribute('src');
    thumbs.replaceChildren();
    host.hidden = true;
  }
  function set(name, entries) {
    clear();
    title = name;
    const seen = new Set();
    views = entries.flatMap((entry, i) => {
      const view = typeof entry === 'string' ? {src: entry, label: 'Product view ' + (i + 1)} : entry;
      if (!view?.src || seen.has(view.src)) return [];
      seen.add(view.src);
      return [view];
    });
    if (!views.length) return;
    host.hidden = false;
    previous.hidden = next.hidden = thumbs.hidden = views.length < 2;
    if (views.length > 1) views.forEach((view, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Show photo ' + (i + 1) + ' · ' + view.label);
      const image = document.createElement('img');
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.referrerPolicy = 'no-referrer';
      image.src = view.src;
      image.onerror = () => { image.hidden = true; button.textContent = String(i + 1); };
      button.append(image);
      button.onclick = () => show(i);
      thumbs.append(button);
    });
    show(0);
  }
  previous.onclick = () => step(-1);
  next.onclick = () => step(1);
  get('retry').onclick = () => show(index);
  photo.onload = () => { if (photo.naturalWidth) { error.hidden = true; zoom.disabled = false; } };
  photo.onerror = () => {
    const view = views[index];
    if (!view) return;
    const alternative = view.fallbacks?.[fallback++];
    if (alternative) { photo.src = alternative; return; }
    photo.hidden = true;
    zoom.disabled = true;
    error.hidden = false;
  };
  host.closest('dialog').addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('input,textarea,select,[contenteditable=true]')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      step(event.key === 'ArrowLeft' ? -1 : 1);
      event.preventDefault();
    }
  });
  host.closest('dialog').addEventListener('close', clear);
  return {set};
}

// Customers only get links to the brand's own site, never to a shop that sells the same item.
const brandHosts = new Set(['albatros.shoes','amblerssafety.com','apacheindustrialworkwear.co.uk','blaklader.uk','dewaltfootwear.com','dewaltworkwear.co.uk','diadorautility.com','ejendals.com','portwest.co.uk','portwest.com','puma-safety.com','regattaprofessional.com','rockfall.com','scruffs.com','shopcaterpillar.co.uk','snickersworkwear.co.uk','strauss.com','tuffstuffworkwear.co.uk']);
const isBrandPage = href => {
  try { return brandHosts.has(new URL(href).hostname.replace(/^www\./,'')); } catch { return false; }
};

export function showProductSources(host, media, source, isSheet = false) {
  host.replaceChildren();
  const makeLink = (href, text) => {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = text;
    return link;
  };
  const page = [media.source, source].find(isBrandPage);
  if (page) host.append(makeLink(page, isSheet && page === source ? 'Manufacturer specification' : 'Manufacturer product page'));
  if (isBrandPage(media.spin)) host.append(makeLink(media.spin, 'Manufacturer 360° view'));
}
