// All coordinates are CSS pixels relative to the centre of the stage.
// Constrain the painted image, including the letterboxing from object-fit:contain.
export function attachPhotoZoom(stage, image, toggle, navigate) {
  const pointers = new Map();
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  let scale = 1, x = 0, y = 0, previousTap = null;

  function paint() {
    const width = stage.clientWidth, height = stage.clientHeight;
    const fit = Math.min(width / (image.naturalWidth || 1), height / (image.naturalHeight || 1));
    const limitX = Math.max(0, (image.naturalWidth * fit * scale - width) / 2);
    const limitY = Math.max(0, (image.naturalHeight * fit * scale - height) / 2);
    x = clamp(x, -limitX, limitX);
    y = clamp(y, -limitY, limitY);
    image.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
    stage.classList.toggle('zoomed', scale > 1);
    toggle.setAttribute('aria-pressed', String(scale > 1));
    toggle.setAttribute('aria-label', scale > 1 ? 'Fit photo to frame' : 'Zoom in');
  }

  function zoomAt(value, from, to = from) {
    const next = clamp(value, 1, 5);
    x = to.x - (from.x - x) * next / scale;
    y = to.y - (from.y - y) * next / scale;
    scale = next;
    paint();
  }

  function reset() {
    for (const id of pointers.keys()) {
      if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
    }
    pointers.clear();
    previousTap = null;
    x = y = 0;
    scale = 1;
    paint();
  }

  function centre(point) {
    const box = stage.getBoundingClientRect();
    return {x: point.x - box.left - box.width / 2, y: point.y - box.top - box.height / 2};
  }

  function pair() {
    const [a, b] = pointers.values();
    return {span: distance(a, b), middle: centre({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2})};
  }

  stage.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !image.naturalWidth) return;
    const point = {x: event.clientX, y: event.clientY};
    pointers.set(event.pointerId, {...point, start: point, time: event.timeStamp, tap: true, swipe: scale === 1});
    stage.setPointerCapture(event.pointerId);
    if (pointers.size > 1) {
      previousTap = null;
      for (const pointer of pointers.values()) { pointer.tap = false; pointer.swipe = false; }
    }
  });

  stage.addEventListener('pointermove', event => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    const before = pointers.size === 2 ? pair() : null;
    const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (distance(pointer.start, pointer) > 10) {
      pointer.tap = false;
      previousTap = null;
    }
    if (before) {
      const after = pair();
      if (before.span > 1 && after.span > 1) zoomAt(scale * after.span / before.span, before.middle, after.middle);
    } else if (pointers.size === 1 && scale > 1) {
      x += dx;
      y += dy;
      paint();
    }
  });

  stage.addEventListener('pointerup', event => {
    const pointer = pointers.get(event.pointerId);
    pointers.delete(event.pointerId);
    const point = {x: event.clientX, y: event.clientY};
    if (pointer?.swipe && navigate && scale === 1) {
      const dx = point.x - pointer.start.x, dy = point.y - pointer.start.y;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        previousTap = null;
        navigate(dx < 0 ? 1 : -1);
        return;
      }
    }
    if (!pointer?.tap || event.timeStamp - pointer.time > 300 || distance(pointer.start, point) > 10) {
      previousTap = null;
      return;
    }
    if (previousTap && previousTap.type === event.pointerType && event.timeStamp - previousTap.time < 340 &&
        distance(previousTap, point) < 28) {
      zoomAt(scale > 1 ? 1 : 2.5, centre(point));
      previousTap = null;
    } else {
      previousTap = {...point, time: event.timeStamp, type: event.pointerType};
    }
  });

  function cancel(event) {
    if (pointers.delete(event.pointerId)) previousTap = null;
  }
  stage.addEventListener('pointercancel', cancel);
  stage.addEventListener('lostpointercapture', cancel);
  const origin = {x: 0, y: 0};
  toggle.addEventListener('click', () => zoomAt(scale > 1 ? 1 : 2.5, origin));
  stage.addEventListener('keydown', event => {
    switch (event.key) {
      case '+': case '=': zoomAt(scale * 1.5, origin); break;
      case '-': zoomAt(scale / 1.5, origin); break;
      case '0': reset(); break;
      case 'ArrowLeft':  if (scale <= 1) return; x += 48; paint(); break;
      case 'ArrowRight': if (scale <= 1) return; x -= 48; paint(); break;
      case 'ArrowUp':    if (scale <= 1) return; y += 48; paint(); break;
      case 'ArrowDown':  if (scale <= 1) return; y -= 48; paint(); break;
      default: return;
    }
    event.preventDefault();
  });
  new ResizeObserver(paint).observe(stage);
  image.addEventListener('load', paint);
  return reset;
}
