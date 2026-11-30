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

// Suppliers retain their original gallery when new images have no publication clearance.
export function showSupplierLinks(host, media, source, displayed = [], isSheet = false) {
  host.replaceChildren();
  const makeLink = (href, text) => {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = text;
    return link;
  };
  if (media.source || source) host.append(makeLink(media.source || source, isSheet && !media.source ? 'Open supplier specification ↗' : 'Open supplier product page ↗'));
  if (media.spin) host.append(makeLink(media.spin, 'View 360° at supplier ↗'));
  const more = [...new Set(media.photos || [])].filter(src => !displayed.includes(src));
  if (!more.length) return;
  const details = document.createElement('details'), summary = document.createElement('summary');
  summary.textContent = 'View supplier photos (' + more.length + ')';
  const list = document.createElement('div');
  for (const [i, src] of more.entries()) list.append(makeLink(src, 'Photo ' + (i + 1) + ' ↗'));
  details.append(summary,list);
  host.append(details);
}
