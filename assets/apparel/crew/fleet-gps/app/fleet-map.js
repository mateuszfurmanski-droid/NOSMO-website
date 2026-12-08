const size = 256;
const maxLatitude = 85.05112878;
const defaultCentre = {latitude: 53.8008, longitude: -1.5491};
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function validPosition(point) {
  return Number.isFinite(point?.latitude) && Number.isFinite(point?.longitude)
    && Math.abs(point.latitude) <= maxLatitude && Math.abs(point.longitude) <= 180
    && point.valid !== false && (point.latitude !== 0 || point.longitude !== 0);
}

function project(point, zoom) {
  const world = size * 2 ** zoom;
  const sine = Math.sin(point.latitude * Math.PI / 180);
  return {
    x: (point.longitude + 180) / 360 * world,
    y: (0.5 - Math.log((1 + sine) / (1 - sine)) / (4 * Math.PI)) * world
  };
}

export function createMap({tileTemplate, onSelect}) {
  const frame = document.querySelector('#map');
  const tileLayer = document.querySelector('#tiles');
  const canvas = document.querySelector('#route-layer');
  const pinLayer = document.querySelector('#pins');
  const message = document.querySelector('#map-message');
  const credit = document.querySelector('#map-credit');
  const tiles = new Map();
  let vehicles = [];
  let route = [];
  let selected = null;
  let zoom = 12;
  let centre = project(defaultCentre, 0);
  let pins = new Map();

  function points() {
    return [...vehicles.map(vehicle => vehicle.position).filter(validPosition), ...route];
  }

  function fit(onlyRoute = false) {
    const plotted = onlyRoute && route.length ? route : points();
    if (!plotted.length || !frame.clientWidth) {
      centre = project(defaultCentre, 0);
      zoom = 12;
      return;
    }
    let minX = size;
    let maxX = 0;
    let minY = size;
    let maxY = 0;
    for (const point of plotted) {
      const {x, y} = project(point, 0);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
    centre = {x: (minX + maxX) / 2, y: (minY + maxY) / 2};
    const ratio = Math.min(
      (frame.clientWidth - 90) / Math.max(maxX - minX, 0.00001),
      (frame.clientHeight - 90) / Math.max(maxY - minY, 0.00001)
    );
    zoom = clamp(Math.floor(Math.log2(Math.max(ratio, 1))), 2, 15);
  }

  function updateMapMessage() {
    const mapped = tiles.size > 0 && [...tiles.values()].some(tile => tile.dataset.state === 'loaded');
    credit.hidden = !mapped;
    if (!points().length) {
      message.textContent = 'No GPS positions to show';
    } else if (!tileTemplate || (!mapped && [...tiles.values()].every(tile => tile.dataset.state === 'failed'))) {
      message.textContent = 'Base map unavailable · GPS points shown';
    } else {
      message.textContent = '';
    }
  }

  function renderTiles(left, top, width, height) {
    if (!tileTemplate || !points().length) return clearTiles();
    const wanted = new Set();
    const tileCount = 2 ** zoom;
    for (let x = Math.floor(left / size); x <= Math.floor((left + width) / size); x++) {
      for (let y = Math.max(0, Math.floor(top / size)); y <= Math.min(tileCount - 1, Math.floor((top + height) / size)); y++) {
        const key = [zoom, x, y].join('/');
        wanted.add(key);
        let tile = tiles.get(key);
        if (!tile) {
          tile = new Image(256, 256);
          tile.alt = '';
          tile.hidden = true;
          tile.draggable = false;
          tile.onload = () => {
            tile.hidden = false;
            tile.dataset.state = 'loaded';
            updateMapMessage();
          };
          tile.onerror = () => {
            tile.hidden = true;
            tile.dataset.state = 'failed';
            updateMapMessage();
          };
          const wrappedX = (x % tileCount + tileCount) % tileCount;
          tiles.set(key, tile);
          tile.src = tileTemplate.replace('{z}', zoom).replace('{x}', wrappedX).replace('{y}', y);
          tileLayer.append(tile);
        }
        tile.style.left = Math.round(x * size - left) + 'px';
        tile.style.top = Math.round(y * size - top) + 'px';
      }
    }
    for (const [key, tile] of tiles) {
      if (wanted.has(key)) continue;
      tile.remove();
      tiles.delete(key);
    }
  }

  function clearTiles() {
    tileLayer.replaceChildren();
    tiles.clear();
  }

  function render() {
    const width = frame.clientWidth;
    const height = frame.clientHeight;
    if (!width || !height) return;
    const scale = 2 ** zoom;
    const left = centre.x * scale - width / 2;
    const top = centre.y * scale - height / 2;
    const pixel = point => {
      const {x, y} = project(point, zoom);
      return {x: x - left, y: y - top};
    };
    renderTiles(left, top, width, height);
    renderRoute(canvas, width, height, route, pixel);
    const nextPins = new Map();
    for (const vehicle of vehicles) {
      if (!validPosition(vehicle.position)) continue;
      const {x, y} = pixel(vehicle.position);
      let pin = pins.get(vehicle.id);
      if (!pin) {
        pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'pin';
        pin.append(document.createElement('span'));
        pin.addEventListener('click', () => onSelect(vehicle.id));
        pinLayer.append(pin);
      }
      pin.setAttribute('aria-label', vehicle.name);
      pin.setAttribute('aria-pressed', String(vehicle.id === selected));
      pin.dataset.status = vehicle.status;
      pin.firstChild.textContent = vehicle.code;
      pin.style.left = x + 'px';
      pin.style.top = y + 'px';
      pin.hidden = x < 12 || y < 12 || x > width - 12 || y > height - 12;
      nextPins.set(vehicle.id, pin);
    }
    for (const [id, pin] of pins) {
      if (!nextPins.has(id)) pin.remove();
    }
    pins = nextPins;
    updateMapMessage();
  }

  document.querySelector('#fit-map').addEventListener('click', () => { fit(); render(); });
  for (const [id, direction] of [['#zoom-out', -1], ['#zoom-in', 1]]) {
    document.querySelector(id).addEventListener('click', () => {
      zoom = clamp(zoom + direction, 2, 18);
      render();
    });
  }
  new ResizeObserver(render).observe(frame);

  return {
    show(nextVehicles, nextRoute, nextSelected, reframe = false) {
      vehicles = nextVehicles;
      route = nextRoute;
      selected = nextSelected;
      if (reframe) fit(reframe === 'route');
      render();
    }
  };
}

function renderRoute(canvas, width, height, route, pixel) {
  const density = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * density;
  canvas.height = height * density;
  if (route.length < 2) return;
  const context = canvas.getContext('2d');
  context.scale(density, density);
  context.lineJoin = 'round';
  context.lineCap = 'round';
  context.beginPath();
  const start = pixel(route[0]);
  context.moveTo(start.x, start.y);
  for (const point of route.slice(1)) {
    const {x, y} = pixel(point);
    context.lineTo(x, y);
  }
  context.lineWidth = 8;
  context.strokeStyle = '#182618';
  context.stroke();
  context.lineWidth = 4;
  context.strokeStyle = '#dbfa39';
  context.stroke();
}
